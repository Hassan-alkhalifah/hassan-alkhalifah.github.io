# Hassan Alkhalifah — 3D Portfolio

A bilingual (EN/AR), WebGL-driven personal portfolio built with React + Vite +
TypeScript. A single persistent three.js particle field morphs through six scroll
beats behind the content, with GSAP-driven parallax, a tiered quality system for
mid-range mobile, and full right-to-left support.

**Live (once deployed):** https://hassan-alkhalifah.github.io

Lighthouse (production build, mobile): **Accessibility 100 · Best Practices 100 · SEO 100**.

---

## Highlights

- **One persistent `<Canvas>`** behind everything — a 15k-point GPU particle field
  with a custom GLSL shader that morphs sphere → ribbon → icosahedron → warp tube
  → timeline constellation → glowing core as you scroll. No per-section canvases.
- **Tiered quality system** (High / Medium / Low / Static) auto-detected on load,
  plus an adaptive FPS monitor that drops a tier if the frame rate stays under
  40fps for 2 seconds. Overridable from the footer.
- **Bilingual EN/AR** with true RTL mirroring, a self-hosted Arabic font stack,
  and a smooth language crossfade. Zero hard-coded copy in components.
- **Reduced-motion aware** — swaps the WebGL scene for a static gradient poster
  and strips animation when the OS asks for it.
- **Deploys to GitHub Pages** on every push to `main` via GitHub Actions.

---

## Tech stack

| Area | Choice |
|---|---|
| Build / framework | Vite 5, React 18, TypeScript (strict) |
| Styling | Tailwind CSS 3 + a CSS design-token layer |
| 3D | three.js, @react-three/fiber (v8), @react-three/drei, @react-three/postprocessing |
| Scroll / motion | GSAP + ScrollTrigger, Lenis (smooth scroll), Framer Motion |
| i18n | i18next + react-i18next + browser language detector |
| State | Zustand |
| Icons | lucide-react (+ inline brand SVGs for GitHub/LinkedIn) |
| Fonts | @fontsource (Space Grotesk, Inter, IBM Plex Sans Arabic, Tajawal) |

> **Version note:** React 18 pins the React-Three ecosystem to
> `@react-three/fiber@8` (v9 needs React 19), so `three` is pinned to `0.176.0`
> to stay inside `@react-three/postprocessing`'s supported range. The brief asked
> for `@studio-freight/lenis`; that package is **deprecated and renamed to
> `lenis`**, which is what's installed here (same library, current releases).

---

## Quick start

Requires **Node 20+** (built and tested on Node 20/24) and npm.

```bash
npm install       # install dependencies
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # type-check + production build to dist/
npm run preview   # serve the production build locally (http://localhost:4173)
npm run typecheck # type-check only (tsc --noEmit)
```

---

## Project structure

```
src/
  components/
    layout/    Navbar, Footer, Preloader, ScrollProgress, CustomCursor, Section
    sections/  Hero, About, Skills, Projects (+ ProjectCard), Timeline, Credentials, Contact
    three/     Scene, ParticleField, Icosahedron, WarpCorridor, Effects, StaticBackdrop,
               geometry.ts (morph targets), choreography.ts (scroll→scene mapping), textures.ts
    ui/        Button, Chip, GlassCard, SectionHeading, Reveal, FadeIn, LangToggle,
               QualityToggle, BrandIcons
  hooks/       useLenis, useScrollProgress, useQualityTier, useFpsMonitor, useMagnetic,
               useParallax, useActiveSection, useReducedMotion
  shaders/     particle.vert.glsl, particle.frag.glsl
  data/        site.ts, projects.ts, skills.ts, experience.ts, nav.ts, types.ts
  i18n/        index.ts, en.json, ar.json
  store/       useSceneStore.ts
  styles/      tokens.css (design tokens), globals.css
public/        Hassan-Alkhalifah-CV.pdf, og-image.png, favicon.svg, robots.txt,
               sitemap.xml, 404.html, .nojekyll
.github/workflows/deploy.yml
```

---

## Customizing content

All content lives in `src/data/*` (structured records, with inline `{ en, ar }`
copy) and `src/i18n/*.json` (UI chrome copy). Nothing is hard-coded in components.

### Swap the CV

Replace `public/Hassan-Alkhalifah-CV.pdf` with your real CV, keeping the same
filename. Every "Download CV" button reads `SITE.cvPath` in `src/data/site.ts`.

### Add or edit a project

Append one object to the `PROJECTS` array in **`src/data/projects.ts`** — the
featured card and the grid both read from it. `featured: true` renders it as the
full-width hero card. If there's no public repo, omit `repo` and a disabled
"Code on request" chip appears automatically.

To show real imagery instead of the animated gradient placeholder, drop files
into `public/projects/` and set the project's `images` array (paths built with
`` `${import.meta.env.BASE_URL}projects/<file>` ``). One entry renders a static
image; two or more render an auto-advancing slider with dots. Set `imageFit` to
`'cover'` for screenshots/photos (fill + crop) or `'contain'` for logos/app
icons (fit, centered on a backdrop). Leave `images` unset and the gradient
placeholder renders — so there are never broken images or 404s.

### Edit skills, experience, certifications, languages

- Skills: `src/data/skills.ts` (`SKILL_CATEGORIES`). Icons map to lucide names in
  `src/components/sections/Skills.tsx`.
- Timeline + certifications + languages: `src/data/experience.ts`.

### Edit copy / translations

UI strings live in `src/i18n/en.json` and `src/i18n/ar.json` (same keys in both).
Keep technical terms (React, Laravel, Full-Stack) in Latin script inside Arabic.

### Change the accent colors / design tokens

Edit the CSS variables in **`src/styles/tokens.css`** — that's the single source of
truth. Tailwind's theme references those variables, so `--accent`, `--accent-2`,
`--accent-3`, backgrounds, and the signature gradient all update everywhere,
including the 3D particle colors (read from the same variables at runtime).

### Change the GitHub username

The GitHub URL and Pages domain assume the username `hassan-alkhalifah` (derived
from the user-site domain). To change it, update `SITE.github` in
`src/data/site.ts` and the JSON-LD `sameAs` links in `index.html`.

---

## Quality tiers & performance

A single quality tier drives particle count, DPR, and postprocessing. It is
auto-detected on load and can be overridden from the footer "Quality" control.

| Tier | Trigger (auto) | Behaviour |
|---|---|---|
| **High** | Desktop, fine pointer, ≥ 8 GB memory | 15,000 particles, full postprocessing, DPR up to 2 |
| **Medium** | Tablets / high-end phones | 5,000 particles, bloom only, DPR ≤ 1.5 |
| **Low** | < 4 GB memory or ≤ 2 cores, or sustained < 40fps | 1,500 particles, no postprocessing, DPR 1 |
| **Static** | `prefers-reduced-motion: reduce` | No WebGL — a static gradient poster; parallax reduced to fades |

Other optimizations: the three.js bundle is `React.lazy`-loaded and code-split so
first paint never waits on WebGL; the render loop pauses when the tab is hidden or
the canvas is off-screen; postprocessing is disabled below 768px; scroll and
pointer values are read transiently in the render loop (never through React
state, so scrolling triggers no re-renders); fonts are self-hosted and subset.

---

## Bilingual / RTL notes

- Language toggle (`EN | ع`) switches `i18next`, sets `<html lang dir>`, and the
  choice is persisted in `localStorage` (defaults to the browser language).
- Heading reveals split on **words, not characters**, so Arabic letters stay
  connected (character-splitting would break Arabic shaping).
- Arabic uses IBM Plex Sans Arabic (→ Tajawal fallback) with increased
  line-height; layout, timeline, cards, and parallax all mirror in RTL.

---

## Deploy to GitHub Pages (user site)

This is configured as a **user site** served at the domain root, so
`vite.config.ts` uses `base: '/'`. (A project site — a repo whose name is *not*
`<username>.github.io` — would instead need `base: '/<repo-name>/'`; see the
comment in `vite.config.ts`.)

1. Create a GitHub repo named **`hassan-alkhalifah.github.io`** (must match your
   username exactly for a user site).
2. Push this project to it:
   ```bash
   git init
   git add -A
   git commit -m "feat: portfolio"
   git branch -M main
   git remote add origin https://github.com/hassan-alkhalifah/hassan-alkhalifah.github.io.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub
   Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) builds and deploys on
   every push to `main` (and via manual "Run workflow"). The first push kicks off
   the first deploy; the live URL appears under the Actions run and in
   Settings → Pages.

No secrets or extra configuration are required — deployment uses the official
GitHub Pages actions with OIDC.

---

## Accessibility

Keyboard-navigable with a visible `--accent` focus ring and a skip-to-content
link; semantic landmarks and heading hierarchy; `aria-label`s on all icon-only
controls; the canvas is `aria-hidden`/`role="presentation"`; `prefers-reduced-motion`
is respected end to end. Lighthouse Accessibility scores 100.

---

## License / attribution

Personal portfolio content © Hassan Alkhalifah. The source structure is yours to
reuse — add a license file if you intend to open-source it.
