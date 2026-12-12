# 3D Developer Portfolio — System Architecture

This document explains the folder structure, data flow, 3D rendering pipeline, routing, and deployment architecture of **Chandrabhan's 3D Developer Portfolio**.

---

## 1. High-Level Architecture Diagram

```mermaid
flowchart TD
    User["User Browser"] --> Router["React Router (App.tsx)"]
    Router -->|"/"| Home["HomePage.tsx"]
    Router -->|"*"| NotFound["NotFoundPage.tsx"]

    AppShell["Global Chrome (Preloader, CustomCursor, ScrollProgress, Navbar, Footer)"] --> Router
    Ambient["AmbientBackground3D.tsx (ParticleField)"] --> AppShell

    Home --> Hero["HeroSection.tsx"]
    Home --> About["AboutSection.tsx"]
    Home --> Skills["SkillsSection.tsx"]
    Home --> Projects["ProjectsSection.tsx"]
    Home --> Timeline["TimelineSection.tsx"]
    Home --> Certs["CertificatesSection.tsx"]
    Home --> Contact["ContactSection.tsx"]

    Hero --> Hero3D["HeroWorkspace3D.tsx (Three.js / R3F)"]
    Hero3D -->|"WebGL unsupported / Error"| Fallback["Hero3DFallback (2D UI)"]

    Config["src/config/portfolio.ts"] --> Hero
    Config --> About
    Config --> Skills
    Config --> Projects
    Config --> Timeline
    Config --> Certs
    Config --> Contact

    Contact -->|"POST /api/contact"| API["api/contact.ts (Vercel Serverless)"]
    API -->|"RESEND_API_KEY (Server-only)"| Resend["Resend Email API"]
```

---

## 2. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **UI & Framework** | React 18, TypeScript (`strict: true`), Vite |
| **Styling** | Tailwind CSS, custom glassmorphism & obsidian/orange theme in `src/index.css` |
| **3D Graphics** | Three.js, `@react-three/fiber`, `@react-three/drei` |
| **Animations** | Framer Motion (page/card transitions & modals), GSAP + `ScrollTrigger` (timeline) |
| **Routing & Forms** | `react-router-dom`, `react-hook-form` |
| **Icons** | `lucide-react` |
| **Backend / Hosting** | Vercel Static Build (`dist/`) + Vercel Serverless Function (`api/contact.ts`) |

---

## 3. Directory Structure

```text
3D Portfolio/
├── api/
│   └── contact.ts                  # Serverless POST handler for contact form emails
├── public/
│   └── favicon.svg                 # Custom SVG logo/favicon
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── CustomCursor.tsx    # Desktop-only animated cursor (disabled on touch/reduced-motion)
│   │   │   ├── Preloader.tsx       # Initial loading screen
│   │   │   ├── ResumeModal.tsx     # Verified profile/resume preview & print-to-PDF modal
│   │   │   ├── ScrollProgress.tsx  # Top scroll progress bar + Back-to-top button
│   │   │   ├── SectionHeader.tsx   # Reusable animated section heading
│   │   │   ├── TiltCard.tsx        # 3D mouse-tilt card with radial orange glow
│   │   │   └── WebGLErrorBoundary.tsx # Catches WebGL errors and renders fallback UI
│   │   ├── layout/
│   │   │   ├── Footer.tsx          # Footer with configurable social links
│   │   │   └── Navbar.tsx          # Responsive navigation bar + mobile drawer
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx     # Intro, CTAs, and 3D workspace
│   │   │   ├── AboutSection.tsx    # Bio + 3D tilt profile card
│   │   │   ├── SkillsSection.tsx   # Category-filtered skill cards
│   │   │   ├── ProjectsSection.tsx # Project cards + Details Modal
│   │   │   ├── TimelineSection.tsx # GSAP ScrollTrigger Education & Learning timeline
│   │   │   ├── CertificatesSection.tsx # Certificate gallery + Modal viewer
│   │   │   └── ContactSection.tsx  # Validated contact form + social channels
│   │   └── three/
│   │       ├── AmbientBackground3D.tsx # Fixed full-screen 3D particle canvas
│   │       ├── HeroWorkspace3D.tsx # Interactive 3D laptop, coding symbols, & OrbitControls
│   │       └── ParticleField.tsx   # Optimized THREE.Points particle cloud
│   ├── config/
│   │   └── portfolio.ts            # Single source of truth for profile, skills, projects, certs
│   ├── hooks/
│   │   └── useReducedMotion.ts     # Detects prefers-reduced-motion & WebGL availability
│   ├── pages/
│   │   ├── HomePage.tsx            # Main single-page portfolio sections
│   │   └── NotFoundPage.tsx        # Custom 404 route
│   ├── types/
│   │   └── portfolio.ts            # Strict TypeScript interfaces
│   ├── App.tsx                     # Root router, shell, and global overlays
│   ├── index.css                   # Tailwind layers, glassmorphism, & reduced-motion CSS
│   └── main.tsx                    # React DOM entry point
├── .env.example                    # Documented frontend (VITE_*) and server env vars
├── index.html                      # SEO metadata, Open Graph tags, Google Fonts
├── vercel.json                     # Vite build config + SPA fallback rewrites
└── vite.config.ts                  # Vite bundler & manual chunk splitting
```

---

## 4. Core Architectural Patterns

### A. Single Source of Truth (`src/config/portfolio.ts`)
All portfolio content (`PROFILE_CONFIG`, `SKILLS_DATA`, `PROJECTS_DATA`, `TIMELINE_DATA`, `CERTIFICATES_DATA`) is typed in `src/types/portfolio.ts` and stored in `src/config/portfolio.ts`.
- Public URLs (`VITE_GITHUB_URL`, `VITE_LINKEDIN_URL`, `VITE_CONTACT_EMAIL`, `VITE_RESUME_URL`, `VITE_PROJECT_*`) can be injected via environment variables without editing components.
- Missing URLs degrade gracefully (e.g., showing configurable/disabled states rather than broken links).

### B. 3D Rendering & Resilience Pipeline
- **Hero Scene (`HeroWorkspace3D.tsx`)**: Renders a 3D laptop, orbiting wireframe icosahedron, torus, floating code symbols (`</>`, `{ AI }`, `=>`), and `Sparkles` inside an R3F `<Canvas>`.
- **Ambient Scene (`AmbientBackground3D.tsx`)**: Renders a low-power background `<Canvas>` with `ParticleField.tsx` (320 points).
- **Performance & Accessibility**:
  - `vite.config.ts` splits `three`, `@react-three/fiber`, and `@react-three/drei` into a dedicated `three-vendor` chunk.
  - `useReducedMotion()` disables continuous 3D rotation, cursor effects, and GSAP/Framer motion animations when the OS `prefers-reduced-motion: reduce` setting is enabled.
  - `useWebGLSupport()` and `WebGLErrorBoundary` automatically fall back to `Hero3DFallback` if a device cannot initialize WebGL.

### C. Secure Contact Backend (`api/contact.ts`)
- The frontend `ContactSection.tsx` validates inputs with `react-hook-form` and sends a `POST` request to `/api/contact`.
- `api/contact.ts` runs as a Vercel Serverless Function. Sensitive credentials (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`) are read exclusively from server `process.env` and are never bundled into the frontend.

### D. Vercel Build & SPA Routing (`vercel.json`)
- Explicitly sets `"framework": "vite"`, `"buildCommand": "npm run build"`, and `"outputDirectory": "dist"`.
- Uses a targeted rewrite `"/((?!api/|assets/|favicon\\.svg).*)" -> "/index.html"` so:
  - `/api/contact` hits the serverless function,
  - `/assets/*` and `/favicon.svg` serve static files directly,
  - Direct visits or refreshes on client routes (like `/404`) fall back to `index.html` for React Router to handle.
