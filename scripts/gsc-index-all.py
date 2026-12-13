# -*- coding: utf-8 -*-
"""Saare posts ka Google Search Console indexing status (batch).

Chalane ka tareeka:
    python scripts/gsc-index-all.py

Sitemap (dist/sitemap.xml) se post URLs leta hai, har ek ko URL Inspection API
se check karta hai aur summary + detailed report deta hai.
"""
import os
import re
import sys
import time

import requests
from google.auth.transport.requests import Request as AuthRequest
from google.oauth2 import service_account

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

KEY = os.environ.get(
    "GSC_KEY",
    r"C:\Users\ndnay\Downloads\hoshiyartech-c61ee-firebase-adminsdk-fbsvc-5b8cbc1d25.json",
)
SITE = "https://hoshiyartech.in/"
SITEMAP_FILE = os.path.join(os.path.dirname(__file__), "..", "dist", "sitemap.xml")
OUT_FILE = os.path.join(
    os.environ.get("TEMP", "."), "gsc-index-report.txt"
)

creds = service_account.Credentials.from_service_account_file(
    KEY, scopes=["https://www.googleapis.com/auth/webmasters"]
)
creds.refresh(AuthRequest())
H = {"Authorization": "Bearer " + creds.token}

with open(SITEMAP_FILE, encoding="utf-8") as f:
    xml = f.read()

urls = [u for u in re.findall(r"<loc>(.*?)</loc>", xml) if "/post/" in u]
urls.sort()
print("checking %d post URLs...\n" % len(urls))

results = []
for i, url in enumerate(urls, 1):
    body = {"inspectionUrl": url, "siteUrl": SITE}
    try:
        r = requests.post(
            "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
            headers=H,
            json=body,
            timeout=90,
        )
    except Exception as e:  # network hiccup
        results.append((url, "ERROR", str(e), "", ""))
        continue
    if r.status_code != 200:
        results.append((url, "ERROR %s" % r.status_code, r.text[:120].replace("\n", " "), "", ""))
        continue
    idx = r.json().get("inspectionResult", {}).get("indexStatusResult", {})
    results.append(
        (
            url,
            idx.get("verdict") or "-",
            idx.get("coverageState") or "-",
            idx.get("lastCrawlTime") or "-",
            idx.get("googleCanonical") or "-",
        )
    )
    if i % 10 == 0:
        print("  ...%d/%d" % (i, len(urls)))
    time.sleep(0.25)

buckets = {}
for url, verdict, coverage, crawl, canon in results:
    key = coverage
    buckets.setdefault(key, []).append(url)

print("\n== SUMMARY ==")
for key in sorted(buckets, key=lambda k: -len(buckets[k])):
    print("%3d  %s" % (len(buckets[key]), key))
print("total:", len(results))

print("\n== NOT INDEXED ==")
for url, verdict, coverage, crawl, canon in results:
    if "indexed" in coverage.lower() and "not indexed" not in coverage.lower():
        continue
    if coverage.lower().startswith("submitted and indexed"):
        continue
    print("-", url)
    print("   ", coverage, "| verdict:", verdict)

with open(OUT_FILE, "w", encoding="utf-8") as f:
    f.write("GSC index report — %s\n\n" % time.strftime("%Y-%m-%d %H:%M:%S"))
    for url, verdict, coverage, crawl, canon in results:
        f.write("%s\n  verdict: %s\n  coverage: %s\n  lastCrawl: %s\n  canonical: %s\n\n"
                % (url, verdict, coverage, crawl, canon))
print("\nfull report:", OUT_FILE)
