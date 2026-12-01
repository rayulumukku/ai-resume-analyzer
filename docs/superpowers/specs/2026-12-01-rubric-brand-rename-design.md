# Rubric Brand Rename Design Spec

**Date:** 2026-12-01  
**Approved Brand Name:** `Rubric`  
**Full Document Title:** `Rubric — AI Resume Analyzer`

## Context & Rationale
- **Column R alignment:** The approved `Column R` SVG monogram remains intact across the navbar, footer, auth card, and favicons; renaming `Resumind` to `Rubric` keeps the `R` monogram natively aligned without altering any visual assets or colors.
- **Brand positioning:** Crisp, editorial tone suited to structured resume grading (ATS score, Tone & Style, Content, Structure, Skills) on the existing `#111111` / `#FFFFFF` / `#DC001A` palette.

## Architecture & Scope

### 1. Logo Component & Callers
- Rename `app/components/ResumindLogo.tsx` to `app/components/BrandLogo.tsx`.
- Export `BrandLogo` (`default` and named) and `BrandLogoProps`; render `"Rubric"` when `showWordmark` is true. Using a brand-agnostic component name prevents future component/import churn if copy changes again.
- Update callers:
  - `app/components/Navbar.tsx`: import `BrandLogo`, update `aria-label="Rubric home"`.
  - `app/components/Footer.tsx`: import `BrandLogo`, update `aria-label="Rubric home"`.
  - `app/routes/auth.tsx`: import `BrandLogo`, update heading to `Sign in to Rubric`.

### 2. Document Titles & Metadata
Update all brand strings (`title`, `description`, `og:site_name`, `og:title`, `twitter:title`) from `Resumind` to `Rubric`:
- `app/root.tsx`
- `app/routes/home.tsx`
- `app/routes/auth.tsx`
- `app/routes/upload.tsx`
- `app/routes/resume.tsx`
- `app/routes/404.tsx`

### 3. Static Assets, Documentation & Editor Config
- `public/logo.svg` & `public/favicon.svg`: update `<title>` elements from `Resumind` to `Rubric`.
- `public/site.webmanifest`: set `"name": "Rubric — AI Resume Analyzer"` and `"short_name": "Rubric"`.
- `README.md`: update `Resumind` copy, `ResumindLogo` architecture entry to `BrandLogo.tsx`, `alt="Rubric logo"`, and Docker tag `rubric-ai-resume-analyzer`.
- `.idea/dictionaries/project.xml`: update dictionary word entry from `resumind` to `rubric`.

### 4. Explicitly Out of Scope (Preserved)
- Deployment subpath `/projects/ai-resume-analyzer/` in `vite.config.ts`, `react-router.config.ts`, `vercel.json`, `app/root.tsx`, and `public/site.webmanifest`.
- Package identifier `"name": "ai-resume-analyzer"` in `package.json`.
- Puter cloud storage keys and AI analysis prompts (no `Resumind` coupling present).

## Verification Criteria
1. `git grep --untracked -n -i "resumind"` returns no matches across the repository.
2. `npm run typecheck` and `npm run build` exit with code `0`.
3. Production E2E check verifies `<title>`, navbar/footer/auth wordmarks, `aria-label="Rubric home"`, and `site.webmanifest` all reflect `Rubric` cleanly with zero console errors or layout regressions.
