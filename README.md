<p align="center">
  <img src="./public/logo.svg" alt="Rubric logo" width="84" height="84" />
</p>

<h1 align="center">Rubric — AI Resume Analyzer</h1>

<p align="center">
  Evaluate resume ATS compatibility, section quality, and job-description alignment in seconds — powered by React Router v7, Tailwind CSS v4, PDF.js, and Puter.js.
</p>

---

## Overview

**Rubric** is a full-stack React Router SSR web application that converts uploaded PDF resumes client-side, stores files and evaluations in Puter Cloud (`fs` and `kv`), and runs structured AI analysis (`claude-3-7-sonnet` via Puter AI) against an optional target company, role, and job description.

### Key Features

- **Client-Side PDF Rendering:** Dynamically loads `pdfjs-dist` (`5.3.93`) in the browser to render page 1 of an uploaded PDF at high resolution (`scale: 4`) for crisp thumbnail and side-by-side preview without server-side PDF dependencies.
- **Structured AI & ATS Scoring:** Evaluates resumes across five dimensions (`overallScore`, `ATS`, `toneAndStyle`, `content`, `structure`, and `skills`), returning categorized `"good"` and `"improve"` tips with detailed explanations.
- **Persistent Evaluation Dashboard:** Lists previously analyzed resumes with circular progress rings, score-tier badges (`Strong`, `Good start`, `Needs work`), and full interactive review pages (`/resume/:id`) featuring a sticky document preview and accessible accordions.
- **Single-Source Centralized Theme:** Every brand, surface, text, border, and badge color is controlled from one file (`app/theme/colors.ts`) paired with `ThemeProvider` (`app/theme/ThemeContext.tsx`) and CSS custom properties on `<html>`.
- **Workspace Data Management:** Includes `/wipe` to inspect stored Puter workspace files and clear saved evaluations.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19, React Router v7 (SSR enabled, `basename: /projects/ai-resume-analyzer/`) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), `tw-animate-css`, `clsx`, `tailwind-merge` |
| Icons | Custom `BrandLogo` geometric SVG mark (`Column R`) + `lucide-react` (`strokeWidth={1.5}`) |
| State & Cloud | Zustand (`usePuterStore`) wrapping Puter.js v2 (`auth`, `fs`, `kv`, `ai`) |
| PDF & Upload | `pdfjs-dist`, `react-dropzone` (PDF only, max 20 MB) |
| Build & Deploy | Vite 6, TypeScript 5.8 (`strict: true`), Docker (`node:20-alpine`), Vercel rewrites |

---

## Architecture & Routes

| Route | File | Purpose |
|---|---|---|
| `/` | `app/routes/home.tsx` | Authenticated resume dashboard or split-hero empty state |
| `/auth` | `app/routes/auth.tsx` | Puter authentication sign-in / sign-out screen with `?next=` redirect |
| `/upload` | `app/routes/upload.tsx` | Job details form, PDF dropzone, conversion, and AI evaluation pipeline |
| `/resume/:id` | `app/routes/resume.tsx` | Sticky PDF image preview + `Summary`, `ATS`, and `Details` accordion report |
| `/wipe` | `app/routes/wipe.tsx` | Stored file inspector and full workspace/KV data wipe |
| `*` | `app/routes/404.tsx` | Branded 404 fallback page |

---

## Centralized Color System

All colors live in `app/theme/colors.ts` (`THEME_COLORS`) and synchronize automatically across SSR HTML styles, `@theme` tokens in `app/app.css`, React components, badges, SVG gauges, and `BrandLogo`:

| Role | Token | Default Hex |
|---|---|---|
| Brand Primary | `brand.primary` (`--color-brand-red`) | `#DC001A` |
| Brand Primary Hover | `brand.primaryHover` (`--color-brand-red-hover`) | `#B50015` |
| Dark Chrome / Ink | `brand.dark` (`--color-brand-dark`) | `#111111` |
| Elevated Dark Surface | `brand.darkElevated` (`--color-brand-dark-elevated`) | `#1A1A1A` |
| Page Canvas | `surface.page` (`--color-surface-page`) | `#F5F5F5` |
| Card Surface | `surface.card` (`--color-surface-card`) | `#FFFFFF` |
| Default Border | `border.default` (`--color-border-default`) | `#D4D4D4` |
| Strong / Moderate / Needs Work | `badge.green*` / `badge.yellow*` / `badge.red*` | `#D4FCE8` / `#FEF3D0` / `#FDE4E1` |

Update any hex value in `app/theme/colors.ts` (or call `useTheme().updateColor(...)` at runtime) to propagate changes across the entire application immediately.

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20`
- **npm**

### Installation & Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:5173/projects/ai-resume-analyzer/`.

### Type Checking & Production Build

```bash
npm run typecheck
npm run build
npm run start
```

### Docker

```bash
docker build -t rubric-ai-resume-analyzer .
docker run -p 3000:3000 rubric-ai-resume-analyzer
```

### Vercel Subpath Hosting

`vite.config.ts` and `react-router.config.ts` configure `basename: "/projects/ai-resume-analyzer/"`, and `vercel.json` maps subpath requests for static assets, favicons, manifest, robots, sitemap, and `pdf.worker.min.mjs` cleanly to `public/`.

---

## Project Structure

```text
app/
├── app.css                  # Tailwind v4 @theme tokens, flat base/component styles, reduced-motion
├── root.tsx                 # SSR shell, favicon/manifest links, Puter init, ThemeProvider, ErrorBoundary
├── routes.ts                # Route table
├── components/
│   ├── BrandLogo.tsx        # Single-source themed Column R brand mark & lockup
│   ├── Navbar.tsx           # Persistent top navigation bar
│   ├── Footer.tsx           # Brand mark + developer attribution footer
│   ├── FileUploader.tsx     # PDF drag-and-drop uploader (max 20 MB)
│   ├── ScanLoader.tsx       # Flat animated scan-line loader
│   ├── ResumeCard.tsx       # Dashboard card with score ring & blob preview
│   ├── ScoreBadge.tsx       # Canonical score tier badge (label | numeric | full)
│   ├── ScoreCircle.tsx      # Circular SVG progress ring
│   ├── ScoreGauge.tsx       # Semicircular SVG score gauge
│   ├── Summary.tsx          # Overall score + category breakdown
│   ├── ATS.tsx              # ATS compatibility score & tips card
│   ├── Details.tsx          # Detailed feedback accordion sections
│   └── Accordion.tsx        # Accessible keyboard-navigable accordion primitives
├── lib/
│   ├── puter.ts             # Zustand store wrapping window.puter (auth, fs, kv, ai)
│   ├── pdf2img.ts           # Client-side PDF page-1 to PNG conversion via pdfjs-dist
│   └── utils.ts             # cn(), formatSize(), generateUUID()
├── routes/                  # home, auth, upload, resume, wipe, 404
└── theme/
    ├── colors.ts            # Single-source palette, score tier helpers & CSS var mapper
    └── ThemeContext.tsx     # React ThemeProvider & useTheme() hook
public/
├── logo.svg                 # Master brand tile SVG
├── favicon.ico              # Multi-size 16/32/48 favicon
├── favicon.svg              # Scalable vector favicon
├── apple-touch-icon.png     # 180x180 Apple touch icon
├── icon-192.png             # 192x192 PWA icon
├── icon-512.png             # 512x512 PWA icon
├── site.webmanifest         # Web app manifest
└── pdf.worker.min.mjs       # PDF.js worker
```

---

<p align="center">
  developed by : <a href="https://rayulumukku.com">Rayulu Mukku</a>
</p>
