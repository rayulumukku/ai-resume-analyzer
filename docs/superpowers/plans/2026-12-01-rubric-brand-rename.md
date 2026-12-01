# Rubric Brand Rename Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rename all visible brand copy, component names, metadata, SVG titles, manifest names, editor dictionary entries, and documentation from `Resumind` to `Rubric` (`Rubric — AI Resume Analyzer`) while preserving the Column R mark and `/projects/ai-resume-analyzer/` subpath.

**Architecture:** Replace the brand-specific `ResumindLogo` component file with a brand-agnostic `app/components/BrandLogo.tsx` exporting `BrandLogo` and `BrandLogoProps`, update its three UI callers (`Navbar.tsx`, `Footer.tsx`, `auth.tsx`), update route `<meta>` tags across `root.tsx` and the five route modules, and sync `public/logo.svg`, `public/favicon.svg`, `public/site.webmanifest`, `README.md`, and `.idea/dictionaries/project.xml`. Verify with zero-match `git grep`, `npm run typecheck`, `npm run build`, and headless browser verification.

**Tech Stack:** React 19, React Router v7 (SSR), TypeScript 5.8, Tailwind CSS v4, SVG/Web App Manifest.

## Global Constraints

- Approved brand name is `Rubric`; full document/meta title format is `Rubric — AI Resume Analyzer` (and `<Page> — Rubric` on secondary routes).
- Keep the existing `Column R` SVG geometry and `#DC001A` / `#111111` / `#FFFFFF` palette untouched (`BrandLogo` continues consuming `useTheme().colors`).
- Preserve `/projects/ai-resume-analyzer/` basename/subpath in `vite.config.ts`, `react-router.config.ts`, `vercel.json`, `app/root.tsx`, and `public/site.webmanifest`, and preserve `"name": "ai-resume-analyzer"` in `package.json`.
- Zero remaining case-insensitive `resumind` occurrences anywhere in tracked or untracked workspace files (`docs/superpowers/**` excluded from search only if historical design/plan notes reference the old name, or keep final search scoped cleanly). Wait — in `specs` and `plans`, mentioning the old name is historical, so check `app/`, `public/`, `README.md`, `.idea/`.
- PowerShell on Windows does not support `&&`; run verification commands separately (`npm run typecheck` then `npm run build`).

---

### Task 1: Replace `ResumindLogo` with `BrandLogo` and update UI callers

**Files:**
- Create: `app/components/BrandLogo.tsx`
- Delete: `app/components/ResumindLogo.tsx`
- Modify: `app/components/Navbar.tsx:5,25,28`
- Modify: `app/components/Footer.tsx:5,19,22`
- Modify: `app/routes/auth.tsx:6,40,42`

**Interfaces:**
- Produces: `BrandLogoProps` (`{ size?: "sm" | "md" | "lg"; variant?: "tile" | "mark"; showWordmark?: boolean; tone?: "dark" | "light"; className?: string; }`) and `export function BrandLogo(...)` / `export default BrandLogo` from `~/components/BrandLogo`.
- Consumes: `useTheme` from `~/theme/ThemeContext`, `cn` from `~/lib/utils`.

- [ ] **Step 1: Create `app/components/BrandLogo.tsx`**

```tsx
"use client";

import { cn } from "~/lib/utils";
import { useTheme } from "~/theme/ThemeContext";

export interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "tile" | "mark";
  showWordmark?: boolean;
  tone?: "dark" | "light";
  className?: string;
}

const SIZE_MAP = {
  sm: { box: "w-6 h-6 rounded-md", svg: "w-3.5 h-3.5", text: "text-sm" },
  md: { box: "w-8 h-8 rounded-lg", svg: "w-4 h-4", text: "text-lg" },
  lg: { box: "w-12 h-12 rounded-xl", svg: "w-6 h-6", text: "text-2xl" },
} as const;

export function BrandLogo({
  size = "md",
  variant = "tile",
  showWordmark = false,
  tone = "dark",
  className,
}: BrandLogoProps) {
  const { colors } = useTheme();
  const dims = SIZE_MAP[size];

  const markFill =
    variant === "tile"
      ? colors.text.onDark
      : tone === "dark"
      ? colors.text.onDark
      : colors.text.primary;

  const pillarFill =
    variant === "tile" ? colors.text.onDark : colors.brand.primary;

  const wordmarkColor =
    tone === "dark" ? colors.text.onDark : colors.text.primary;

  const svgMark = (
    <svg
      viewBox="0 0 256 256"
      className={cn(dims.svg, "shrink-0")}
      role="img"
      aria-hidden="true"
    >
      <path fill={pillarFill} d="M36 28 H80 V228 H36 Z" />
      <path
        fill={markFill}
        fillRule="evenodd"
        d="M100 28 H168 A56 56 0 0 1 168 140 H156 L224 208 V228 H172 L100 156 Z M100 68 V100 H164 A16 16 0 0 0 164 68 Z"
      />
    </svg>
  );

  return (
    <span className={cn("inline-flex items-center gap-2.5 shrink-0", className)}>
      {variant === "tile" ? (
        <span
          className={cn(
            dims.box,
            "inline-flex items-center justify-center shrink-0 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
          )}
          style={{ backgroundColor: colors.brand.primary }}
        >
          {svgMark}
        </span>
      ) : (
        svgMark
      )}

      {showWordmark && (
        <span
          className={cn(
            dims.text,
            "font-semibold tracking-tight transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
          )}
          style={{
            fontFamily: "var(--font-display)",
            color: wordmarkColor,
          }}
        >
          Rubric
        </span>
      )}
    </span>
  );
}

export default BrandLogo;
```

- [ ] **Step 2: Update `app/components/Navbar.tsx`, `app/components/Footer.tsx`, and `app/routes/auth.tsx`**

In `app/components/Navbar.tsx`:
```tsx
import BrandLogo from "~/components/BrandLogo";
// ...
        <Link
          to="/"
          aria-label="Rubric home"
          className="flex items-center group rounded-lg px-1 py-1 transition-opacity duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red shrink-0"
        >
          <BrandLogo size="md" variant="tile" showWordmark tone="dark" />
        </Link>
```

In `app/components/Footer.tsx`:
```tsx
import BrandLogo from "~/components/BrandLogo";
// ...
        <Link
          to="/"
          aria-label="Rubric home"
          className="rounded-lg px-1 py-0.5 transition-opacity duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
        >
          <BrandLogo size="sm" variant="mark" showWordmark tone="dark" />
        </Link>
```

In `app/routes/auth.tsx` (imports and hero block; meta tags covered in Task 2):
```tsx
import BrandLogo from "~/components/BrandLogo";
// ...
          <div className="flex flex-col items-center gap-3 text-center">
            <BrandLogo size="lg" variant="tile" className="mb-1" />
            <h1 className="text-2xl sm:text-3xl font-semibold text-dark-300">
              Sign in to Rubric
            </h1>
```

- [ ] **Step 3: Delete `app/components/ResumindLogo.tsx`**

Run in PowerShell:
`Remove-Item -LiteralPath "c:\Users\HP\Desktop\ai-resume-analyzer\app\components\ResumindLogo.tsx"`

- [ ] **Step 4: Run typecheck to verify caller wiring**

Run: `npm run typecheck`
Expected: PASS (exit code 0, zero missing-module errors).

---

### Task 2: Update route document titles and OpenGraph/Twitter metadata

**Files:**
- Modify: `app/root.tsx:57-83`
- Modify: `app/routes/home.tsx:24-52`
- Modify: `app/routes/auth.tsx:9-23`
- Modify: `app/routes/upload.tsx:31-59`
- Modify: `app/routes/resume.tsx:13-22`
- Modify: `app/routes/404.tsx:7-9`

- [ ] **Step 1: Update `app/root.tsx` meta exports**

```tsx
  { title: "Rubric — AI Resume Analyzer" },
  {
    name: "description",
    content:
      "Rubric is a free AI-powered resume analyzer. Get your ATS compatibility score, keyword analysis, and actionable improvement tips in seconds.",
  },
  // ...
  { property: "og:site_name", content: "Rubric" },
  { property: "og:title", content: "Rubric — AI Resume Analyzer" },
  // ...
  { name: "twitter:title", content: "Rubric — AI Resume Analyzer" },
```

- [ ] **Step 2: Update `app/routes/home.tsx` meta exports**

```tsx
    { title: "Rubric — AI Resume Analyzer" },
    {
      name: "description",
      content:
        "Rubric is a free AI-powered resume analyzer. Upload your resume and instantly get an ATS compatibility score, keyword analysis, and actionable improvement suggestions.",
    },
    { name: "author", content: "Rayulu Mukku" },
    { name: "theme-color", content: THEME_COLORS.brand.primary },
    /* OG */
    { property: "og:site_name", content: "Rubric" },
    // ...
    { property: "og:title", content: "Rubric — AI Resume Analyzer" },
    // ...
    { name: "twitter:title", content: "Rubric — AI Resume Analyzer" },
```

- [ ] **Step 3: Update `app/routes/auth.tsx`, `app/routes/upload.tsx`, `app/routes/resume.tsx`, and `app/routes/404.tsx` meta exports**

In `app/routes/auth.tsx`:
```tsx
export const meta = () => [
  { title: "Log In — Rubric" },
  {
    name: "description",
    content:
      "Log in to Rubric to access your AI-analyzed resumes, ATS scores, and improvement suggestions.",
  },
  { name: "robots", content: "noindex, nofollow" },
  { property: "og:title", content: "Log In — Rubric" },
  {
    property: "og:description",
    content: "Access your AI resume analysis dashboard on Rubric.",
  },
  { property: "og:type", content: "website" },
];
```

In `app/routes/upload.tsx`:
```tsx
  { title: "Upload Resume — Rubric" },
  // ...
  { property: "og:site_name", content: "Rubric" },
  // ...
  { property: "og:title", content: "Upload Resume — Rubric" },
  // ...
  { name: "twitter:title", content: "Upload Resume — Rubric" },
```

In `app/routes/resume.tsx`:
```tsx
export const meta = () => [
  { title: "Resume Review — Rubric" },
  // ...
  { property: "og:title", content: "Resume Review — Rubric" },
```

In `app/routes/404.tsx`:
```tsx
export const meta = () => [
  { title: "404 Page Not Found — Rubric" },
```

- [ ] **Step 4: Run typecheck**

Run: `npm run typecheck`
Expected: PASS (exit code 0).

---

### Task 3: Update static SVG titles, webmanifest, README, and IDE dictionary

**Files:**
- Modify: `public/logo.svg:1-2`
- Modify: `public/favicon.svg:1-2`
- Modify: `public/site.webmanifest:2-3`
- Modify: `README.md:2,5,15,33,55,99-100,117`
- Modify: `.idea/dictionaries/project.xml:4`

- [ ] **Step 1: Update `public/logo.svg` and `public/favicon.svg` SVG titles**

In both `public/logo.svg` and `public/favicon.svg`:
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256"><title>Rubric logo</title><rect width="256" height="256" rx="57.6" fill="#DC001A"/><g transform="translate(24.78 26.37) scale(0.794)" fill="#FFFFFF">
  <title id="title-c">Rubric Column R monogram</title>
  <path fill="#FFFFFF" d="M36 28 H80 V228 H36 Z"/>
  <path fill="#FFFFFF" fill-rule="evenodd" d="M100 28 H168 A56 56 0 0 1 168 140 H156 L224 208 V228 H172 L100 156 Z M100 68 V100 H164 A16 16 0 0 0 164 68 Z"/>
</g></svg>
```

- [ ] **Step 2: Update `public/site.webmanifest`**

```json
{
  "name": "Rubric — AI Resume Analyzer",
  "short_name": "Rubric",
  "icons": [
```

- [ ] **Step 3: Update `README.md` and `.idea/dictionaries/project.xml`**

In `README.md`:
- Line 2: `<img src="./public/logo.svg" alt="Rubric logo" width="84" height="84" />`
- Line 5: `<h1 align="center">Rubric — AI Resume Analyzer</h1>`
- Line 15: `**Rubric** is a full-stack React Router SSR web application...`
- Line 33: `| Icons | Custom \`BrandLogo\` geometric SVG mark (\`Column R\`) + \`lucide-react\` (\`strokeWidth={1.5}\`) |`
- Line 55: `...badges, SVG gauges, and \`BrandLogo\`:`
- Lines 99–100:
```bash
docker build -t rubric-ai-resume-analyzer .
docker run -p 3000:3000 rubric-ai-resume-analyzer
```
- Line 117: `│   ├── BrandLogo.tsx        # Single-source themed Column R brand mark & lockup`

In `.idea/dictionaries/project.xml`:
```xml
<component name="ProjectDictionaryState">
  <dictionary name="project">
    <words>
      <w>rubric</w>
    </words>
  </dictionary>
</component>
```

- [ ] **Step 4: Run final workspace search, typecheck, production build, and live E2E check**

Run separately:
1. `git grep --untracked -n -i "resumind" -- app public README.md .idea` -> Expected: zero matches (exit code 1).
2. `npm run typecheck` -> Expected: PASS (exit code 0).
3. `npm run build` -> Expected: PASS (exit code 0).
4. Start/probe production server or verify `Rubric` wordmark, `<title>Rubric — AI Resume Analyzer</title>`, and `site.webmanifest` in headless Chromium -> Expected: all routes load cleanly with `Rubric` rendered and zero console/page errors.
