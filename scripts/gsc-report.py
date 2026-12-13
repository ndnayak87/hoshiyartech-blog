# -*- coding: utf-8 -*-
"""Google Search Console report: sitemap re-submit + har URL ka indexing status.

Chalane ka tareeka:
    python scripts/gsc-report.py
    python scripts/gsc-report.py <url1> <url2> ...   (sirf khaas URL check karne ke liye)

Service account key ka path: environment variable GSC_KEY se aa sakta hai,
warna niche wala default path use hota hai. Search Console me service account
(email: firebase-adminsdk-fbsvc@hoshiyartech-c61ee.iam.gserviceaccount.com)
ko at least "Full" permission mili honi chahiye.
"""
import io
import json
import os
import sys

import requests
from google.auth.transport.requests import Request as AuthRequest
from google.oauth2 import service_account

KEY = os.environ.get(
    "GSC_KEY",
    r"C:\Users\ndnay\Downloads\hoshiyartech-c61ee-firebase-adminsdk-fbsvc-5b8cbc1d25.json",
)
SITE = "https://hoshiyartech.in/"
SITEMAP = "https://hoshiyartech.in/sitemap.xml"
DEFAULT_URLS = [
    "https://hoshiyartech.in/post/youtube-shorts-par-views-kyon-nahi-aate",
]

creds = service_account.Credentials.from_service_account_file(
    KEY, scopes=["https://www.googleapis.com/auth/webmasters"]
)
creds.refresh(AuthRequest())
H = {"Authorization": "Bearer " + creds.token}

out = []
q = requests.utils.quote

# 1. sitemap re-submit + status
su = "https://searchconsole.googleapis.com/webmasters/v3/sites/%s/sitemaps/%s" % (
    q(SITE, safe=""),
    q(SITEMAP, safe=""),
)
r = requests.put(su, headers=H, timeout=60)
out.append("sitemap re-submit: HTTP %s" % r.status_code)
r = requests.get(su, headers=H, timeout=60)
out.append("sitemap status: %s" % json.dumps(r.json(), ensure_ascii=False))

# 2. URL inspection
urls = sys.argv[1:] or DEFAULT_URLS
out.append("")
out.append("== URL INSPECTION ==")
for url in urls:
    r = requests.post(
        "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
        headers=H,
        json={"inspectionUrl": url, "siteUrl": SITE},
        timeout=90,
    )
    out.append("--- %s" % url)
    if r.status_code != 200:
        out.append("    ERROR %s %s" % (r.status_code, r.text[:200].replace("\n", " ")))
        continue
    idx = r.json().get("inspectionResult", {}).get("indexStatusResult", {})
    out.append("    verdict     : %s" % idx.get("verdict"))
    out.append("    coverage    : %s" % idx.get("coverageState"))
    out.append("    lastCrawl   : %s" % idx.get("lastCrawlTime"))
    out.append("    google canon: %s" % idx.get("googleCanonical"))
    out.append("    user canon  : %s" % idx.get("userCanonical"))

text = "\n".join(out)
print(text)
