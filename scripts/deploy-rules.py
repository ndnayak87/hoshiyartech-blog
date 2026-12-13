# -*- coding: utf-8 -*-
"""Deploy firestore.rules to Firebase via REST API.

Chalane ka tareeka:
    python scripts/deploy-rules.py
"""
import os
import sys

import requests
from google.auth.transport.requests import Request as AuthRequest
from google.oauth2 import service_account

KEY = os.environ.get(
    "FIREBASE_KEY",
    r"C:\Users\ndnay\Downloads\hoshiyartech-c61ee-firebase-adminsdk-fbsvc-5b8cbc1d25.json",
)
PROJECT = "hoshiyartech-c61ee"
API = "https://firebaserules.googleapis.com/v1"
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
RULES_FILE = os.path.join(ROOT, "firestore.rules")

creds = service_account.Credentials.from_service_account_file(
    KEY, scopes=["https://www.googleapis.com/auth/cloud-platform"]
)
creds.refresh(AuthRequest())
H = {"Authorization": "Bearer " + creds.token, "Content-Type": "application/json"}

with open(RULES_FILE, "r", encoding="utf-8") as f:
    content = f.read()

# 1. Naya ruleset banao
r = requests.post(
    f"{API}/projects/{PROJECT}/rulesets",
    headers=H,
    json={"source": {"files": [{"name": "firestore.rules", "content": content}]}},
    timeout=120,
)
print("ruleset:", r.status_code)
if r.status_code >= 300:
    print(r.text[:1000])
    sys.exit(1)
ruleset = r.json().get("name")
print("created:", ruleset)

# 2. Release update karo
r = requests.patch(
    f"{API}/projects/{PROJECT}/releases/cloud.firestore",
    headers=H,
    json={"release": {"name": f"projects/{PROJECT}/releases/cloud.firestore", "rulesetName": ruleset}},
    timeout=120,
)
print("release:", r.status_code)
if r.status_code >= 300:
    print(r.text[:1000])
    sys.exit(1)
print("rules deployed:", r.json().get("rulesetName"))
