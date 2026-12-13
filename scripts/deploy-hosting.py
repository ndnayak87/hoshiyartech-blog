# -*- coding: utf-8 -*-
"""Deploy dist/ to Firebase Hosting via REST API.

Kyun REST? Is machine par Node/firebase-CLI ka network block hai, Python ka chalta hai.

Chalane ka tareeka:
    python scripts/deploy-hosting.py            # poora deploy (upload + finalize + release)
    python scripts/deploy-hosting.py --dry-run  # sirf check: kitni files, kitna size

Service account key ka path: environment variable FIREBASE_KEY se aa sakta hai,
warna niche wala default. Key ko Firebase Console → Project settings →
Service accounts se banaya jata hai.
"""
import gzip
import hashlib
import mimetypes
import os
import sys
import time

import requests
from google.auth.transport.requests import Request as AuthRequest
from google.oauth2 import service_account

KEY = os.environ.get(
    "FIREBASE_KEY",
    r"C:\Users\ndnay\Downloads\hoshiyartech-c61ee-firebase-adminsdk-fbsvc-5b8cbc1d25.json",
)
SITE = "hoshiyartech-c61ee"
DIST = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "dist")
API = "https://firebasehosting.googleapis.com/v1beta1"
DRY = "--dry-run" in sys.argv

creds = service_account.Credentials.from_service_account_file(
    KEY, scopes=["https://www.googleapis.com/auth/cloud-platform"]
)

for attempt in range(6):
    try:
        creds.refresh(AuthRequest())
        break
    except Exception as e:
        print(f"token try {attempt + 1} fail: {type(e).__name__}, retry...")
        time.sleep(5 * (attempt + 1))
else:
    sys.exit("token failed after retries")
token = creds.token
print("token ok")
H = {"Authorization": "Bearer " + token, "Content-Type": "application/json"}


def call(method, url, **kw):
    last = None
    for attempt in range(6):
        try:
            r = requests.request(method, url, headers=H, timeout=120, **kw)
            if r.status_code < 500:
                return r
            last = f"HTTP {r.status_code}: {r.text[:300]}"
        except Exception as e:
            last = f"{type(e).__name__}: {e}"
        print(f"retry {attempt + 1} {method} {url.split('googleapis.com')[-1][:60]} :: {str(last)[:120]}")
        time.sleep(5 * (attempt + 1))
    sys.exit(f"FAILED {method} {url} :: {last}")


# 1. files collect karo (hosting API ko gzipped bytes chahiye; hash = gzip bytes ka sha256)
files = {}
for root, _, names in os.walk(DIST):
    for n in names:
        full = os.path.join(root, n)
        rel = "/" + os.path.relpath(full, DIST).replace(os.sep, "/")
        with open(full, "rb") as f:
            raw = f.read()
        data = gzip.compress(raw, compresslevel=9)
        files[rel] = (data, hashlib.sha256(data).hexdigest())

total = sum(len(d) for d, _ in files.values())
print(f"local files: {len(files)} ({total / 1024 / 1024:.2f} MB gzipped)")
if DRY:
    for p in sorted(files)[:10]:
        print("   ", p)
    print("dry-run: kuch upload nahi kiya")
    sys.exit(0)

# 2. naya version banao (cleanUrls + SPA rewrite + cache headers)
r = call("POST", f"{API}/projects/-/sites/{SITE}/versions", json={
    "config": {
        "cleanUrls": True,
        "rewrites": [{"glob": "**", "path": "/index.html"}],
        "headers": [
            # HTML / clean URLs kabhi cache mat karo — naya deploy turant dikhe.
            # (Baad wale rules isi header ko override karte hain.)
            {"glob": "**", "headers": {
                "Cache-Control": "no-cache"}},
            # Vite ke hashed assets kabhi nahi badalte -> 1 saal immutable
            {"glob": "/assets/**", "headers": {
                "Cache-Control": "public, max-age=31536000, immutable"}},
            # Images / fonts 30 din
            {"glob": "**/*.@(webp|jpg|jpeg|png|gif|svg|ico|woff2)", "headers": {
                "Cache-Control": "public, max-age=2592000"}},
        ],
    },
})
if r.status_code >= 400:
    sys.exit(f"create version failed: {r.status_code} {r.text[:500]}")
ver = r.json()["name"]
print("version:", ver)

# 3. kaunsi files upload karni hain
r = call("POST", f"{API}/{ver}:populateFiles",
         json={"files": {p: h for p, (_, h) in files.items()}})
pop = r.json()
print("upload required:", len(pop.get("uploadRequiredHashes", [])))

# 4. missing blobs upload
by_hash = {}
for p, (data, h) in files.items():
    by_hash.setdefault(h, data)
need = pop.get("uploadRequiredHashes", [])
for i, h in enumerate(need):
    data = by_hash[h]
    for attempt in range(8):
        try:
            u = requests.put(pop["uploadUrl"] + "/" + h, data=data,
                             headers={"Authorization": "Bearer " + token,
                                      "Content-Type": "application/octet-stream",
                                      "x-goog-hash": "sha256=" + h},
                             timeout=180)
            if u.status_code < 500:
                break
            last = f"HTTP {u.status_code}: {u.text[:200]}"
        except Exception as e:
            last = f"{type(e).__name__}"
        print(f"  upload {i + 1} retry {attempt + 1}: {str(last)[:100]}")
        time.sleep(4 * (attempt + 1))
    else:
        sys.exit(f"upload fail {h[:12]}: {last}")
    if u.status_code >= 400:
        sys.exit(f"upload fail {h[:12]}: {u.status_code} {u.text[:500]}")
    if (i + 1) % 10 == 0:
        print(f"  uploaded {i + 1}/{len(need)}")
print("uploads done")

# 5. finalize
r = call("PATCH", f"{API}/{ver}?updateMask=status", json={"status": "FINALIZED"})
print("finalized:", r.json().get("status"))

# 6. release (versionName query param me jata hai, body khaali)
r = call("POST", f"{API}/projects/-/sites/{SITE}/releases",
         params={"versionName": f"sites/{SITE}/versions/{ver.split('/')[-1]}"},
         json={})
print("RELEASED:", r.json().get("name"))
