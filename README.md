# Alex Morgan — Portfolio Website

A fully accessible, semantic HTML5 personal portfolio built to score 100 on Lighthouse Accessibility and SEO audits.

## Features

- **Semantic HTML5** — `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`, `<address>`, `<time>`, `<figure>` used correctly throughout
- **WCAG 2.2 AA compliant** — Focus management, colour contrast ≥ 4.5:1, skip link, ARIA labels and roles
- **SEO optimised** — Meta descriptions, Open Graph, Twitter Card, canonical URLs, JSON-LD structured data on every page
- **Accessible contact form** — Inline validation, error summary with anchor links, `aria-live` announcements, honeypot spam protection
- **Keyboard navigable** — Every interactive element reachable and operable via keyboard; visible focus rings
- **Screen-reader friendly** — Meaningful `alt` text, `aria-label`, `aria-current`, `aria-expanded`, `aria-pressed`, `aria-live`, `aria-describedby` wired correctly
- **Responsive** — Mobile-first, fluid type scale, accessible hamburger menu
- **Reduced motion** — All animations respect `prefers-reduced-motion`
- **Zero dependencies** — Pure HTML, CSS, and vanilla JavaScript

## Pages

| File | Description |
|---|---|
| `index.html` | Home — hero, selected work, about teaser, latest writing |
| `pages/about.html` | Bio, skills, work history timeline |
| `pages/projects.html` | Filterable project grid |
| `pages/blog.html` | Article listing with featured post |
| `pages/contact.html` | Fully accessible contact form |

## Project Structure

```
portfolio/
├── index.html
├── pages/
│   ├── about.html
│   ├── blog.html
│   ├── contact.html
│   └── projects.html
├── css/
│   ├── global.css       ← Design tokens, reset, shared components
│   ├── home.css
│   ├── about.css
│   ├── blog.css
│   ├── contact.css
│   └── projects.css
├── js/
│   ├── nav.js           ← Accessible mobile menu
│   ├── filter.js        ← Accessible project filtering
│   └── form.js          ← Accessible form validation
└── assets/
    └── icons/
        └── favicon.svg
```

## Getting Started

### Option 1 — Open directly
Open `index.html` in any modern browser. No build step required.

### Option 2 — Local dev server (recommended)
```bash
# Using Node.js
npx serve .

# Using Python 3
python3 -m http.server 8080

# Using VS Code
# Install the "Live Server" extension, then right-click index.html → Open with Live Server
```

### Deploy to GitHub Pages
```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

Then go to **Settings → Pages → Source → Deploy from branch → main / root**.

Your site will be live at `https://YOUR_USERNAME.github.io/portfolio/`.

## Customising

1. **Personal details** — Replace "Alex Morgan" with your name in all HTML files. Update `meta author`, `og:url`, `canonical`, and JSON-LD.
2. **Projects** — Edit the `<li>` blocks in `pages/projects.html`.
3. **Colours** — Edit the `:root` tokens in `css/global.css`.
4. **Fonts** — Swap the Google Fonts import in each `<head>` and update `--font-display` / `--font-body` in the tokens.
5. **Form backend** — In `js/form.js`, replace the `setTimeout` mock with a real `fetch()` call to your API or a service like Formspree.

## Accessibility Checklist

- [x] Skip to main content link
- [x] Landmark roles (`banner`, `main`, `contentinfo`, `navigation`)
- [x] `<main>` with `id="main-content"` and `tabindex="-1"` for focus routing
- [x] `aria-current="page"` on active nav link
- [x] All images have descriptive `alt` text or `aria-hidden="true"` if decorative
- [x] Colour contrast ≥ 4.5:1 for all text
- [x] Focus visible on all interactive elements
- [x] Form fields linked to labels via `for`/`id`
- [x] Required fields use `aria-required="true"`
- [x] Inline errors use `aria-describedby` and `role="alert"`
- [x] Error summary with anchor links to invalid fields
- [x] Success/error states announced via `aria-live`
- [x] Mobile menu uses `aria-expanded`, `aria-controls`
- [x] Filter buttons use `aria-pressed`
- [x] External links include `aria-label` noting "opens in new tab"
- [x] `prefers-reduced-motion` respected
- [x] Semantic heading hierarchy (one `<h1>` per page)

## License

MIT — free to use and adapt.
