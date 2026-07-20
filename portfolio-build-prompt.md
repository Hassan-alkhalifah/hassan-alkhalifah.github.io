# MASTER PROMPT — Build "Hassan Alkhalifah" 3D Portfolio Website

> Copy everything below the line into Claude Code / Cursor / v0 / any coding agent.
> Replace `USERNAME` with your real GitHub username everywhere it appears.

---

## ROLE

You are a senior creative front-end engineer specializing in WebGL-driven marketing sites. Build a complete, production-ready, bilingual (EN/AR) personal portfolio website with heavy 3D and scroll-driven parallax that still runs at 60fps on mid-range mobile. Deliver real, working, well-structured code — not a single-file demo, not placeholder lorem ipsum.

## DELIVERABLE

A complete React + Vite + TypeScript project, deployable to GitHub Pages as a **user site** at `https://hassan-alkhalifah.github.io`, including a GitHub Actions workflow that builds and deploys on every push to `main`.

---

## 1. TECH STACK (use exactly this)

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** for layout/utility styling + a small custom CSS layer for design tokens
- **three.js** via **@react-three/fiber** and **@react-three/drei**
- **@react-three/postprocessing** for bloom / chromatic aberration / vignette
- **GSAP** + **ScrollTrigger** for scroll-driven timelines and section pinning
- **Framer Motion** for DOM-level enter/exit animation and page transitions
- **Lenis** (`@studio-freight/lenis`) for smooth scrolling, synced to GSAP ScrollTrigger
- **i18next** + **react-i18next** for EN/AR translation, with full RTL support
- **lucide-react** for icons
- No backend. No contact form. No analytics scripts. No paid assets.

## 2. IDENTITY & CONTENT (use this verbatim — do not invent facts)

**Name:** Hassan Alkhalifah — Arabic: حسن الخليفة
**Title:** Full-Stack Developer & Software Engineer
**Hero headline (EN):** "Full-Stack Developer & Software Engineer — building AI-powered web and mobile products."
**Hero headline (AR):** «مطوّر ويب متكامل ومهندس برمجيات — أبني منتجات ويب وتطبيقات مدعومة بالذكاء الاصطناعي.»
**Status badge:** "Open to Work" / «متاح للعمل» — small pulsing green dot, always visible in the navbar.
**Location:** Al Khobar / Dammam, Eastern Province, Saudi Arabia
**Email:** hsn.alkhalifah@gmail.com
**LinkedIn:** https://www.linkedin.com/in/hassan-alkhalifah
**GitHub:** https://github.com/USERNAME
**Primary CTA:** "Download CV" → links to `/public/Hassan-Alkhalifah-CV.pdf` (create a placeholder PDF at that path; add a comment telling the owner to replace it)
**Secondary CTA:** "View Projects" → smooth-scrolls to the projects section

**Education:**
- BSc in Computer Science — King Faisal University — 2026

**Experience:**
- Cooperative Training (COOP), IT — JTC Logistics. Built two internal web applications: a workshop reports system and an invoice tracking system.

**Languages:**
- Arabic — Native
- English — Advanced (STEP score 70)

**Skills** (group them into these categories):
- *Backend:* Laravel, PHP, Python, REST APIs, MySQL
- *Frontend:* React, JavaScript, TypeScript, Tailwind CSS, Blade
- *AI / ML:* CNN, YOLO, model training, dataset preparation, computer vision, AI integration
- *DevOps & Tools:* Linux, Docker, Git, CI/CD, shared-hosting deployment
- *Mobile:* mobile app development, push/alarm integration

**Certifications:** Huawei, Cisco, Tuwaiq Academy (show as small badge chips)

## 3. PROJECTS (5 cards — exact content)

For each project the card must show: title, one-line pitch, role, tech chips, and links. Where there is no public repo, show a disabled chip reading **"Code on request"** instead of a broken GitHub link.

1. **ToolHive** — *Flagship, mark it "Featured"*
   - Pitch: A full B2B industrial-equipment marketplace for the Saudi oil & gas sector — an eBay-scale platform with seller dashboards, RFQs, quotes, messaging, and analytics.
   - Role: Sole developer — architecture, backend, frontend, deployment.
   - Tech: Laravel 12, MySQL, Blade, Tailwind, JavaScript
   - Live: https://toolhive.com
   - Code on request.

2. **Drowning Detection System**
   - Pitch: Real-time AI safety system that detects drowning incidents from live video and triggers a mobile alarm.
   - Role: Trained the YOLO detection model, built the UI, and implemented the mobile alarm integration.
   - Tech: Python, YOLO, OpenCV, computer vision, mobile alerts
   - Code on request.

3. **Skin Lesion Detection**
   - Pitch: A web application that classifies skin lesions from uploaded images using a custom-trained CNN.
   - Role: Sourced and prepared the dataset, designed and trained the CNN, built the web application.
   - Tech: Python, TensorFlow/Keras, CNN, web app
   - Code on request.

4. **Diabetes Early-Detection App**
   - Pitch: A screening application that estimates early-stage diabetes risk from a guided questionnaire scored by a trained model.
   - Role: Dataset preparation, model training, application build.
   - Tech: Python, machine learning, data preprocessing
   - Code on request.

5. **WalletVault**
   - Pitch: A personal finance mobile app for tracking spending, income, loans, and invoices.
   - Role: Full design and build.
   - Tech: Mobile development, local database, finance logic
   - Code on request.

Every project card needs an image slot at `/public/projects/<slug>.webp`. Generate a tasteful animated CSS/WebGL gradient placeholder that renders when the image is missing, so the site never shows a broken image.

## 4. DESIGN SYSTEM

**Vibe:** dark futuristic with restrained cyberpunk accents. Premium and recruiter-credible — not a neon arcade. Content stays readable at all times; the 3D is atmosphere, never noise.

**Color tokens (define as CSS variables):**
```
--bg-void:      #05060A   /* page background */
--bg-panel:     #0B0E16   /* cards, panels */
--bg-elevated:  #121726
--stroke:       #1E2536
--text-primary: #E9EDF7
--text-muted:   #8A94AD
--accent:       #00E5FF   /* electric cyan — primary accent */
--accent-2:     #7C5CFF   /* violet — secondary accent */
--accent-3:     #FF2E97   /* magenta — used sparingly, hover/alert only */
--success:      #22E39B   /* "Open to Work" dot */
```
Signature gradient: `linear-gradient(120deg, var(--accent), var(--accent-2) 55%, var(--accent-3))` — use on the name wordmark, section rules, and button borders.

**Typography:**
- Latin display: **Space Grotesk** (headings), Latin body: **Inter**
- Arabic: **IBM Plex Sans Arabic** (falls back to Tajawal)
- Load via `@fontsource` packages, not external CDN calls, so the site works offline and loads fast.
- Fluid type using `clamp()`. Hero name scales from `2.75rem` to `9rem`.

**Motifs:** thin 1px hairline borders, subtle grid/blueprint overlay at 4% opacity, glass panels (`backdrop-filter: blur(14px)` + 1px gradient border), soft cyan glow on interactive elements, a faint animated scanline texture at very low opacity.

## 5. THE 3D & SCROLL EXPERIENCE (the core of this build)

Implement **one persistent `<Canvas>`** fixed behind all content that morphs as the user scrolls — do **not** mount a separate canvas per section. This is what keeps it performant.

**Global setup:**
- `<Canvas dpr={[1, 2]} gl={{ antialias: false, powerPreference: 'high-performance' }}>`
- Lenis smooth scroll driving a single normalized scroll progress value `0 → 1`, shared to the scene via a Zustand store or React context.
- All scene transitions are driven by that scroll value with `damp()` lerping — never by raw jumpy scroll events.
- Pause the render loop entirely when the tab is hidden (`document.visibilityState`) and when the canvas is off-screen.

**Scene beats, tied to scroll progress:**

| Scroll | Section | 3D behaviour |
|---|---|---|
| 0.00–0.15 | **Hero** | A 15,000-point GPU particle field forming a slowly rotating neural-network sphere. Custom GLSL shader: points pulse with a noise function, connected by faint line segments. Mouse/gyro parallax tilts the whole field by max 6°. Camera at z=6. |
| 0.15–0.30 | **About** | The sphere unravels into a flowing ribbon/stream that drifts toward the side opposite the text. Camera dollies to z=4 and pans. |
| 0.30–0.45 | **Skills** | Particles reassemble into a slow-rotating wireframe icosahedron surrounded by orbiting skill-chip sprites. Bloom intensity rises slightly. |
| 0.45–0.75 | **Projects** | Camera flies *through* the particle field — a "warp corridor" effect where particles stretch along the z-axis. Each project card entering the viewport briefly shifts the accent light color and fires a subtle chromatic-aberration pulse. |
| 0.75–0.90 | **Experience / Education** | Particles settle into a vertical timeline constellation, points aligning with the DOM timeline nodes. |
| 0.90–1.00 | **Contact** | Everything collapses back into a dense glowing core that gently breathes behind the footer. |

**Parallax layers (DOM, on top of the canvas):**
- Layer A (slowest, 0.15×): oversized ghost typography — the section name in outlined 12rem text bleeding off-screen.
- Layer B (0.4×): grid/blueprint overlay.
- Layer C (0.7×): decorative glass shards / floating stat chips.
- Layer D (1×): actual content.
Drive these with GSAP ScrollTrigger `scrub: 1`, using `transform: translate3d()` only — never `top`/`margin`.

**Micro-interactions:**
- Custom cursor: a small cyan ring that scales up and inverts over interactive elements. Disabled on touch devices.
- Magnetic buttons (translate toward cursor within a ~40px radius).
- Text reveal: headings split into characters, staggered mask-reveal from below on enter.
- Project cards: 3D tilt on hover (max 8°) with a moving specular highlight.
- Scroll progress bar at the top in the signature gradient.
- Animated preloader: percentage counter over the particle field assembling, exits with a curtain wipe.

## 6. MOBILE PERFORMANCE — NON-NEGOTIABLE

The site must feel premium on a mid-range Android phone. Implement a **tiered quality system**, auto-detected on load and overridable by a small "Performance / Quality" toggle in the footer:

| Tier | Trigger | Behaviour |
|---|---|---|
| **High** | Desktop, `deviceMemory >= 8`, no reduced-motion | 15,000 particles, full postprocessing, DPR up to 2 |
| **Medium** | Tablet / high-end mobile | 5,000 particles, bloom only, DPR capped at 1.5 |
| **Low** | `deviceMemory < 4`, low `hardwareConcurrency`, or measured FPS < 40 for 2s | 1,500 particles, no postprocessing, DPR 1, simplified shader |
| **Static** | `prefers-reduced-motion: reduce` | Canvas replaced by a static gradient poster image; all parallax reduced to simple fades |

Additional mandatory optimizations:
- An **adaptive FPS monitor**: sample frame times over a rolling 2-second window and auto-drop a tier if the average dips below 40fps.
- Use `BufferGeometry` with `Points` and a custom `ShaderMaterial`. No per-particle meshes. No `React.useFrame` state updates that trigger React re-renders — mutate refs directly.
- `Suspense` + `React.lazy` for the 3D bundle so first paint doesn't wait on three.js.
- Disable postprocessing entirely on any device where `window.innerWidth < 768`.
- Throttle pointer-move handlers with `requestAnimationFrame`.
- Lazy-load all project images, serve `.webp`, `loading="lazy"`, explicit `width`/`height` to prevent layout shift.
- Target Lighthouse: Performance ≥ 85 mobile, Accessibility ≥ 95, Best Practices 100, SEO 100.

## 7. BILINGUAL EN/AR

- Language toggle in the navbar (a clean "EN | ع" pill, not a flag).
- All copy lives in `src/i18n/en.json` and `src/i18n/ar.json` — zero hard-coded strings in components.
- Switching to Arabic sets `<html lang="ar" dir="rtl">` and mirrors the entire layout: nav, timeline, card alignment, icon direction, parallax offsets.
- Arabic gets its own font stack and slightly increased line-height (1.9) for readability.
- Persist the choice in `localStorage`; default to browser language, falling back to English.
- Write natural, professional Arabic — do not machine-translate technical terms like "Full-Stack" or framework names; keep those in Latin script inside Arabic sentences.
- The language switch must animate smoothly (Framer Motion crossfade), not hard-reload.

## 8. PAGE STRUCTURE (single page, scroll-driven)

1. **Preloader** — percentage counter + assembling particles
2. **Navbar** — sticky, glass, blurs on scroll. Logo wordmark "HA", section links, "Open to Work" badge, EN/ع toggle, "Download CV" button
3. **Hero** — name, headline, status badge, two CTAs, scroll-hint chevron, social icons
4. **About** — 2–3 short paragraphs in first person, professional and confident, plus a stat strip (5+ shipped projects · 1 live production platform · 2 languages · CS graduate 2026)
5. **Skills** — categorized chip grid with the orbiting 3D element behind it
6. **Projects** — ToolHive as a full-width featured hero card, then a 2-column grid for the other four
7. **Experience & Education** — vertical timeline with animated draw-in connector line
8. **Certifications & Languages** — compact badge row
9. **Contact / Footer** — large "Let's build something" headline, email as a big copy-to-clipboard link, LinkedIn + GitHub icons, "Download CV" button, quality toggle, copyright

## 9. ACCESSIBILITY & SEO

- Full keyboard navigation with a visible focus ring in `--accent`; skip-to-content link.
- Semantic landmarks, proper heading hierarchy, `aria-label` on all icon-only buttons.
- The canvas is `aria-hidden="true"` and `role="presentation"` — it carries no information.
- Respect `prefers-reduced-motion` throughout (see the Static tier above).
- Meta title, description, canonical, Open Graph + Twitter card tags, and a generated `og-image.png` (1200×630) matching the site's visual identity.
- JSON-LD `Person` schema with name, job title, alumni org, email, and `sameAs` links.
- `robots.txt` and `sitemap.xml` in `/public`.

## 10. GITHUB PAGES DEPLOYMENT (must work first try)

- Repo name: `hassan-alkhalifah.github.io` (user site — served at the domain root).
- `vite.config.ts` → `base: '/'` (because it's a user site, **not** a project site). Add a comment explaining that a project-site repo would instead need `base: '/repo-name/'`.
- Add `/public/.nojekyll` so Jekyll doesn't strip files.
- Add `/public/404.html` that redirects to `/` for SPA safety.
- Create `.github/workflows/deploy.yml` using the official Pages actions (`actions/checkout@v4`, `actions/setup-node@v4` with Node 20 and npm cache, `actions/configure-pages@v4`, `actions/upload-pages-artifact@v3`, `actions/deploy-pages@v4`), triggered on push to `main` plus `workflow_dispatch`, with the correct `permissions: { contents: read, pages: write, id-token: write }` and `concurrency` block.

## 11. PROJECT STRUCTURE

```
src/
  components/
    layout/        Navbar, Footer, Preloader, ScrollProgress, CustomCursor
    sections/      Hero, About, Skills, Projects, Timeline, Contact
    three/         Scene, ParticleField, Icosahedron, WarpCorridor, Effects
    ui/            Button, Chip, GlassCard, SectionHeading, LangToggle, QualityToggle
  hooks/           useScrollProgress, useQualityTier, useFpsMonitor, useMagnetic, useLenis
  shaders/         particle.vert.glsl, particle.frag.glsl
  data/            projects.ts, skills.ts, experience.ts   (typed, single source of truth)
  i18n/            index.ts, en.json, ar.json
  styles/          tokens.css, globals.css
  store/           useSceneStore.ts
public/
  Hassan-Alkhalifah-CV.pdf
  projects/*.webp
  og-image.png, favicon.svg, .nojekyll, 404.html, robots.txt, sitemap.xml
.github/workflows/deploy.yml
```

## 12. CODE QUALITY REQUIREMENTS

- Strict TypeScript, no `any`. Every data file typed with exported interfaces.
- All content sourced from `src/data/*` and `src/i18n/*` — adding a project means editing one array, nothing else.
- Comment every shader uniform and every non-obvious performance decision.
- No console errors or React warnings in the build.
- Include a thorough `README.md` covering: local setup, how to swap the CV PDF, how to add a project, how to change the accent colors, how the quality tiers work, and exact step-by-step GitHub Pages setup (create repo → push → Settings → Pages → Source: GitHub Actions).

## 13. WHAT NOT TO DO

- Don't stub out the 3D with a comment saying "add particles here" — write the actual shader and geometry.
- Don't use `localStorage`-free hacks that break the language toggle on reload.
- Don't invent employers, dates, GPAs, metrics, or awards not listed above.
- Don't add a contact form, a blog, a testimonials section, or a fake visitor counter.
- Don't ship a hero that takes more than 2 seconds to become interactive on mobile.

## 14. BUILD ORDER

Work in this sequence and show me the files at each stage:
1. Scaffold + config + design tokens + fonts + i18n wiring
2. Layout shell: Navbar, Footer, Lenis, scroll store, quality-tier hook
3. The three.js Scene with the particle field and shader (get this beautiful before moving on)
4. Scroll choreography: GSAP ScrollTrigger beats wired to the scene
5. All content sections with real copy, EN + AR
6. Micro-interactions, preloader, cursor, magnetic buttons
7. Performance tiering, FPS monitor, reduced-motion fallback
8. SEO, accessibility pass, deploy workflow, README

Begin with step 1.
