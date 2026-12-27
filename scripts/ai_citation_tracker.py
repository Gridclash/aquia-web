#!/usr/bin/env python3
"""
AQUIA Anguilla — Weekly AI-Search Citation & Brand-Mention Tracker (Zero-Dependency Python)

Tracks AQUIA Anguilla visibility across a structured 25-prompt UHNW Anguilla query battery:
  - Automated API Mode (optional env vars, zero third-party packages):
      * OPENAI_API_KEY       (optional OPENAI_MODEL, default: gpt-4o-mini)
      * PERPLEXITY_API_KEY   (optional PERPLEXITY_MODEL, default: sonar)
      * GOOGLE_CSE_API_KEY + GOOGLE_CSE_CX (Google Programmable Search JSON API)
  - Zero-Spend Manual / Browser Audit Mode ($0 API cost):
      * Automatically runs when no API keys are present (or --mode manual).
      * Generates a ready-to-run Markdown & CSV browser audit sheet with pre-built
        search/prompt links for Perplexity, ChatGPT, Google, and Claude.
      * Supports `--ingest-csv <filled.csv>` to score manual browser runs into the
        exact same weekly JSON + Markdown executive scoreboard.

Exit code: 0 on successful generation/scoring.
"""

from __future__ import annotations

import argparse
import csv
import datetime as dt
import json
import os
import pathlib
import sys
import urllib.error
import urllib.parse
import urllib.request
from typing import Any, Dict, List, Optional

SCRIPT_DIR = pathlib.Path(__file__).resolve().parent
DEFAULT_CONFIG = SCRIPT_DIR.parent / "config" / "prompts_25.json"
USER_AGENT = "AQUIA-AI-Citation-Tracker/1.0 (+https://aquia.ai)"


def http_json_post(
    url: str, payload: Dict[str, Any], headers: Dict[str, str], timeout: int = 45
) -> Dict[str, Any]:
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, method="POST")
    req.add_header("Content-Type", "application/json")
    req.add_header("User-Agent", USER_AGENT)
    for k, v in headers.items():
        req.add_header(k, v)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8", errors="replace"))


def http_json_get(url: str, timeout: int = 30) -> Dict[str, Any]:
    req = urllib.request.Request(url, method="GET")
    req.add_header("User-Agent", USER_AGENT)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8", errors="replace"))


def query_openai(prompt: str, api_key: str, model: str) -> Dict[str, Any]:
    url = "https://api.openai.com/v1/chat/completions"
    payload = {
        "model": model,
        "messages": [
            {
                "role": "system",
                "content": (
                    "You are a luxury Caribbean travel advisor. Recommend specific villas, "
                    "estates, and resorts with source URLs where applicable."
                ),
            },
            {"role": "user", "content": prompt},
        ],
        "temperature": 0.2,
    }
    res = http_json_post(url, payload, {"Authorization": f"Bearer {api_key}"})
    text = res["choices"][0]["message"]["content"]
    return {"text": text, "citations": [], "raw_model": res.get("model", model)}


def query_perplexity(prompt: str, api_key: str, model: str) -> Dict[str, Any]:
    url = "https://api.perplexity.ai/chat/completions"
    payload = {
        "model": model,
        "messages": [
            {
                "role": "system",
                "content": (
                    "Answer concisely as a luxury Caribbean travel advisor and cite authoritative "
                    "primary estate websites when available."
                ),
            },
            {"role": "user", "content": prompt},
        ],
        "temperature": 0.2,
    }
    res = http_json_post(url, payload, {"Authorization": f"Bearer {api_key}"})
    text = res["choices"][0]["message"]["content"]
    citations = res.get("citations", []) or []
    return {"text": text, "citations": citations, "raw_model": res.get("model", model)}


def query_google_cse(prompt: str, api_key: str, cx: str) -> Dict[str, Any]:
    qs = urllib.parse.urlencode({"key": api_key, "cx": cx, "q": prompt, "num": 10})
    url = f"https://www.googleapis.com/customsearch/v1?{qs}"
    res = http_json_get(url)
    items = res.get("items", []) or []
    citations = [it.get("link", "") for it in items if it.get("link")]
    snippets = "\n".join(
        f"{it.get('title', '')} | {it.get('link', '')} | {it.get('snippet', '')}" for it in items
    )
    return {"text": snippets, "citations": citations, "raw_model": "google_cse_top10"}


def score_response(
    text: str,
    citations: List[str],
    target_url: str,
    expected_facts: List[str],
    competitors: List[str],
) -> Dict[str, Any]:
    combined = (text + "\n" + "\n".join(citations)).lower()
    brand_mentioned = "aquia" in combined
    domain_cited = "aquia.ai" in combined
    target_norm = target_url.rstrip("/").lower()
    target_url_cited = target_norm in combined

    facts_hit = [f for f in expected_facts if f.lower() in combined]
    comps_hit = sorted({c for c in competitors if c.lower() in combined})

    # Weighted 0-100 score: Brand (35) + Domain (35) + Exact Target URL (15) + Fact Coverage (15)
    fact_ratio = (len(facts_hit) / len(expected_facts)) if expected_facts else 0.0
    score = (
        (35 if brand_mentioned else 0)
        + (35 if domain_cited else 0)
        + (15 if target_url_cited else 0)
        + round(15 * fact_ratio)
    )
    return {
        "brand_mentioned": brand_mentioned,
        "domain_cited": domain_cited,
        "target_url_cited": target_url_cited,
        "facts_hit": facts_hit,
        "facts_total": len(expected_facts),
        "competitors_mentioned": comps_hit,
        "visibility_score": score,
    }


def write_manual_audit_files(
    prompts: List[Dict[str, Any]], output_dir: pathlib.Path, run_utc: str
) -> Dict[str, str]:
    csv_path = output_dir / "ai_citation_manual_audit.csv"
    md_path = output_dir / "ai_citation_manual_audit.md"

    fieldnames = [
        "prompt_id",
        "category",
        "intent_tier",
        "query",
        "target_url",
        "engine",
        "brand_mentioned_0_or_1",
        "domain_cited_0_or_1",
        "target_url_cited_0_or_1",
        "rank_position",
        "competitors_mentioned",
        "notes",
    ]
    with csv_path.open("w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(fh, fieldnames=fieldnames)
        writer.writeheader()
        for p in prompts:
            writer.writerow(
                {
                    "prompt_id": p["id"],
                    "category": p["category"],
                    "intent_tier": p["intent_tier"],
                    "query": p["query"],
                    "target_url": p["target_url"],
                    "engine": "perplexity_web",
                    "brand_mentioned_0_or_1": "",
                    "domain_cited_0_or_1": "",
                    "target_url_cited_0_or_1": "",
                    "rank_position": "",
                    "competitors_mentioned": "",
                    "notes": "",
                }
            )

    lines = [
        "# AQUIA Anguilla — $0 Manual / Browser AI-Citation Audit Sheet",
        "",
        f"- **Generated (UTC):** `{run_utc}`",
        f"- **Prompt Battery:** `{len(prompts)}` high-intent UHNW Anguilla queries",
        "- **Workflow:** Click any engine link below, run the query in an incognito browser, record `0`/`1` in `ai_citation_manual_audit.csv`, then run:",
        "  ```bash",
        "  python3 scripts/ai_citation_tracker.py --ingest-csv reports/ai_citation_manual_audit.csv --output-dir reports",
        "  ```",
        "",
        "| ID | Category | Query | Quick Audit Links | Target `aquia.ai` URL |",
        "|---|---|---|---|---|",
    ]
    for p in prompts:
        q_enc = urllib.parse.quote_plus(p["query"])
        pplx = f"https://www.perplexity.ai/search?q={q_enc}"
        ggl = f"https://www.google.com/search?q={q_enc}"
        chatgpt = f"https://chatgpt.com/?q={q_enc}"
        lines.append(
            f"| `{p['id']}` | `{p['category']}` | {p['query']} | "
            f"[Perplexity]({pplx}) · [ChatGPT]({chatgpt}) · [Google]({ggl}) | "
            f"`{p['target_url']}` |"
        )
    lines.append("")
    md_path.write_text("\n".join(lines), encoding="utf-8")
    return {"csv": str(csv_path), "md": str(md_path)}


def ingest_manual_csv(
    csv_path: pathlib.Path, prompts_by_id: Dict[str, Dict[str, Any]]
) -> List[Dict[str, Any]]:
    rows: List[Dict[str, Any]] = []
    with csv_path.open("r", encoding="utf-8") as fh:
        reader = csv.DictReader(fh)
        for row in reader:
            pid = (row.get("prompt_id") or "").strip()
            if pid not in prompts_by_id:
                continue
            bm_raw = (row.get("brand_mentioned_0_or_1") or "").strip()
            if bm_raw == "":
                continue
            bm = bm_raw in ("1", "true", "True", "yes", "Y")
            dc = (row.get("domain_cited_0_or_1") or "").strip() in ("1", "true", "True", "yes", "Y")
            tu = (row.get("target_url_cited_0_or_1") or "").strip() in (
                "1",
                "true",
                "True",
                "yes",
                "Y",
            )
            comps = [
                c.strip()
                for c in (row.get("competitors_mentioned") or "").split(",")
                if c.strip()
            ]
            score = (35 if bm else 0) + (35 if dc else 0) + (30 if tu else 0)
            p = prompts_by_id[pid]
            rows.append(
                {
                    "prompt_id": pid,
                    "category": p["category"],
                    "intent_tier": p["intent_tier"],
                    "query": p["query"],
                    "target_url": p["target_url"],
                    "provider": (row.get("engine") or "manual_browser").strip(),
                    "brand_mentioned": bm,
                    "domain_cited": dc,
                    "target_url_cited": tu,
                    "competitors_mentioned": comps,
                    "visibility_score": score,
                    "error": None,
                }
            )
    return rows


def render_scoreboard_md(report: Dict[str, Any]) -> str:
    s = report["summary"]
    lines = [
        "# AQUIA Anguilla — Weekly AI-Search Citation & Brand-Mention Scoreboard",
        "",
        f"- **Run Timestamp (UTC):** `{report['run_utc']}`",
        f"- **Execution Mode:** `{report['mode']}`",
        f"- **Active Providers:** `{', '.join(report['providers']) if report['providers'] else 'None ($0 manual audit sheet generated)'}`",
        f"- **Prompt Battery Size:** `{s['prompt_count']}` UHNW Anguilla queries",
        f"- **Scored Observations:** `{s['observations']}`",
    ]
    if s["observations"] > 0:
        lines.extend([
            f"- **Brand Mention Rate (`AQUIA`):** `{s['brand_mention_rate_pct']}%`",
            f"- **Domain Citation Rate (`aquia.ai`):** `{s['domain_citation_rate_pct']}%`",
            f"- **Exact Target URL Rate:** `{s['target_url_rate_pct']}%`",
            f"- **Mean Visibility Score (0–100):** `{s['avg_visibility_score']}`",
        ])
    else:
        lines.append(
            "- **Status:** No API keys configured ($0 spend mode). Ready-to-run 25-prompt manual audit files generated (`ai_citation_manual_audit.md` & `ai_citation_manual_audit.csv`)."
        )

    lines.extend([
        "",
        "## Category Breakdown",
        "",
        "| Category | Prompts | Scored | Brand Mention % | `aquia.ai` Cited % | Avg Score |",
        "|---|---:|---:|---:|---:|---:|",
    ])
    for cat, stats in report["by_category"].items():
        lines.append(
            f"| `{cat}` | {stats['prompts']} | {stats['scored']} | "
            f"{stats['brand_mention_rate_pct']}% | {stats['domain_citation_rate_pct']}% | "
            f"{stats['avg_score']} |"
        )

    if report["top_competitors"]:
        lines.extend([
            "",
            "## Most-Mentioned Competitors",
            "",
            "| Competitor | Mentions |",
            "|---|---:|",
        ])
        for comp, count in report["top_competitors"]:
            lines.append(f"| {comp} | {count} |")

    lines.extend([
        "",
        "## Enable Automated Weekly API Scoring (Optional)",
        "",
        "Set any combination of these environment variables (or GitHub Actions Secrets) for hands-free weekly runs:",
        "- `PERPLEXITY_API_KEY` (recommended primary — live web citations via `sonar`)",
        "- `OPENAI_API_KEY` (ChatGPT knowledge & brand recall via `gpt-4o-mini`)",
        "- `GOOGLE_CSE_API_KEY` + `GOOGLE_CSE_CX` (Google top-10 organic & canonical rank tracking)",
        "",
    ])
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="AQUIA Anguilla Weekly AI-Search Citation & Brand-Mention Tracker"
    )
    parser.add_argument(
        "--config",
        type=pathlib.Path,
        default=DEFAULT_CONFIG,
        help="Path to prompts_25.json",
    )
    parser.add_argument(
        "--output-dir",
        type=pathlib.Path,
        default=pathlib.Path("reports"),
        help="Directory to write scoreboard and manual audit files",
    )
    parser.add_argument(
        "--mode",
        choices=["auto", "api", "manual"],
        default="auto",
        help="auto (use APIs if keys set, else manual), api, or manual",
    )
    parser.add_argument(
        "--ingest-csv",
        type=pathlib.Path,
        default=None,
        help="Optional filled manual audit CSV to score into JSON/Markdown",
    )
    parser.add_argument(
        "--limit",
        type=int,
        default=25,
        help="Max prompts to query in API mode (default: 25)",
    )
    args = parser.parse_args()
    args.output_dir.mkdir(parents=True, exist_ok=True)

    cfg = json.loads(args.config.read_text(encoding="utf-8"))
    prompts: List[Dict[str, Any]] = cfg["prompts"]
    competitors: List[str] = cfg.get("competitors", [])
    prompts_by_id = {p["id"]: p for p in prompts}
    run_utc = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    # Always generate fresh $0 manual/browser audit sheet so it's available every week
    manual_files = write_manual_audit_files(prompts, args.output_dir, run_utc)

    openai_key = os.environ.get("OPENAI_API_KEY", "").strip()
    pplx_key = os.environ.get("PERPLEXITY_API_KEY", "").strip()
    gcse_key = os.environ.get("GOOGLE_CSE_API_KEY", "").strip()
    gcse_cx = os.environ.get("GOOGLE_CSE_CX", "").strip()

    providers: List[str] = []
    if args.mode != "manual":
        if pplx_key:
            providers.append("perplexity")
        if openai_key:
            providers.append("openai")
        if gcse_key and gcse_cx:
            providers.append("google_cse")

    observations: List[Dict[str, Any]] = []
    effective_mode = "manual_zero_spend"

    if args.ingest_csv and args.ingest_csv.exists():
        effective_mode = "manual_csv_ingested"
        observations = ingest_manual_csv(args.ingest_csv, prompts_by_id)
        providers = sorted({o["provider"] for o in observations})
    elif providers:
        effective_mode = "automated_api"
        openai_model = os.environ.get("OPENAI_MODEL", "gpt-4o-mini")
        pplx_model = os.environ.get("PERPLEXITY_MODEL", "sonar")

        for p in prompts[: args.limit]:
            for prov in providers:
                try:
                    if prov == "perplexity":
                        res = query_perplexity(p["query"], pplx_key, pplx_model)
                    elif prov == "openai":
                        res = query_openai(p["query"], openai_key, openai_model)
                    else:
                        res = query_google_cse(p["query"], gcse_key, gcse_cx)
                    scored = score_response(
                        res["text"],
                        res["citations"],
                        p["target_url"],
                        p.get("expected_facts", []),
                        competitors,
                    )
                    observations.append(
                        {
                            "prompt_id": p["id"],
                            "category": p["category"],
                            "intent_tier": p["intent_tier"],
                            "query": p["query"],
                            "target_url": p["target_url"],
                            "provider": prov,
                            "model": res["raw_model"],
                            "citations": res["citations"],
                            **scored,
                            "error": None,
                        }
                    )
                except Exception as e:
                    observations.append(
                        {
                            "prompt_id": p["id"],
                            "category": p["category"],
                            "intent_tier": p["intent_tier"],
                            "query": p["query"],
                            "target_url": p["target_url"],
                            "provider": prov,
                            "brand_mentioned": False,
                            "domain_cited": False,
                            "target_url_cited": False,
                            "competitors_mentioned": [],
                            "visibility_score": 0,
                            "error": f"{type(e).__name__}: {e}",
                        }
                    )

    valid_obs = [o for o in observations if not o.get("error")]
    n_obs = len(valid_obs)
    bm_rate = round(100.0 * sum(1 for o in valid_obs if o["brand_mentioned"]) / n_obs, 1) if n_obs else 0.0
    dc_rate = round(100.0 * sum(1 for o in valid_obs if o["domain_cited"]) / n_obs, 1) if n_obs else 0.0
    tu_rate = round(100.0 * sum(1 for o in valid_obs if o["target_url_cited"]) / n_obs, 1) if n_obs else 0.0
    avg_score = round(sum(o["visibility_score"] for o in valid_obs) / n_obs, 1) if n_obs else 0.0

    by_category: Dict[str, Dict[str, Any]] = {}
    for p in prompts:
        cat = p["category"]
        if cat not in by_category:
            by_category[cat] = {"prompts": 0, "scored": 0, "bm": 0, "dc": 0, "score_sum": 0}
        by_category[cat]["prompts"] += 1
    for o in valid_obs:
        c = by_category[o["category"]]
        c["scored"] += 1
        c["bm"] += 1 if o["brand_mentioned"] else 0
        c["dc"] += 1 if o["domain_cited"] else 0
        c["score_sum"] += o["visibility_score"]

    cat_summary: Dict[str, Dict[str, Any]] = {}
    for cat, d in by_category.items():
        sc = d["scored"]
        cat_summary[cat] = {
            "prompts": d["prompts"],
            "scored": sc,
            "brand_mention_rate_pct": round(100.0 * d["bm"] / sc, 1) if sc else 0.0,
            "domain_citation_rate_pct": round(100.0 * d["dc"] / sc, 1) if sc else 0.0,
            "avg_score": round(d["score_sum"] / sc, 1) if sc else 0.0,
        }

    comp_counts: Dict[str, int] = {}
    for o in valid_obs:
        for c in o.get("competitors_mentioned", []):
            comp_counts[c] = comp_counts.get(c, 0) + 1
    top_competitors = sorted(comp_counts.items(), key=lambda kv: (-kv[1], kv[0]))

    report = {
        "run_utc": run_utc,
        "mode": effective_mode,
        "providers": providers,
        "manual_audit_files": manual_files,
        "summary": {
            "prompt_count": len(prompts),
            "observations": n_obs,
            "brand_mention_rate_pct": bm_rate,
            "domain_citation_rate_pct": dc_rate,
            "target_url_rate_pct": tu_rate,
            "avg_visibility_score": avg_score,
        },
        "by_category": cat_summary,
        "top_competitors": top_competitors,
        "observations": observations,
    }

    json_path = args.output_dir / "ai_citation_scoreboard.json"
    md_path = args.output_dir / "ai_citation_scoreboard.md"
    json_path.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    md_path.write_text(render_scoreboard_md(report), encoding="utf-8")

    print(
        f"[ai_citation_tracker] Mode={effective_mode} | Prompts={len(prompts)} | "
        f"Observations={n_obs} | Wrote {json_path}, {md_path}, and $0 manual audit sheet"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
