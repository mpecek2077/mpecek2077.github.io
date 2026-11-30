# Maksymilian Pęcek - Portfolio

Personal developer portfolio and technical CV built with semantic HTML, modern CSS, and native ES modules with zero runtime dependencies.

**Live site:** [https://mpecek2077.github.io/](https://mpecek2077.github.io/)

## Screenshots

### Overview & Project Ledger
![Portfolio overview and project ledger](docs/screenshots/overview.png)

### Interactive Project Inspector
![Project inspector showing FLYDES live preview and thumbnails](docs/screenshots/inspector.png)

## Features

- **Bilingual UI (EN / PL)** - instant in-place switching between English and Polish with `localStorage` persistence.
- **View density configuration** - switch between `Full` dossier layout and `Compact` single-screen executive overview.
- **Split Project Inspector** - click any project row or press `1`-`4` to open architecture decisions, multi-shot uncropped galleries, animated SVG flow diagrams, and OpenTofu HCL snippets.
- **FLIP Zoom Lightbox** - clicking any screenshot smoothly expands the preview from the right-hand inspector to the center of the viewport with keyboard navigation (`<-` / `->` / `Esc`).
- **Command Palette & shortcuts** - press `Ctrl+K` / `/` to jump to sections or projects, and `C` to copy the contact email address.
- **Responsive layout & scroll-spy** - adapts from wide 3-column desktop monitors (using CSS Container Queries) down to tablet slide-overs and mobile navigation.
- **Structured metadata** - includes Open Graph tags and Schema.org `Person` JSON-LD for search engines and crawlers.

## Implementation notes

- **Zero runtime dependencies:** written in vanilla HTML, CSS, and modular JavaScript (`script.js`) so the site deploys directly to GitHub Pages without a build step.
- **Container-aware grid:** CSS Container Queries (`@container dossier`) reflow the 5-cell overview strip, 2-column experience ledger, and 2x2 technical matrix whenever the right inspector opens or closes.
- **Accessible motion:** honors `prefers-reduced-motion` across FLIP lightbox transforms, SVG animations, cursor spotlights, and scramble header transitions, alongside `:focus-visible` states and ARIA attributes.

## Running locally

Because the page uses native ES modules (`<script type="module">`), serve the directory over HTTP rather than opening `index.html` via `file://`:

```bash
npx serve .
# or
python -m http.server 8000
```

Then open `http://localhost:8000` (or the port printed by `serve`).

## Project layout

```text
.
├── assets/               # App screenshots and 3D part previews
├── docs/screenshots/     # README showcase captures
├── .gitignore
├── favicon.svg
├── index.html            # Semantic markup + JSON-LD Person schema
├── LICENSE
├── README.md
├── script.js             # i18n, Project Inspector, FLIP lightbox, Command Palette
└── styles.css            # Carbon/copper theme, container queries, responsive rules
```

## License

[MIT](LICENSE)
