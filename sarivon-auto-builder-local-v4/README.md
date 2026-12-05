# Sarivon Auto Builder v4 — Local

Standalone local version of the Sarivon Auto Builder tool. No server, no account needed. Saved shops are stored in your browser (localStorage) only.

## Run it

**Windows:** double-click `run.bat` (runs `python -m http.server 8000`), then open http://localhost:8000

**Mac / Linux:**
```sh
./run.sh
# or: python3 -m http.server 8000
```
Then open http://localhost:8000

Python 3 is required. If `python3` is not on your PATH, install Python 3 from python.org.

## How to use

1. Enter **shop name + domain** (email is auto-generated as `support@domain`).
2. Pick a topic — Skirts / Dresses / Jewelry / Bags — and one of 6 flat tones (no gradients).
3. Preview any of the 15 pages (Home + 14 policy pages: About Us, Contact, FAQs, Shipping, Return, Privacy, Terms, Cookie, Payment, Cancellation, DMCA, Intellectual Property, Accessibility, Do Not Sell).
4. Click **Tải theme ZIP**. Filling only shop name + domain is enough — you do **not** need to save the shop first.
   - The ZIP is named by domain, e.g. `kavressa.com` → `kavressa-com-sarivon-theme.zip`
   - Download buttons are in the preview bar, in the highlighted download section, and on each saved-shop row.
   - The single-HTML button is **view-only** — it is for checking one page in a browser, never for uploading.

## What the ZIP contains

- `theme.json` — first in the ZIP, so Sarivon recognises it as a theme
- `index.html` — Home (with "The Collection, Up Close")
- `pages/*.html` — the 14 policy pages, with long product-specific content (sizes, materials, care) per topic
- `images/*.jpg` — photos, when they load
- `README.md` — this guide

Contact block on every page: `[company] / support@domain.com / [address] / Monday – Saturday, 8:00 AM – 7:00 PM (EST)`. Shipping flat $6.99 · 30-day returns.

## Upload to Sarivon — 5 steps

1. In Sarivon admin, go to **Giao diện / Theme**.
2. Choose **Upload theme / Tải theme lên**.
3. Select the theme ZIP file (do **NOT** unzip it).
4. Wait for the upload to finish, then set it as the active theme.
5. Open your store and check Home + the 14 policy pages.

**NEVER upload the theme ZIP via Backup & Restore** — a theme ZIP is not a backup file. And never upload a single HTML file as a theme.

## If a photo fails while building the ZIP

That page shows a flat-colour placeholder instead, the tool tells you which photo failed, and the ZIP still downloads complete. This is intentional (v4 fix) — one bad photo must never kill the whole ZIP.

## Notes

- The preview and the exported ZIP use the **exact same** layout CSS and tone variables (generated from one shared function in `js/app.js`), so what you see is what Sarivon gets.
- The tool needs internet once for the JSZip CDN library and for the stock photos. Everything else works offline.
- Files: `index.html`, `css/style.css`, `js/app.js`, `js/products.js`.
