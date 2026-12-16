# FITBEGIN — Fitness Club Landing Page

A responsive React + Vite landing page for **FITBEGIN**, featuring a full multi-section editorial fitness layout, interactive modals, scroll-spy navigation, and performance optimizations.

## Features & Sections

- **Sticky Navigation (`src/components/nav.jsx`)**: Section scroll-spy active indicator, smooth scrolling, `BOOK A CALL` modal trigger, and a responsive mobile navigation drawer.
- **Hero (`src/components/hero.jsx`)**: Pastel gradient backdrop, outlined `FITNESS CLUB` watermark, outlined display headline, animated `500+` / `50+` counters, purple shield athlete showcase, and floating `100% WORKOUTS` badge.
- **Top Facilities (`src/components/Features.jsx`)**: 6-card responsive amenity grid with custom inline SVG icons (`src/components/Icons.jsx`) and corner watermark silhouettes.
- **About Company (`src/components/About.jsx`)**: Company mission card with `Growth` & `Results` highlights and overlapping studio workout photography.
- **Services (`src/components/Service.jsx`)**: 4 pastel service cards (`Personal Training`, `Assessment`, `Group Fitness Classes`, `Nutrition Coaching`) that open detailed program modals.
- **Club Showcase (`src/components/ClubShowcase.jsx`)**: Midnight-navy equipment showcase with a 2×2 gym photo collage and floating `Modern Equipment` & `24/7 Team Support` badges.
- **Our Trainers (`src/components/Trainers.jsx`)**: 2×2 arched trainer portrait grid (`Blake Carter`, `Emma Lee`, `Ethan Cole`, `Austin Ray`) with interactive profile modals.
- **Testimonials (`src/components/Testimonials.jsx`)**: 3 gradient member review cards with avatars and 5-star ratings.
- **Blog Bento (`src/components/Blog.jsx`)**: Featured notched article card, running tips card, cardio showcase, and interactive category filter pills with article reader modals.
- **Footer & Signal Alerts (`src/components/Footer.jsx`)**: Dark-to-violet gradient footer with club status badge, navigation links, and validated email subscription form.

## Performance Optimizations

- **Native Lazy Loading & Priority Hints**: Below-the-fold images use `loading="lazy"` and `decoding="async"`, while the above-the-fold hero athlete image loads eagerly with `fetchPriority="high"`.
- **Responsive `srcSet`, `sizes`, & Explicit Dimensions**: Multi-resolution `540w` (`*-sm.jpg`) variants with `srcSet` and `sizes` serve lighter images to mobile/card slots, and all `<img>` tags declare explicit `width` and `height` attributes to prevent layout shifts (CLS).
- **Zero-Reflow Scroll Tracking (`src/components/hooks/useScroll.js`)**: Active-section tracking and scroll-reveal animations run via `IntersectionObserver`, paired with a `requestAnimationFrame`-throttled passive scroll listener for navbar elevation.
- **Route/Modal Code Splitting (`src/components/pages/home.jsx`)**: `ContactModal` (`src/components/Contact.jsx`) is lazy-loaded via `React.lazy()` and `<Suspense>` so modal UI code is split into its own chunk and fetched on demand.
- **Deferred Off-Screen Rendering (`src/App.css`)**: Lower sections (`.trainers`, `.testimonials`, `.blog`, `.footer`) use `content-visibility: auto` and `contain-intrinsic-size` to defer off-screen layout and paint work.
- **Inline SVG Icons (`src/components/Icons.jsx`)**: Custom inline SVGs avoid external icon library overhead.

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start Vite development server with HMR
- `npm run build` — Build production bundle to `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint across the project
