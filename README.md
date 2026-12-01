# Colon — Modern Real Estate & Architectural Living

A multi-page architectural real estate and development showcase web application built with **React**, **TypeScript**, and **Vite**. Colon highlights luxury residential enclaves, commercial developments, multidisciplinary services, editorial insights, and global leadership across the United States, West Africa (Lagos & Accra), the United Kingdom, and Canada.

---

## Features

- **Full-Bleed Architectural Heroes & Liquid Glass UI** — Frosted glass spotlight widgets, adaptive scroll-aware navigation, and a pure-white architectural ledger card system styled with **Vend Sans**.
- **Interactive Portfolio & Property Reels** — Curated property showcase with multi-angle switching (`Front Elevation`, `Pool Terrace`, `Sky Terrace`, etc.), category/budget/location filtering, and rich project detail pages.
- **Capabilities & Services Explorer** — Tabbed capabilities across *Residential*, *Property Management*, *Commercial*, and *Development*, plus dedicated service breakdown layouts.
- **Global Leadership & Team Carousel** — 9-member leadership roster across 3 slides with dedicated bios and stock portrait photography.
- **Journal & Insights** — Featured editorial slider, category filtering (*Home Design*, *Sustainability*, *Renovation*), and full article detail views.
- **Motion & Scroll System** — Scroll progress bar, reveal animations, animated stat counters, and toast notifications.
- **Responsive Multi-Page Routing** — Client-side navigation with smooth hash-anchor scrolling and a custom 404 page.

---

## Pages & Routes

| Route | Description |
| --- | --- |
| `/` | Home — Hero spotlight, featured properties, capabilities tabs, Why Colon glass showcase, testimonials, FAQs, and journal preview |
| `/about` | About — Heritage story, core values, achievements with count-up stats, 3-slide leadership team carousel, and testimonials |
| `/services` | Services — Detailed multidisciplinary service offerings across residential, commercial, and turnkey delivery |
| `/projects` | Projects — Searchable and filterable portfolio directory with interactive location quick-links |
| `/project-details` | Project Details — Architectural plans, design galleries, amenities, specs sidebar, and share controls |
| `/blog` (`/news`) | Journal — Featured editorial carousel and filterable article grid |
| `/blog-details` | Article Details — Long-form editorial view with author attribution and related reading |
| `/contact` | Contact — Regional studio details, project inquiry form, and direct contact options |
| `/privacy-policy` | Privacy Policy — Legal and privacy terms |
| `*` / `/404` | Custom 404 Not Found page |

---

## Tech Stack

- **Framework:** [React 18](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Bundler / Dev Server:** [Vite 6](https://vite.dev/)
- **Routing:** [React Router DOM v6](https://reactrouter.com/)
- **Styling:** Custom CSS design system with CSS custom properties (`tokens.css`, `global.css`, `shared.css`, `pages.css`, `motion.css`, `cardVariants.css`)
- **Typography:** [Vend Sans](https://fonts.google.com/specimen/Vend+Sans) via Google Fonts

---

## Project Structure

```text
├── index.html                  # App entry HTML & Google Fonts
├── vite.config.ts              # Vite configuration (port 5173)
├── tsconfig.json               # TypeScript compiler options
├── public/
│   ├── colon-logo.svg          # Brand mark
│   └── assets/
│       ├── figma/              # Vector icons & architectural assets
│       ├── light/              # Light-theme UI SVG icons
│       ├── personas/           # Team, author, and client portraits
│       └── photos/             # Curated architectural & hero photography
└── src/
    ├── main.tsx                # Application bootstrap & stylesheet order
    ├── App.tsx                 # Routes, scroll manager, and toast state
    ├── data/
    │   └── siteData.ts         # Centralized assets, properties, team, blog & FAQ data
    ├── components/
    │   ├── Navbar.tsx
    │   ├── Footer.tsx
    │   ├── CtaBanner.tsx
    │   ├── CardsAndSections.tsx
    │   ├── PropertyCinemaReel.tsx
    │   ├── ProjectInquiryForm.tsx
    │   ├── MotionPrimitives.tsx
    │   ├── BgElements.tsx
    │   ├── ColonLogo.tsx
    │   └── shared.css
    ├── pages/
    │   ├── HomePage.tsx
    │   ├── AboutPage.tsx
    │   ├── ServicesPage.tsx
    │   ├── ProjectsPage.tsx
    │   ├── ProjectDetailsPage.tsx
    │   ├── BlogPage.tsx
    │   ├── BlogDetailsPage.tsx
    │   ├── ContactPage.tsx
    │   ├── LegalAndNotFoundPages.tsx
    │   └── pages.css
    └── styles/
        ├── tokens.css          # Type scale, color tokens, radii & layout rhythm
        ├── global.css          # Base resets, buttons, glass utilities
        ├── motion.css          # Scroll reveals & hover physics
        └── cardVariants.css    # Architectural ledger card styling
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- `npm`

### Installation

```bash
git clone https://github.com/thefolawiyo/colon.git
cd colon
npm install
```

### Development

Start the local Vite dev server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build & Preview

Type-check and build for production:

```bash
npm run build
```

Preview the production bundle locally:

```bash
npm run preview
```

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server on port `5173` |
| `npm run build` | Runs `tsc -b` followed by `vite build` into `dist/` |
| `npm run preview` | Serves the production build locally for verification |
