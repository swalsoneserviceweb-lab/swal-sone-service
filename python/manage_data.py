#!/usr/bin/env python3
"""Optional helper to validate the site's JSON data file. GitHub Pages does not run Python."""
import json
from pathlib import Path
p = Path(__file__).resolve().parents[1] / "data" / "events.json"
data = json.loads(p.read_text(encoding="utf-8"))
for key in ("events", "registrations", "results"):
    if not isinstance(data.get(key, []), list):
        raise SystemExit(f"{key} must be a list")
print("Data JSON is valid.")
