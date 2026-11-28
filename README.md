# Sri Vigneswara Material Supply

Static bilingual (English & Telugu) website for **Sri Vigneswara Material Supply**, located in **Kavali, SPSR Nellore District, Andhra Pradesh**.

## Project Structure
```text
├── index.html              # Semantic HTML, inline SVG textures, and JSON-LD schema
├── css/
│   └── styles.css          # Design tokens, layout, responsive rules, and reduced-motion styles
├── js/
│   ├── translations.js     # English & Telugu copy dictionary
│   └── app.js              # Language toggle, live docket date, form validation & WhatsApp builder
└── README.md
```

## Business Details
- **Owner / Proprietor**: Erla Ravi
- **Location**: Kavali, SPSR Nellore District, Andhra Pradesh
- **Phone (Primary)**: `99631 92134`
- **Phone (Alternative)**: `94402 10294`
- **WhatsApp**: [wa.me/919963192134](https://wa.me/919963192134)

## Materials Supplied
- **Penna River Sand** — Screened and ready to load
- **Red Bricks & Cement Blocks**
- **Gravel & Pebble Stones** — Sizes `6mm` / `12mm` / `20mm`

## Features
- **Zero Build Step**: Pure HTML, CSS, and vanilla JS with procedural SVG material textures (works offline and on any static host).
- **Bilingual Toggle**: Instant English / Telugu switching persisted via `localStorage` (also supports `?lang=te` and `?lang=en`).
- **Weighbridge Dispatch Docket**: Interactive hero docket with `LOADED IN KAVALI` stamp and live date.
- **WhatsApp Order Builder**: Validates customer details and generates a prefilled WhatsApp message with a copyable fallback panel.
- **Delivery Map**: Embedded Google Map of Kavali with direct directions link.
- **Accessible & Responsive**: WCAG AA contrast, visible keyboard focus rings, `prefers-reduced-motion` support, and sticky mobile Call/WhatsApp bar.

## How to Run / Deploy
- **Local**: Double-click `index.html` to open directly in any browser, or run `python -m http.server 8080`.
- **Deploy**: Upload all files (`index.html`, `css/`, `js/`) to any static host (GitHub Pages, Netlify, Vercel, etc.).
