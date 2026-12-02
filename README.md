# nikolaosnikoliadis.gr

Personal portfolio of Nikolaos Nikoliadis, Python & AI Engineer (Backend, LLMs, RAG).
Live at **https://nikolaosnikoliadis.gr**.

A single static page: plain HTML, one CSS file and a small vanilla JS file.
No frameworks, no build step, no trackers or analytics.

- Light and dark themes (follows the system setting, with a toggle)
- English / Greek toggle (choice saved in `localStorage`)
- Responsive, accessible, system fonts only

## Run locally

Any static file server works. With Python:

```bash
python -m http.server 8000
```

Then open http://localhost:8000. (Opening `index.html` directly also works, but
the CV link and `404.html` use root-relative paths that need a server.)

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | The page (English text lives here) |
| `style.css` | All styles, including theme tokens |
| `main.js` | Theme and language toggles; Greek translations |
| `404.html` | Not-found page served by GitHub Pages |
| `assets/` | Favicon, Open Graph image, CV PDF |
| `CNAME` | Custom domain for GitHub Pages |

## Editing content

- English text: edit `index.html` directly.
- Greek text: edit the `el` object in `main.js`. Keys match the `data-i18n`
  attributes in `index.html`.
- CV: replace `assets/Nikolaos_Nikoliadis_CV.pdf`.

## Deployment

Hosted on GitHub Pages from the `main` branch (root folder) with the custom
domain in `CNAME`. Pushing to `main` publishes the site.
