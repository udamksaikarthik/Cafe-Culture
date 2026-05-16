# CLAUDE.md — Cafe Culture Website Prototype

Guidance for Claude (and any developer) working on this project.

## 1. Project name
**Cafe Culture Website Prototype**

## 2. Purpose
A demo/prototype website created by **Karthik Digital Services** to showcase to
**Cafe Culture**, an independent café at 49 High Street, Taunton, TA1 3PR.

It is designed to be shown to the business owner/manager on a laptop or phone
as a proposed website concept, alongside a business card/leaflet. It is **not**
the official live Cafe Culture website.

## 3. Tech stack
- **HTML** — semantic structure and content (`index.html`)
- **CSS** — all styling, design system and responsive layout (`css/styles.css`)
- **Vanilla JavaScript** — all interactivity (`js/script.js`)

No frameworks, build tools, or package managers. No React, Vite, Tailwind or
Bootstrap. Google Fonts are loaded as a progressive enhancement only — the site
degrades gracefully to system/serif fonts if offline.

The site runs by simply opening `index.html` in any modern browser.

## 4. Project structure
```
Cafe Culture/
├── assets/
│   └── images/            All photos + the 4 menu-card scans (clean filenames)
├── css/
│   └── styles.css         Full design system (numbered section comments)
├── js/
│   └── script.js          All interactivity (numbered section comments)
├── index.html             Page structure & content (HTML-commented sections)
├── CLAUDE.md              This file
└── README.md             General project documentation
```
Each of the three core files uses clear numbered section comments so any
section can be located quickly.

## 5. Design direction
Cosy, independent café style — warm and welcoming, not flashy. Subtle hover
effects only. Colour palette (defined as CSS variables in `:root`):

| Token          | Use                          | Value     |
|----------------|------------------------------|-----------|
| `--cream`      | Page background              | `#faf4e7` |
| `--cream-deep` | Alternating sections         | `#f3ead6` |
| `--beige-card` | Soft cards                   | `#f6efe0` |
| `--white`      | White cards                  | `#ffffff` |
| `--sage`       | Primary accent (buttons/nav) | `#6e7f4e` |
| `--brown`      | Body text                    | `#5b4a36` |
| `--charcoal`   | Headings                     | `#2e2a24` |
| `--terracotta` | Ratings/stars + call button  | `#c0703f` |

Headings use a serif display font (Playfair Display / Georgia fallback); body
uses Inter / system sans-serif. Change colours globally by editing the
variables in `:root` at the top of `css/styles.css`.

## 6. Main sections (in `index.html`)
1. **Header / navbar** — sticky, mobile hamburger, "Call Now" button
2. **Hero** — headline, supporting text, CTAs, rating/info badges
3. **About / Why Visit** — feature cards
4. **Popular highlights** — image cards
5. **Full menu** — category filter chips + accordion + price tables + notes
6. **Current Menu Card Preview** — clickable menu-card images + Print Menu
7. **Gallery** — clickable photo grid
8. **Reviews** — rating summary + Google/Tripadvisor highlight cards
9. **Opening hours** — table with JS "today" highlight + open/closed banner
10. **Visit Us / Location** — address, map placeholder, banner image w/ overlay
11. **Contact / final CTA** — call + directions
12. **Footer** — details, hours summary, prototype + Karthik Digital Services credit

## 7. How to run locally
Just open `index.html` in a browser (double-click it). No server required.

Optional local server (nicer for testing):
```bash
# Python 3
python -m http.server 8000
# then visit http://localhost:8000
```

## 8. Adding or replacing images
- All images live in `assets/images/` with descriptive kebab-case filenames.
- To **replace** an image, drop a new file in with the same filename — no code
  changes needed.
- To **add** a new image, place it in `assets/images/` and reference it in
  `index.html` as `assets/images/your-file.jpg` with proper `alt` text.
- Keep images reasonably sized for fast loading. The CSS uses
  `object-fit: cover` and `aspect-ratio`, so images are never stretched or
  distorted regardless of their dimensions.
- The hero background image is set in CSS (`.hero` →
  `assets/images/all-day-breakfast.jpg`); change it there if needed.

## 9. Prototype notice
This is a **prototype/demo only**. It is not the official live Cafe Culture
website. There is no real online ordering, booking or delivery — none are
implemented and none are implied. Review text is summarised from public
ratings for demonstration and is not presented as individually verified
testimonials. No Google/Tripadvisor logos are used (text-based rating cards
only).

## 10. Future improvement ideas
- Online ordering / click-and-collect
- Downloadable menu PDF
- Embedded live Google Maps (replace the styled map placeholder)
- Working contact form (with a backend or form service)
- Loyalty card / rewards
- CMS or simple admin editing so staff can update menu and specials
- Real photography shoot and optimised/WebP images
- Social media links and Google reviews integration
