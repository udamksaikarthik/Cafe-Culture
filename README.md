# Cafe Culture — Website Prototype

A clean, modern, mobile-friendly **prototype website** for **Cafe Culture**, an
independent café on Taunton High Street (49 High Street, Taunton, TA1 3PR).

> ⚠️ **This is a prototype/demo website**, created to showcase a proposed design
> to the business. It is **not** the official live Cafe Culture website.

## Project overview

A single-page static website that helps customers:

1. Understand what Cafe Culture offers
2. View the full menu clearly (filterable accordion + original menu-card scans)
3. See opening hours and contact information (with today's hours highlighted)
4. Find the café easily on Taunton High Street
5. Feel encouraged to pop in for breakfast, coffee, lunch or cake

Key features: sticky mobile navigation, floating "Call Now" button on mobile,
smooth scrolling, menu category filtering + accordion, image lightbox for the
menu cards and gallery, today's opening-hours highlight, and a print-friendly
menu.

## Tech stack

- HTML5 (semantic)
- CSS3 (custom design system with CSS variables, responsive media queries)
- Vanilla JavaScript (no frameworks, no build step)

No dependencies. Google Fonts are a progressive enhancement and the site works
fully offline with system/serif fallbacks.

## Folder structure

```
Cafe Culture/
├── assets/
│   └── images/        Photos + 4 menu-card scans
├── css/
│   └── styles.css     All styling
├── js/
│   └── script.js      All interactivity
├── index.html         Page structure & content
├── CLAUDE.md          Project guidance for Claude / developers
└── README.md          This file
```

## How to run locally

**Option 1 — simplest:** double-click `index.html` to open it in your browser.

**Option 2 — local server (recommended for testing):**

```bash
# Python 3
python -m http.server 8000

# or Node (if http-server is installed)
npx http-server -p 8000
```

Then visit <http://localhost:8000>.

## How to deploy

### Netlify (drag & drop — easiest)
1. Sign in at [netlify.com](https://www.netlify.com/).
2. Go to **Sites → Add new site → Deploy manually**.
3. Drag the **whole project folder** onto the upload area.
4. Netlify gives you a live URL instantly. (No build command or publish
   directory needed — it's a static site.)

### GitHub Pages
1. Create a GitHub repository and push the project to it.
2. In the repo: **Settings → Pages**.
3. Under **Build and deployment**, set **Source: Deploy from a branch**.
4. Choose branch `main` and folder `/ (root)`, then **Save**.
5. Your site will be published at
   `https://<username>.github.io/<repository-name>/`.

Either way, no configuration is required because this is a plain static site.

## Notes

- This is a **prototype/demo** website concept, not the official live site.
- No real online ordering, booking or delivery is implemented or implied.
- Review highlights are summarised from public ratings for demonstration only
  and are not presented as individually verified testimonials.
- No copyrighted Google/Tripadvisor logos are used — text-based rating cards only.
- Menu and prices are taken from the café's menu cards and may vary in reality;
  the site states this clearly.

## Credits

**Prototype created by Karthik Digital Services.**
Local business website prototypes &middot; sole trader.
