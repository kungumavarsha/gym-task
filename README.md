# FITBEGIN — Fitness Club Landing Page

## Project Overview

A responsive landing page for **FITBEGIN**, recreating a multi-section fitness club showcase with interactive user flows and performance optimizations.

Key sections and interactive elements include:
- **Sticky Navigation (`src/components/nav.jsx`)**: Scroll-spy active section underline, smooth section scrolling, `BOOK A CALL` modal trigger, and a mobile hamburger menu drawer.
- **Hero (`src/components/hero.jsx`)**: Pastel gradient backdrop, outlined `FITNESS CLUB` watermark, outlined display headline, animated `500+` / `50+` counters, purple shield athlete showcase, and floating `100% WORKOUTS` badge.
- **Top Facilities (`src/components/Features.jsx`)**: 6-card amenity grid with custom inline SVG icons (`src/components/Icons.jsx`) and corner watermark silhouettes.
- **About Company (`src/components/About.jsx`)**: Company mission card with `Growth` & `Results` highlights and overlapping studio workout photography.
- **Services (`src/components/Service.jsx`)**: 4 pastel service cards (`Personal Training`, `Assessment`, `Group Fitness Classes`, `Nutrition Coaching`) opening detailed program modals.
- **Club Showcase (`src/components/ClubShowcase.jsx`)**: Midnight-navy showcase featuring a 2×2 gym photo collage and floating `Modern Equipment` and `24/7 Team Support` badges.
- **Our Trainers (`src/components/Trainers.jsx`)**: 2×2 arched trainer portrait grid (`Blake Carter`, `Emma Lee`, `Ethan Cole`, `Austin Ray`) with interactive profile modals.
- **Testimonials (`src/components/Testimonials.jsx`)**: 3 gradient member review cards with avatars and 5-star ratings.
- **Blog Bento (`src/components/Blog.jsx`)**: Featured notched article card, running tips card, cardio showcase, and interactive category filter pills with article reader modals.
- **Footer & Signal Alerts (`src/components/Footer.jsx`)**: Dark-to-violet gradient footer with club status badge, navigation links, and validated email subscription form.

---

## Technology Used

- **UI Library**: React (`^19.3.1`)
- **Build Tool & Dev Server**: Vite (`^8.4.3`) with `@vitejs/plugin-react` (`^6.3.1`)
- **Styling**: Custom CSS3 (`src/index.css`, `src/App.css`) using CSS custom properties, Flexbox, CSS Grid, and `content-visibility: auto`
- **Fonts**: Google Fonts (`Plus Jakarta Sans` & `Inter`)
- **Icons**: Custom inline SVG components (`src/components/Icons.jsx`)
- **Linting**: ESLint (`^10.17.0`) with React Hooks & React Refresh plugins

---

## Installation Instructions

1. Ensure **Node.js** (v20+ recommended; tested on Node `v22.13.1`) and **npm** (`10.x`) are installed.
2. Navigate to the project directory and install dependencies:

```bash
cd advertisement
npm install
```

---

## Development Command

Start the local Vite development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

Run ESLint checks across the codebase:

```bash
npm run lint
```

---

## Build Command

Generate the optimized production bundle in `dist/`:

```bash
npm run build
```

Preview the production build locally before deploying:

```bash
npm run preview
```

---

## Deployment Instructions

This application is deployed on **Vercel** using the production static output generated in `dist/`.

### Deploy via Vercel Dashboard (Git Integration)
1. Push the repository to GitHub, GitLab, or Bitbucket and import it in the **Vercel Dashboard**.
2. Configure the project build settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `advertisement`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Click **Deploy** — Vercel automatically builds and serves the static bundle with global CDN caching and compression enabled.

### Deploy via Vercel CLI
1. Install the Vercel CLI globally (if not already installed):
   ```bash
   npm install -g vercel
   ```
2. From the `advertisement/` directory, run:
   ```bash
   vercel --prod
   ```

---

## Dependencies

### Production Dependencies (`package.json`)
- `react`: `^19.3.1`
- `react-dom`: `^19.3.1`

### Development Dependencies (`package.json`)
- `vite`: `^8.4.3`
- `@vitejs/plugin-react`: `^6.3.1`
- `eslint`: `^10.17.0`
- `@eslint/js`: `^10.0.1`
- `eslint-plugin-react-hooks`: `^7.1.1`
- `eslint-plugin-react-refresh`: `^0.5.8`
- `@types/react`: `^19.3.3`
- `@types/react-dom`: `^19.3.0`
- `@vitejs/devtools`, `@vitejs/devtools-rolldown`, `@vitejs/devtools-vite`: `^0.9.2`
- `globals`: `^17.15.0`

---

## Assumptions

- **Static / Client-Side Data**: All trainer profiles, services, facilities, testimonials, and blog articles are driven by static local data in `src/components/utils/constants.js` without a backend API or CMS.
- **Local Assets**: All photography is bundled locally inside `public/images/` (including `540w` `*-sm.jpg` responsive variants) so the app renders offline without relying on third-party image CDNs.
- **External Font Availability**: Typography assumes internet access to load `Plus Jakarta Sans` and `Inter` from Google Fonts, falling back gracefully to system sans-serif fonts (`-apple-system`, `BlinkMacSystemFont`, `sans-serif`) when offline.
- **Modern Browser Support**: Targets modern evergreen browsers supporting CSS Grid, `IntersectionObserver`, `backdrop-filter`, and `content-visibility: auto`.

---

## Known Limitations

- **Client-Only Forms**: Both the **Book a Consultation** modal (`src/components/Contact.jsx`) and the footer **Signal Alerts** newsletter form (`src/components/Footer.jsx`) validate input and display confirmation UI state in the browser only; they do not persist submissions to a backend database or email service.
- **Simulated Blog Filtering**: Clicking a topic pill in the Blog category card highlights the active filter and displays a filter status note rather than querying or paginating a live blog API.
- **Static Social & Legal Links**: Footer social icons (`Instagram`, `LinkedIn`, `YouTube`) and legal links (`Privacy Policy`, `Terms & Conditions`) prevent default navigation and do not route to external pages.
- **JPEG Image Format**: Local assets in `public/images/` use optimized JPEG and `540w` responsive JPEG variants rather than WebP/AVIF formats.
