#!/usr/bin/env python3
"""
AQUIA Anguilla — 7-Bedroom Luxury Comp Rate & Availability Tracker (Zero-Dependency Python)

Tracks public benchmark rates and seasonal spreads for AQUIA Anguilla (pulled live from
https://aquia.ai/api/rates-2027-2029.json) against comparable West End / Meads Bay /
Rendezvous Bay 7-BR estates + Four Seasons & Belmond Cap Juluca 7-key suite equivalents.

Outputs:
  - comp_rates_weekly.csv    (clean weekly CSV for spreadsheets / BI)
  - comp_rates_brief.md      (executive Markdown brief with seasonal spread tables)
  - comp_rates_weekly.json   (structured JSON snapshot)

Exit code: 0 on clean execution.
"""

from __future__ import annotations

import argparse
import csv
import datetime as dt
import json
import pathlib
import sys
import urllib.error
import urllib.request
from typing import Any, Dict, List, Optional

SCRIPT_DIR = pathlib.Path(__file__).resolve().parent
DEFAULT_CONFIG = SCRIPT_DIR.parent / "config" / "comp_benchmarks.json"
LIVE_RATES_URL = "https://aquia.ai/api/rates-2027-2029.json"
USER_AGENT = "AQUIA-Comp-Rate-Tracker/1.0 (+https://aquia.ai)"


def fetch_live_aquia_rates(timeout: int = 15) -> Optional[Dict[str, Any]]:
    req = urllib.request.Request(LIVE_RATES_URL, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            if resp.status == 200:
                return json.loads(resp.read().decode("utf-8", errors="replace"))
    except Exception:
        return None
    return None


def check_url_status(url: str, timeout: int = 10) -> str:
    req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return f"HTTP {resp.status}"
    except urllib.error.HTTPError as e:
        return f"HTTP {e.code}"
    except Exception as e:
        return f"ERR ({type(e).__name__})"


def extract_aquia_seasonal_rates(
    live_feed: Optional[Dict[str, Any]], cfg: Dict[str, Any]
) -> Dict[str, Any]:
    seasons = cfg["seasons"]
    fallback = cfg["aquia_fallback_rates_usd"]
    rates: Dict[str, float] = {}
    tax_service_pct = 23.0
    source = "fallback_config"
    as_of = cfg.get("as_of", "unknown")

    if live_feed and isinstance(live_feed.get("windows"), list):
        charges = live_feed.get("charges", {})
        tax_service_pct = float(charges.get("genstPercent", 13)) + float(
            charges.get("serviceChargePercent", 10)
        )
        as_of = str(live_feed.get("asOf", as_of))
        source = LIVE_RATES_URL
        windows = live_feed["windows"]
        for s in seasons:
            match_sub = s["aquia_window_match"].lower()
            matched_base = None
            for w in windows:
                if match_sub in str(w.get("season", "")).lower():
                    matched_base = float(w["baseUSD"])
                    break
            rates[s["key"]] = matched_base if matched_base is not None else float(fallback[s["key"]])
    else:
        for s in seasons:
            rates[s["key"]] = float(fallback[s["key"]])

    return {
        "source": source,
        "as_of": as_of,
        "tax_service_pct": tax_service_pct,
        "rates_usd": rates,
    }


def compute_all_in(base_usd: float, tax_service_pct: float, extra_fee_usd: float = 0.0) -> float:
    return round(base_usd * (1.0 + tax_service_pct / 100.0) + extra_fee_usd, 2)


def render_brief_md(report: Dict[str, Any]) -> str:
    aquia = report["aquia"]
    party = report["normalized_party_size"]
    lines = [
        "# AQUIA Anguilla — Weekly 7-Bedroom Luxury Comp Rate & Spread Brief",
        "",
        f"- **Run Date (UTC):** `{report['run_utc']}`",
        f"- **AQUIA Rate Source:** `{aquia['source']}` (as of `{aquia['as_of']}`, tax+service `{aquia['tax_service_pct']}%`, $0 cleaning, $0 per-person levy)",
        f"- **Normalized Benchmark Basis:** `7 Bedrooms / {party} Guests` (all-in nightly USD including Anguilla 13% GENST + 10% Service Charge + resort fees where applicable)",
        "",
        "## 1. Executive Seasonal Positioning Summary",
        "",
        "| Season | AQUIA Direct All-In/Nt | Avg 7-BR Private Estate Comp | Spread vs. Private Comps | Avg Resort 7-Key Equiv. (FS / Cap Juluca) | Savings vs. Resorts |",
        "|---|---:|---:|---:|---:|---:|",
    ]
    for s in report["season_summaries"]:
        lines.append(
            f"| {s['season_label']} | ${s['aquia_all_in_usd']:,.0f} | "
            f"${s['private_estate_avg_all_in_usd']:,.0f} | {s['spread_vs_private_pct']:+.1f}% | "
            f"${s['resort_equiv_avg_all_in_usd']:,.0f} | "
            f"${s['savings_vs_resort_usd']:,.0f}/nt ({s['savings_vs_resort_pct']:.1f}%) |"
        )

    lines.extend([
        "",
        "## 2. High Winter Peak — Comp-by-Comp Breakdown (13 Guests)",
        "",
        "| Property / Comp Tier | Segment | Location | Base/Nt | All-In/Nt | Per Guest/Nt | Spread vs. AQUIA |",
        "|---|---|---|---:|---:|---:|---:|",
    ])
    hw_rows = [r for r in report["rows"] if r["season_key"] == "high_winter"]
    for r in hw_rows:
        spread = "BASELINE" if r["is_aquia"] else f"{r['spread_vs_aquia_pct']:+.1f}% (${r['spread_vs_aquia_usd']:+,.0f})"
        lines.append(
            f"| {r['property']} | `{r['segment']}` | {r['location']} | "
            f"${r['base_rate_usd']:,.0f} | ${r['all_in_rate_usd']:,.0f} | "
            f"${r['per_guest_night_usd']:,.0f} | {spread} |"
        )

    lines.extend([
        "",
        "## 3. Festive Christmas / New Year — Comp-by-Comp Breakdown",
        "",
        "| Property / Comp Tier | Segment | Location | Base/Nt | All-In/Nt | Per Guest/Nt | Spread vs. AQUIA |",
        "|---|---|---|---:|---:|---:|---:|",
    ])
    fest_rows = [r for r in report["rows"] if r["season_key"] == "festive"]
    for r in fest_rows:
        spread = "BASELINE" if r["is_aquia"] else f"{r['spread_vs_aquia_pct']:+.1f}% (${r['spread_vs_aquia_usd']:+,.0f})"
        lines.append(
            f"| {r['property']} | `{r['segment']}` | {r['location']} | "
            f"${r['base_rate_usd']:,.0f} | ${r['all_in_rate_usd']:,.0f} | "
            f"${r['per_guest_night_usd']:,.0f} | {spread} |"
        )

    lines.extend([
        "",
        "## 4. AQUIA Direct vs. OTA (Airbnb ~15.5% Guest Fee Benchmark)",
        "",
        "| Season | AQUIA Direct (5-Nt All-In) | Estimated Airbnb Guest Total (+15.5% OTA Fee) | Direct Booking Savings (5 Nights) |",
        "|---|---:|---:|---:|",
    ])
    for s in report["season_summaries"]:
        nights = 7 if s["season_key"] == "festive" else 5
        direct_stay = s["aquia_all_in_usd"] * nights
        ota_stay = round(direct_stay * 1.155, 2)
        savings = round(ota_stay - direct_stay, 2)
        lines.append(
            f"| {s['season_label']} ({nights} nt) | ${direct_stay:,.0f} | ${ota_stay:,.0f} | **${savings:,.0f}** |"
        )

    lines.extend([
        "",
        "## 5. Key Commercial Takeaways",
        "",
        "- **Private Estate Value Position:** AQUIA sits below the West End / Meads Bay / Rendezvous Bay 7-BR private estate average across all standard seasons while offering 15,000 sq ft, heated infinity pool, indoor cold spa pool, sauna, Pilates Reformer, and tiered cinema.",
        "- **Resort Buyout Wedge:** For 12–13 guests, AQUIA delivers ~45%–55% nightly savings versus equivalent 7-key suite clusters at Four Seasons Anguilla and Belmond Cap Juluca — with 100% private exclusivity and complimentary daily continental breakfast.",
        "- **Direct Booking Advantage:** Zero cleaning fee and zero per-person levy keep AQUIA's direct all-in multiplier strictly at 23% (13% GENST + 10% Service), protecting up to 17% direct savings vs. OTA channels.",
        "",
    ])
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="AQUIA Anguilla 7-Bedroom Luxury Comp Rate & Availability Tracker"
    )
    parser.add_argument(
        "--config",
        type=pathlib.Path,
        default=DEFAULT_CONFIG,
        help="Path to comp_benchmarks.json",
    )
    parser.add_argument(
        "--output-dir",
        type=pathlib.Path,
        default=pathlib.Path("reports"),
        help="Directory to write CSV, Markdown, and JSON outputs",
    )
    parser.add_argument(
        "--offline",
        action="store_true",
        help="Use fallback AQUIA rates from config instead of fetching live aquia.ai feed",
    )
    parser.add_argument(
        "--check-urls",
        action="store_true",
        help="Also run lightweight HTTP HEAD reachability check on public comp URLs",
    )
    args = parser.parse_args()
    args.output_dir.mkdir(parents=True, exist_ok=True)

    cfg = json.loads(args.config.read_text(encoding="utf-8"))
    run_utc = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    run_date = run_utc[:10]
    party_size = int(cfg.get("normalized_party_size", 13))

    live_feed = None if args.offline else fetch_live_aquia_rates()
    aquia = extract_aquia_seasonal_rates(live_feed, cfg)

    url_statuses: Dict[str, str] = {}
    if args.check_urls:
        for comp in cfg["comps"]:
            url_statuses[comp["id"]] = check_url_status(comp["public_url"])

    rows: List[Dict[str, Any]] = []
    season_summaries: List[Dict[str, Any]] = []

    for season in cfg["seasons"]:
        skey = season["key"]
        slabel = season["label"]
        aq_base = aquia["rates_usd"][skey]
        aq_all_in = compute_all_in(aq_base, aquia["tax_service_pct"], 0.0)

        rows.append(
            {
                "run_date": run_date,
                "season_key": skey,
                "season_label": slabel,
                "property_id": "aquia_anguilla",
                "property": "AQUIA Anguilla (Direct)",
                "segment": "subject_estate",
                "location": "West End",
                "bedrooms_or_keys": "7 BR (13 guests)",
                "base_rate_usd": aq_base,
                "tax_service_pct": aquia["tax_service_pct"],
                "extra_nightly_fee_usd": 0.0,
                "all_in_rate_usd": aq_all_in,
                "per_guest_night_usd": round(aq_all_in / party_size, 2),
                "spread_vs_aquia_usd": 0.0,
                "spread_vs_aquia_pct": 0.0,
                "url_status": "LIVE_JSON_FEED" if aquia["source"] == LIVE_RATES_URL else "CONFIG_FALLBACK",
                "is_aquia": True,
            }
        )

        priv_all_ins: List[float] = []
        resort_all_ins: List[float] = []

        for comp in cfg["comps"]:
            c_base = float(comp["rates_usd"][skey])
            c_tax = float(comp.get("tax_service_pct", 23.0))
            c_extra = float(comp.get("extra_nightly_fee_usd", 0.0))
            c_all_in = compute_all_in(c_base, c_tax, c_extra)
            spread_usd = round(c_all_in - aq_all_in, 2)
            spread_pct = round(100.0 * spread_usd / aq_all_in, 1) if aq_all_in else 0.0

            if comp["segment"] == "private_estate":
                priv_all_ins.append(c_all_in)
            elif comp["segment"] == "resort_suite_equivalent":
                resort_all_ins.append(c_all_in)

            rows.append(
                {
                    "run_date": run_date,
                    "season_key": skey,
                    "season_label": slabel,
                    "property_id": comp["id"],
                    "property": comp["name"],
                    "segment": comp["segment"],
                    "location": comp["location"],
                    "bedrooms_or_keys": comp["bedrooms_or_keys"],
                    "base_rate_usd": c_base,
                    "tax_service_pct": c_tax,
                    "extra_nightly_fee_usd": c_extra,
                    "all_in_rate_usd": c_all_in,
                    "per_guest_night_usd": round(c_all_in / party_size, 2),
                    "spread_vs_aquia_usd": spread_usd,
                    "spread_vs_aquia_pct": spread_pct,
                    "url_status": url_statuses.get(comp["id"], "NOT_CHECKED"),
                    "is_aquia": False,
                }
            )

        priv_avg = round(sum(priv_all_ins) / len(priv_all_ins), 2) if priv_all_ins else 0.0
        resort_avg = round(sum(resort_all_ins) / len(resort_all_ins), 2) if resort_all_ins else 0.0
        spread_priv_pct = round(100.0 * (aq_all_in - priv_avg) / priv_avg, 1) if priv_avg else 0.0
        savings_resort_usd = round(resort_avg - aq_all_in, 2) if resort_avg else 0.0
        savings_resort_pct = round(100.0 * savings_resort_usd / resort_avg, 1) if resort_avg else 0.0

        season_summaries.append(
            {
                "season_key": skey,
                "season_label": slabel,
                "aquia_base_usd": aq_base,
                "aquia_all_in_usd": aq_all_in,
                "private_estate_avg_all_in_usd": priv_avg,
                "spread_vs_private_pct": spread_priv_pct,
                "resort_equiv_avg_all_in_usd": resort_avg,
                "savings_vs_resort_usd": savings_resort_usd,
                "savings_vs_resort_pct": savings_resort_pct,
            }
        )

    csv_path = args.output_dir / "comp_rates_weekly.csv"
    fieldnames = [
        "run_date",
        "season_key",
        "season_label",
        "property_id",
        "property",
        "segment",
        "location",
        "bedrooms_or_keys",
        "base_rate_usd",
        "tax_service_pct",
        "extra_nightly_fee_usd",
        "all_in_rate_usd",
        "per_guest_night_usd",
        "spread_vs_aquia_usd",
        "spread_vs_aquia_pct",
        "url_status",
    ]
    with csv_path.open("w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(fh, fieldnames=fieldnames)
        writer.writeheader()
        for r in rows:
            writer.writerow({k: r[k] for k in fieldnames})

    report = {
        "run_utc": run_utc,
        "normalized_party_size": party_size,
        "aquia": aquia,
        "season_summaries": season_summaries,
        "rows": rows,
    }

    json_path = args.output_dir / "comp_rates_weekly.json"
    md_path = args.output_dir / "comp_rates_brief.md"
    json_path.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    md_path.write_text(render_brief_md(report), encoding="utf-8")

    print(
        f"[comp_rate_tracker] Source={aquia['source']} | Seasons={len(season_summaries)} | "
        f"Rows={len(rows)} | Wrote {csv_path}, {md_path}, {json_path}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
