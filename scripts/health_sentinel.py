#!/usr/bin/env python3
"""
AQUIA Anguilla — Weekly Health, Schema & AI-Feed Sentinel (Zero-Dependency Python)

Verifies:
  1. All 26 sitemap URLs on https://aquia.ai return direct HTTP 200 with zero 301/3xx redirects,
     valid JSON-LD structured data, and zero forbidden strings.
  2. All 4 JSON AI feeds (/api/estate.json, /api/rates-2027-2029.json,
     /.well-known/ai-plugin.json, /openapi.json) return HTTP 200, valid JSON,
     required schema fields, contiguous rate-window dates, and zero forbidden strings.
  3. Primary TLS certificate health for aquia.ai.
  4. External booking & TLS checks:
     - https://aquia.guestybookings.com/en/terms (HTTP 200 + TLS + forbidden strings)
     - https://book.aquia.ai (DNS + TCP:443 + TLS handshake & certificate expiry)

Exit codes:
  0 — All core aquia.ai checks passed (external booking/TLS issues reported as WARN unless --strict-external)
  1 — One or more core aquia.ai checks failed (or external checks failed with --strict-external)
"""

from __future__ import annotations

import argparse
import concurrent.futures
import datetime as dt
import json
import pathlib
import re
import socket
import ssl
import sys
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from typing import Any, Dict, List, Optional, Tuple

BASE_URL = "https://aquia.ai"
SITEMAP_URL = f"{BASE_URL}/sitemap.xml"
EXPECTED_SITEMAP_URLS = 26
USER_AGENT = "AQUIA-Weekly-Sentinel/1.0 (+https://aquia.ai)"

FORBIDDEN_STRINGS = [
    "cold plunge",
    "cliffside",
    "ExecuJet",
    "Marketing Levy",
    "Trattoria Tramonto",
    "preview stay",
]

AI_FEEDS = [
    "/api/estate.json",
    "/api/rates-2027-2029.json",
    "/.well-known/ai-plugin.json",
    "/openapi.json",
]

GUESTY_TERMS_URL = "https://aquia.guestybookings.com/en/terms"
BOOK_HOST = "book.aquia.ai"

JSON_LD_RE = re.compile(
    r'<script[^>]+type=["\']application/ld\+json["\'][^>]*>(.*?)</script>',
    re.IGNORECASE | re.DOTALL,
)


class NoRedirectHandler(urllib.request.HTTPRedirectHandler):
    """Refuse HTTP redirects so 301/302/307/308 responses are caught directly."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def build_opener() -> urllib.request.OpenerDirector:
    opener = urllib.request.build_opener(NoRedirectHandler())
    opener.addheaders = [("User-Agent", USER_AGENT), ("Accept", "*/*")]
    return opener


def fetch_no_redirect(url: str, timeout: int = 20) -> Dict[str, Any]:
    opener = build_opener()
    t0 = time.monotonic()
    try:
        with opener.open(url, timeout=timeout) as resp:
            raw = resp.read()
            ms = round((time.monotonic() - t0) * 1000, 1)
            text = raw.decode("utf-8", errors="replace")
            return {
                "url": url,
                "status": resp.status,
                "location": resp.headers.get("Location"),
                "content_type": resp.headers.get("Content-Type", ""),
                "bytes": len(raw),
                "latency_ms": ms,
                "body": text,
                "error": None,
            }
    except urllib.error.HTTPError as e:
        ms = round((time.monotonic() - t0) * 1000, 1)
        try:
            body = e.read().decode("utf-8", errors="replace")
        except Exception:
            body = ""
        return {
            "url": url,
            "status": e.code,
            "location": e.headers.get("Location") if e.headers else None,
            "content_type": e.headers.get("Content-Type", "") if e.headers else "",
            "bytes": len(body.encode("utf-8")),
            "latency_ms": ms,
            "body": body,
            "error": f"HTTP {e.code} {e.reason}",
        }
    except Exception as e:
        ms = round((time.monotonic() - t0) * 1000, 1)
        return {
            "url": url,
            "status": None,
            "location": None,
            "content_type": "",
            "bytes": 0,
            "latency_ms": ms,
            "body": "",
            "error": f"{type(e).__name__}: {e}",
        }


def find_forbidden_strings(text: str) -> List[str]:
    low = text.lower()
    return [term for term in FORBIDDEN_STRINGS if term.lower() in low]


def parse_json_ld(html: str) -> Tuple[int, List[str], List[str]]:
    blocks = JSON_LD_RE.findall(html)
    types: List[str] = []
    errors: List[str] = []
    for idx, block in enumerate(blocks):
        try:
            parsed = json.loads(block)
            if isinstance(parsed, dict):
                if "@graph" in parsed and isinstance(parsed["@graph"], list):
                    for node in parsed["@graph"]:
                        if isinstance(node, dict) and "@type" in node:
                            t = node["@type"]
                            types.extend(t if isinstance(t, list) else [str(t)])
                elif "@type" in parsed:
                    t = parsed["@type"]
                    types.extend(t if isinstance(t, list) else [str(t)])
            elif isinstance(parsed, list):
                for node in parsed:
                    if isinstance(node, dict) and "@type" in node:
                        t = node["@type"]
                        types.extend(t if isinstance(t, list) else [str(t)])
        except json.JSONDecodeError as e:
            errors.append(f"block[{idx}]: {e}")
    return len(blocks), types, errors


def check_tls_host(host: str, port: int = 443, timeout: int = 12) -> Dict[str, Any]:
    result: Dict[str, Any] = {
        "host": host,
        "port": port,
        "dns_ips": [],
        "tcp_ok": False,
        "tls_ok": False,
        "tls_version": None,
        "cert_subject": None,
        "cert_issuer": None,
        "not_after": None,
        "days_until_expiry": None,
        "error": None,
    }
    try:
        infos = socket.getaddrinfo(host, port, type=socket.SOCK_STREAM)
        result["dns_ips"] = sorted({info[4][0] for info in infos})
    except Exception as e:
        result["error"] = f"DNS error: {type(e).__name__}: {e}"
        return result

    ctx = ssl.create_default_context()
    try:
        with socket.create_connection((host, port), timeout=timeout) as sock:
            result["tcp_ok"] = True
            with ctx.wrap_socket(sock, server_hostname=host) as ssock:
                result["tls_ok"] = True
                result["tls_version"] = ssock.version()
                cert = ssock.getpeercert()
                if cert:
                    subj = dict(x[0] for x in cert.get("subject", []))
                    iss = dict(x[0] for x in cert.get("issuer", []))
                    result["cert_subject"] = subj.get("commonName")
                    result["cert_issuer"] = iss.get("organizationName") or iss.get("commonName")
                    not_after = cert.get("notAfter")
                    result["not_after"] = not_after
                    if not_after:
                        exp = dt.datetime.strptime(not_after, "%b %d %H:%M:%S %Y %Z").replace(
                            tzinfo=dt.timezone.utc
                        )
                        now = dt.datetime.now(dt.timezone.utc)
                        result["days_until_expiry"] = (exp - now).days
    except Exception as e:
        result["error"] = f"{type(e).__name__}: {e}"
    return result


def audit_sitemap_url(url: str, timeout: int) -> Dict[str, Any]:
    res = fetch_no_redirect(url, timeout=timeout)
    forbidden = find_forbidden_strings(res["body"])
    ld_count, ld_types, ld_errors = parse_json_ld(res["body"])
    is_redirect = res["status"] in (301, 302, 303, 307, 308)
    passed = (
        res["status"] == 200
        and not is_redirect
        and len(forbidden) == 0
        and len(ld_errors) == 0
        and ld_count > 0
    )
    return {
        "url": url,
        "status": res["status"],
        "is_redirect": is_redirect,
        "location": res["location"],
        "latency_ms": res["latency_ms"],
        "bytes": res["bytes"],
        "forbidden_hits": forbidden,
        "json_ld_blocks": ld_count,
        "json_ld_types": ld_types,
        "json_ld_errors": ld_errors,
        "error": res["error"],
        "passed": passed,
    }


def validate_estate_feed(data: Dict[str, Any]) -> List[str]:
    issues: List[str] = []
    required = [
        "schemaVersion",
        "asOf",
        "estateId",
        "name",
        "url",
        "address",
        "geo",
        "bedrooms",
        "maxGuests",
        "bathrooms",
        "ratesUrl",
        "booking",
    ]
    for key in required:
        if key not in data:
            issues.append(f"Missing required key '{key}'")
    if data.get("bedrooms") != 7:
        issues.append(f"Expected bedrooms=7, got {data.get('bedrooms')}")
    if data.get("maxGuests") != 13:
        issues.append(f"Expected maxGuests=13, got {data.get('maxGuests')}")
    if data.get("bathrooms") != 9.5:
        issues.append(f"Expected bathrooms=9.5, got {data.get('bathrooms')}")
    if not str(data.get("url", "")).startswith("https://aquia.ai"):
        issues.append(f"Unexpected url: {data.get('url')}")
    return issues


def validate_rates_feed(data: Dict[str, Any]) -> List[str]:
    issues: List[str] = []
    required = [
        "schemaVersion",
        "asOf",
        "currency",
        "firstNight",
        "lastNight",
        "charges",
        "windows",
        "booking",
    ]
    for key in required:
        if key not in data:
            issues.append(f"Missing required key '{key}'")
    if data.get("currency") != "USD":
        issues.append(f"Expected currency=USD, got {data.get('currency')}")

    charges = data.get("charges", {})
    if charges.get("genstPercent") != 13:
        issues.append(f"Expected genstPercent=13, got {charges.get('genstPercent')}")
    if charges.get("serviceChargePercent") != 10:
        issues.append(f"Expected serviceChargePercent=10, got {charges.get('serviceChargePercent')}")
    if charges.get("cleaningUSD") != 0:
        issues.append(f"Expected cleaningUSD=0, got {charges.get('cleaningUSD')}")
    if charges.get("perPersonNightLevyUSD") != 0:
        issues.append(f"Expected perPersonNightLevyUSD=0, got {charges.get('perPersonNightLevyUSD')}")

    windows = data.get("windows", [])
    if not isinstance(windows, list) or len(windows) == 0:
        issues.append("No rate windows present")
        return issues

    # Verify contiguous date coverage with zero gaps or overlaps
    prev_end: Optional[dt.date] = None
    for idx, w in enumerate(windows):
        try:
            start = dt.date.fromisoformat(w["firstNight"])
            end = dt.date.fromisoformat(w["lastNight"])
        except Exception as e:
            issues.append(f"window[{idx}] invalid ISO date: {e}")
            continue
        if end < start:
            issues.append(f"window[{idx}] lastNight < firstNight ({start}..{end})")
        if not isinstance(w.get("baseUSD"), (int, float)) or w["baseUSD"] <= 0:
            issues.append(f"window[{idx}] invalid baseUSD: {w.get('baseUSD')}")
        if prev_end is not None:
            expected_start = prev_end + dt.timedelta(days=1)
            if start != expected_start:
                issues.append(
                    f"window[{idx}] non-contiguous date: expected {expected_start}, got {start}"
                )
        prev_end = end

    if windows and data.get("firstNight") != windows[0].get("firstNight"):
        issues.append("Top-level firstNight does not match windows[0].firstNight")
    if windows and data.get("lastNight") != windows[-1].get("lastNight"):
        issues.append("Top-level lastNight does not match windows[-1].lastNight")
    return issues


def validate_ai_plugin_feed(data: Dict[str, Any]) -> List[str]:
    issues: List[str] = []
    for key in [
        "schema_version",
        "name_for_human",
        "name_for_model",
        "description_for_human",
        "description_for_model",
        "api",
        "contact_email",
    ]:
        if key not in data:
            issues.append(f"Missing required key '{key}'")
    api_url = (data.get("api") or {}).get("url")
    if api_url != "https://aquia.ai/openapi.json":
        issues.append(f"Expected api.url='https://aquia.ai/openapi.json', got {api_url!r}")
    if data.get("contact_email") != "stay@aquia.ai":
        issues.append(f"Expected contact_email='stay@aquia.ai', got {data.get('contact_email')!r}")
    return issues


def validate_openapi_feed(data: Dict[str, Any]) -> List[str]:
    issues: List[str] = []
    version = str(data.get("openapi", ""))
    if not version.startswith("3.1"):
        issues.append(f"Expected OpenAPI 3.1.x, got {version!r}")
    paths = data.get("paths", {})
    for expected_path in ["/api/estate.json", "/api/rates-2027-2029.json"]:
        if expected_path not in paths:
            issues.append(f"Missing OpenAPI path '{expected_path}'")
    schemas = (data.get("components") or {}).get("schemas", {})
    for expected_schema in ["Estate", "Booking", "Rates", "Window"]:
        if expected_schema not in schemas:
            issues.append(f"Missing OpenAPI schema '{expected_schema}'")
    return issues


FEED_VALIDATORS = {
    "/api/estate.json": validate_estate_feed,
    "/api/rates-2027-2029.json": validate_rates_feed,
    "/.well-known/ai-plugin.json": validate_ai_plugin_feed,
    "/openapi.json": validate_openapi_feed,
}


def audit_ai_feed(path: str, timeout: int) -> Dict[str, Any]:
    url = BASE_URL + path
    res = fetch_no_redirect(url, timeout=timeout)
    forbidden = find_forbidden_strings(res["body"])
    schema_issues: List[str] = []
    valid_json = False
    summary_meta: Dict[str, Any] = {}

    if res["status"] == 200:
        try:
            parsed = json.loads(res["body"])
            valid_json = True
            validator = FEED_VALIDATORS[path]
            schema_issues = validator(parsed)
            if path == "/api/estate.json":
                summary_meta = {
                    "asOf": parsed.get("asOf"),
                    "bedrooms": parsed.get("bedrooms"),
                    "maxGuests": parsed.get("maxGuests"),
                }
            elif path == "/api/rates-2027-2029.json":
                summary_meta = {
                    "asOf": parsed.get("asOf"),
                    "window_count": len(parsed.get("windows", [])),
                    "coverage": f"{parsed.get('firstNight')}..{parsed.get('lastNight')}",
                }
            elif path == "/.well-known/ai-plugin.json":
                summary_meta = {
                    "schema_version": parsed.get("schema_version"),
                    "name_for_model": parsed.get("name_for_model"),
                }
            elif path == "/openapi.json":
                summary_meta = {
                    "openapi": parsed.get("openapi"),
                    "paths": list(parsed.get("paths", {}).keys()),
                }
        except json.JSONDecodeError as e:
            schema_issues.append(f"Invalid JSON: {e}")
    else:
        schema_issues.append(f"Expected HTTP 200, got {res['status']}")

    passed = (
        res["status"] == 200
        and valid_json
        and len(schema_issues) == 0
        and len(forbidden) == 0
    )
    return {
        "path": path,
        "url": url,
        "status": res["status"],
        "latency_ms": res["latency_ms"],
        "bytes": res["bytes"],
        "valid_json": valid_json,
        "forbidden_hits": forbidden,
        "schema_issues": schema_issues,
        "meta": summary_meta,
        "passed": passed,
    }


def render_markdown(report: Dict[str, Any]) -> str:
    s = report["summary"]
    lines = [
        "# AQUIA Anguilla — Weekly Health, Schema & AI-Feed Sentinel",
        "",
        f"- **Run Timestamp (UTC):** `{report['run_utc']}`",
        f"- **Core `aquia.ai` Verdict:** **{s['core_status']}**",
        f"- **External Booking / TLS Verdict:** **{s['external_status']}**",
        f"- **Sitemap URLs:** `{s['sitemap_passed']}/{s['sitemap_total']}` direct HTTP 200 (expected `{s['sitemap_expected']}`, redirects: `{s['sitemap_redirects']}`, forbidden hits: `{s['sitemap_forbidden_hits']}`)",
        f"- **AI JSON Feeds:** `{s['feeds_passed']}/{s['feeds_total']}` valid",
        f"- **Primary TLS (`aquia.ai`):** `{'OK' if report['primary_tls']['tls_ok'] else 'FAIL'}` (expires in `{report['primary_tls']['days_until_expiry']}` days, `{report['primary_tls']['not_after']}`)",
        "",
        "## 1. AI JSON Feeds Validation",
        "",
        "| Feed | HTTP | Valid JSON | Forbidden Hits | Schema Issues | Latency |",
        "|---|---:|---|---:|---|---:|",
    ]
    for f in report["ai_feeds"]:
        issues = "None" if not f["schema_issues"] else "; ".join(f["schema_issues"])
        lines.append(
            f"| `{f['path']}` | {f['status']} | {'PASS' if f['valid_json'] else 'FAIL'} | "
            f"{len(f['forbidden_hits'])} | {issues} | {f['latency_ms']} ms |"
        )

    lines.extend([
        "",
        "## 2. External Booking Engine & TLS Sentinel",
        "",
        "| Target | Status | TLS | Forbidden Hits | Detail |",
        "|---|---|---|---|---|",
    ])

    gt = report["external"]["guesty_terms"]
    gt_detail = (
        f"Forbidden string(s): {', '.join(gt['forbidden_hits'])}"
        if gt["forbidden_hits"]
        else "Clean"
    )
    if gt["error"]:
        gt_detail = gt["error"]
    lines.append(
        f"| `{GUESTY_TERMS_URL}` | HTTP {gt['status']} | "
        f"{'OK (' + str(gt['tls']['days_until_expiry']) + 'd)' if gt['tls']['tls_ok'] else 'FAIL'} | "
        f"{len(gt['forbidden_hits'])} | {gt_detail} |"
    )

    bk = report["external"]["book_tls"]
    bk_status = "PASS" if bk["tls_ok"] else "WARN / TLS FAIL"
    bk_detail = (
        f"Cert valid ({bk['days_until_expiry']}d, {bk['tls_version']})"
        if bk["tls_ok"]
        else f"DNS={bk['dns_ips']}; {bk['error']}"
    )
    lines.append(
        f"| `https://{BOOK_HOST}` | {bk_status} | {'OK' if bk['tls_ok'] else 'FAIL'} | n/a | {bk_detail} |"
    )

    lines.extend([
        "",
        "## 3. Sitemap URL Audit (Direct HTTP 200, Zero 301s, JSON-LD & Forbidden Copy)",
        "",
        "| # | URL | HTTP | Redirect | JSON-LD Blocks | Forbidden | Latency | Result |",
        "|---:|---|---:|---|---:|---:|---:|---|",
    ])
    for i, item in enumerate(report["sitemap_urls"], 1):
        redir = item["location"] if item["is_redirect"] else "None"
        forb = ", ".join(item["forbidden_hits"]) if item["forbidden_hits"] else "0"
        lines.append(
            f"| {i} | `{item['url']}` | {item['status']} | {redir} | "
            f"{item['json_ld_blocks']} | {forb} | {item['latency_ms']} ms | "
            f"{'PASS' if item['passed'] else 'FAIL'} |"
        )

    if report["action_items"]:
        lines.extend(["", "## Action Items", ""])
        for act in report["action_items"]:
            lines.append(f"- {act}")

    lines.append("")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="AQUIA Anguilla Weekly Health, Schema & AI-Feed Sentinel"
    )
    parser.add_argument(
        "--output-dir",
        type=pathlib.Path,
        default=pathlib.Path("reports"),
        help="Directory to write health_sentinel.json and health_sentinel.md",
    )
    parser.add_argument(
        "--expected-urls",
        type=int,
        default=EXPECTED_SITEMAP_URLS,
        help="Expected number of URLs in sitemap.xml (default: 26)",
    )
    parser.add_argument(
        "--timeout",
        type=int,
        default=20,
        help="HTTP timeout in seconds (default: 20)",
    )
    parser.add_argument(
        "--strict-external",
        action="store_true",
        help="Exit non-zero if external checks (Guesty terms forbidden copy or book.aquia.ai TLS) fail",
    )
    args = parser.parse_args()
    args.output_dir.mkdir(parents=True, exist_ok=True)

    run_utc = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    action_items: List[str] = []

    # 1. Fetch sitemap.xml
    sm_res = fetch_no_redirect(SITEMAP_URL, timeout=args.timeout)
    sitemap_urls: List[str] = []
    sitemap_error: Optional[str] = None
    if sm_res["status"] == 200:
        try:
            root = ET.fromstring(sm_res["body"])
            ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
            sitemap_urls = [
                el.text.strip()
                for el in root.findall(".//sm:url/sm:loc", ns)
                if el.text and el.text.strip()
            ]
        except ET.ParseError as e:
            sitemap_error = f"Sitemap XML parse error: {e}"
    else:
        sitemap_error = f"Sitemap fetch failed: status={sm_res['status']} error={sm_res['error']}"

    if sitemap_error:
        action_items.append(f"[CRITICAL] {sitemap_error}")
    if len(sitemap_urls) != args.expected_urls:
        action_items.append(
            f"[CRITICAL] Sitemap URL count mismatch: expected {args.expected_urls}, found {len(sitemap_urls)}"
        )

    # 2. Audit all sitemap URLs concurrently
    url_results: List[Dict[str, Any]] = []
    if sitemap_urls:
        with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
            futs = [pool.submit(audit_sitemap_url, u, args.timeout) for u in sitemap_urls]
            for fut in futs:
                url_results.append(fut.result())

    for u in url_results:
        if not u["passed"]:
            action_items.append(
                f"[CRITICAL] Sitemap URL failed: {u['url']} (status={u['status']}, "
                f"redirect={u['location']}, forbidden={u['forbidden_hits']}, ld_err={u['json_ld_errors']})"
            )

    # 3. Validate all 4 AI JSON feeds
    feed_results = [audit_ai_feed(p, args.timeout) for p in AI_FEEDS]
    for f in feed_results:
        if not f["passed"]:
            action_items.append(
                f"[CRITICAL] AI feed failed: {f['path']} (status={f['status']}, "
                f"issues={f['schema_issues']}, forbidden={f['forbidden_hits']})"
            )

    # 4. Primary TLS check
    primary_tls = check_tls_host("aquia.ai", 443, timeout=12)
    if not primary_tls["tls_ok"]:
        action_items.append(f"[CRITICAL] Primary TLS failed for aquia.ai: {primary_tls['error']}")
    elif primary_tls["days_until_expiry"] is not None and primary_tls["days_until_expiry"] < 14:
        action_items.append(
            f"[CRITICAL] aquia.ai TLS cert expires in {primary_tls['days_until_expiry']} days"
        )

    # 5. External checks: Guesty /en/terms & book.aquia.ai TLS
    guesty_res = fetch_no_redirect(GUESTY_TERMS_URL, timeout=args.timeout)
    guesty_forbidden = find_forbidden_strings(guesty_res["body"])
    guesty_tls = check_tls_host("aquia.guestybookings.com", 443, timeout=12)
    guesty_passed = guesty_res["status"] == 200 and guesty_tls["tls_ok"] and not guesty_forbidden
    if guesty_res["status"] != 200:
        action_items.append(f"[EXTERNAL] Guesty /en/terms returned HTTP {guesty_res['status']}")
    if guesty_forbidden:
        action_items.append(
            f"[EXTERNAL] Guesty /en/terms contains forbidden string(s): {guesty_forbidden} "
            "(update Guesty booking engine terms copy)"
        )

    book_tls = check_tls_host(BOOK_HOST, 443, timeout=12)
    if not book_tls["tls_ok"]:
        action_items.append(
            f"[EXTERNAL] https://{BOOK_HOST} TLS handshake failed: {book_tls['error']} "
            "(provision/renew custom-domain SSL certificate on Guesty/DNS host)"
        )

    sitemap_passed = sum(1 for u in url_results if u["passed"])
    sitemap_redirects = sum(1 for u in url_results if u["is_redirect"])
    sitemap_forbidden_hits = sum(len(u["forbidden_hits"]) for u in url_results)
    feeds_passed = sum(1 for f in feed_results if f["passed"])

    core_ok = (
        sitemap_error is None
        and len(sitemap_urls) == args.expected_urls
        and sitemap_passed == len(url_results)
        and feeds_passed == len(feed_results)
        and primary_tls["tls_ok"]
    )
    external_ok = guesty_passed and book_tls["tls_ok"]

    report = {
        "run_utc": run_utc,
        "base_url": BASE_URL,
        "summary": {
            "core_status": "PASS" if core_ok else "FAIL",
            "external_status": "PASS" if external_ok else "WARN",
            "sitemap_expected": args.expected_urls,
            "sitemap_total": len(url_results),
            "sitemap_passed": sitemap_passed,
            "sitemap_redirects": sitemap_redirects,
            "sitemap_forbidden_hits": sitemap_forbidden_hits,
            "feeds_total": len(feed_results),
            "feeds_passed": feeds_passed,
        },
        "primary_tls": primary_tls,
        "ai_feeds": feed_results,
        "sitemap_urls": url_results,
        "external": {
            "guesty_terms": {
                "url": GUESTY_TERMS_URL,
                "status": guesty_res["status"],
                "latency_ms": guesty_res["latency_ms"],
                "bytes": guesty_res["bytes"],
                "forbidden_hits": guesty_forbidden,
                "tls": guesty_tls,
                "error": guesty_res["error"],
                "passed": guesty_passed,
            },
            "book_tls": book_tls,
        },
        "action_items": action_items,
    }

    json_path = args.output_dir / "health_sentinel.json"
    md_path = args.output_dir / "health_sentinel.md"
    json_path.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    md_path.write_text(render_markdown(report), encoding="utf-8")

    print(
        f"[health_sentinel] Core={report['summary']['core_status']} "
        f"({sitemap_passed}/{len(url_results)} URLs, {feeds_passed}/{len(feed_results)} AI feeds) | "
        f"External={report['summary']['external_status']} | "
        f"Wrote {json_path} & {md_path}"
    )

    if not core_ok:
        return 1
    if args.strict_external and not external_ok:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
