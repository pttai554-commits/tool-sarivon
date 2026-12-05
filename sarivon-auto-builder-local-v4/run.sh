#!/bin/sh
cd "$(dirname "$0")"
echo "Sarivon Auto Builder v4 — open http://localhost:8000"
python3 -m http.server 8000
