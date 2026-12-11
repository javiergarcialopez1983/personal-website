# Javier García López — Personal Brand Website

Static personal brand website for **Javier García López** (Principal Telco OSS Solution Architect — Service & Network Orchestration, Autonomous Networks, and Deterministic Automation).

## Structure

- `index.html`: Semantic HTML5 document with OpenGraph metadata, `ProfilePage` / `Person` JSON-LD, no-FOUC Dark/Light theme initialization, and bilingual `EN` / `ES` support.
- `styles/main.css`: Responsive split-screen sticky desktop layout, asymmetric Bento Grid, edge-dissolved monochrome portrait styling, accessible modals, and ATS-friendly `@media print` stylesheet.
- `js/app.js`: Zero-dependency ES module handling `EN` / `ES` i18n, Dark/Light theme toggle, scroll-spy navigation, interactive 4-layer architecture blueprint, focus-trapped modals, and fuzzy `Cmd+K` / `Ctrl+K` Command Palette.
- `assets/`: Transparent RGBA monochrome portraits (`AVIF` and `WebP`) for dark (`#121315`) and light (`#FAF9FB`) themes, plus `favicon.svg`.
- `robots.txt` & `sitemap.xml`: Static search indexing configuration.

## Local Preview

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080/`.

## Deployment

Zero build step required. Publish the repository root (`/`) directly to **Cloudflare Pages**, **Vercel**, or **GitHub Pages**.
