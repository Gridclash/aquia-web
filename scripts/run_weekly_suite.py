#!/usr/bin/env python3
"""
AQUIA Anguilla — Weekly Production Monitoring Suite Orchestrator (Zero-Dependency Python)

Runs all three weekly monitoring scripts in sequence and compiles a unified
`weekly_executive_summary.md` suitable for GitHub Actions Job Summaries and weekly issues:
  1. scripts/health_sentinel.py
  2. scripts/ai_citation_tracker.py
  3. scripts/comp_rate_tracker.py
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import pathlib
import subprocess
import sys
from typing import List

SCRIPT_DIR = pathlib.Path(__file__).resolve().parent


def run_step(cmd: List[str]) -> int:
    proc = subprocess.run(cmd, check=False)
    return proc.returncode


def build_executive_summary(output_dir: pathlib.Path, exit_codes: dict) -> str:
    run_utc = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    health = json.loads((output_dir / "health_sentinel.json").read_text(encoding="utf-8"))
    ai = json.loads((output_dir / "ai_citation_scoreboard.json").read_text(encoding="utf-8"))
    comp = json.loads((output_dir / "comp_rates_weekly.json").read_text(encoding="utf-8"))

    hs = health["summary"]
    ais = ai["summary"]
    hw = next((s for s in comp["season_summaries"] if s["season_key"] == "high_winter"), None)
    fest = next((s for s in comp["season_summaries"] if s["season_key"] == "festive"), None)

    lines = [
        "# AQUIA Anguilla — Weekly Production Sentinel Executive Summary",
        "",
        f"- **Run Timestamp (UTC):** `{run_utc}`",
        f"- **Core `aquia.ai` Health:** **{hs['core_status']}** (`{hs['sitemap_passed']}/{hs['sitemap_total']}` sitemap URLs HTTP 200 zero 301s; `{hs['feeds_passed']}/{hs['feeds_total']}` AI feeds valid; `{hs['sitemap_forbidden_hits']}` forbidden hits)",
        f"- **External Booking / TLS:** **{hs['external_status']}** (Guesty `/en/terms`: HTTP `{health['external']['guesty_terms']['status']}`, forbidden=`{health['external']['guesty_terms']['forbidden_hits']}`; `book.aquia.ai` TLS=`{'OK' if health['external']['book_tls']['tls_ok'] else 'FAIL'}`)",
        f"- **AI-Search Citation Tracker:** Mode=`{ai['mode']}`, Prompts=`{ais['prompt_count']}`, Observations=`{ais['observations']}`",
    ]
    if hw and fest:
        lines.append(
            f"- **7-BR Comp Rate Positioning:** High Winter AQUIA `${hw['aquia_all_in_usd']:,.0f}`/nt all-in "
            f"(`{hw['spread_vs_private_pct']:+.1f}%` vs. private estate comps, `-{hw['savings_vs_resort_pct']:.1f}%` vs. FS/Cap Juluca 7-key); "
            f"Festive `${fest['aquia_all_in_usd']:,.0f}`/nt all-in (`-{fest['savings_vs_resort_pct']:.1f}%` vs. resorts)"
        )

    lines.extend([
        "",
        "## Suite Execution Status",
        "",
        "| Module | Exit Code | Artifact(s) |",
        "|---|---:|---|",
        f"| 1. Health, Schema & AI-Feed Sentinel | `{exit_codes['health']}` | `health_sentinel.md`, `health_sentinel.json` |",
        f"| 2. AI-Search Citation & Mention Tracker | `{exit_codes['ai']}` | `ai_citation_scoreboard.md`, `ai_citation_manual_audit.md`, `ai_citation_manual_audit.csv` |",
        f"| 3. 7-BR Luxury Comp Rate Tracker | `{exit_codes['comp']}` | `comp_rates_brief.md`, `comp_rates_weekly.csv`, `comp_rates_weekly.json` |",
    ])

    if health.get("action_items"):
        lines.extend(["", "## Open Action Items", ""])
        for item in health["action_items"]:
            lines.append(f"- {item}")

    lines.append("")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="Run the complete AQUIA Weekly Monitoring Suite")
    parser.add_argument(
        "--output-dir",
        type=pathlib.Path,
        default=pathlib.Path("reports"),
        help="Output directory for all reports",
    )
    parser.add_argument(
        "--strict-external",
        action="store_true",
        help="Pass --strict-external to health_sentinel.py",
    )
    args = parser.parse_args()
    args.output_dir.mkdir(parents=True, exist_ok=True)

    py = sys.executable
    health_cmd = [py, str(SCRIPT_DIR / "health_sentinel.py"), "--output-dir", str(args.output_dir)]
    if args.strict_external:
        health_cmd.append("--strict-external")

    ai_cmd = [py, str(SCRIPT_DIR / "ai_citation_tracker.py"), "--output-dir", str(args.output_dir)]
    comp_cmd = [py, str(SCRIPT_DIR / "comp_rate_tracker.py"), "--output-dir", str(args.output_dir)]

    codes = {
        "health": run_step(health_cmd),
        "ai": run_step(ai_cmd),
        "comp": run_step(comp_cmd),
    }

    summary_md = build_executive_summary(args.output_dir, codes)
    summary_path = args.output_dir / "weekly_executive_summary.md"
    summary_path.write_text(summary_md, encoding="utf-8")
    print(f"[run_weekly_suite] Wrote {summary_path} | exit_codes={codes}")

    return 0 if all(c == 0 for c in codes.values()) else 1


if __name__ == "__main__":
    sys.exit(main())
