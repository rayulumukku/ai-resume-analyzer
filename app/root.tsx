"use client";

import { Home, Upload } from "lucide-react";
import { useEffect } from "react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import Footer from "~/components/Footer";
import Navbar from "~/components/Navbar";
import { usePuterStore } from "~/lib/puter";
import { THEME_COLORS, toCssVars } from "~/theme/colors";
import { ThemeProvider } from "~/theme/ThemeContext";
import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  {
    rel: "icon",
    type: "image/x-icon",
    sizes: "48x48",
    href: "/projects/ai-resume-analyzer/favicon.ico",
  },
  {
    rel: "icon",
    type: "image/svg+xml",
    href: "/projects/ai-resume-analyzer/favicon.svg",
  },
  {
    rel: "apple-touch-icon",
    href: "/projects/ai-resume-analyzer/apple-touch-icon.png",
  },
  {
    rel: "manifest",
    href: "/projects/ai-resume-analyzer/site.webmanifest",
  },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap",
  },
];

export const meta: Route.MetaFunction = () => [
  { charSet: "utf-8" },
  { name: "viewport", content: "width=device-width, initial-scale=1" },
  { title: "Rubric — AI Resume Analyzer" },
  {
    name: "description",
    content:
      "Rubric is a free AI-powered resume analyzer. Get your ATS compatibility score, keyword analysis, and actionable improvement tips in seconds.",
  },
  { name: "author", content: "Rayulu Mukku" },
  { name: "theme-color", content: THEME_COLORS.brand.primary },
  { name: "robots", content: "index, follow" },

  /* Open Graph */
  { property: "og:type", content: "website" },
  { property: "og:site_name", content: "Rubric" },
  { property: "og:title", content: "Rubric — AI Resume Analyzer" },
  {
    property: "og:description",
    content:
      "Free AI-powered resume analyzer. ATS score, keyword analysis, and improvement tips — instantly.",
  },
  {
    property: "og:url",
    content: "https://rayulumukku.com/projects/ai-resume-analyzer/",
  },

  /* Twitter Card */
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: "Rubric — AI Resume Analyzer" },
  {
    name: "twitter:description",
    content:
      "Free AI-powered resume analyzer. ATS score, keyword analysis, and improvement tips — instantly.",
  },
  { name: "twitter:creator", content: "@rayulumukku" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { init } = usePuterStore();

  useEffect(() => {
    init();
  }, [init]);

  return (
    <html
      lang="en"
      suppressHydrationWarning={true}
      style={toCssVars(THEME_COLORS) as React.CSSProperties}
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "@id":
                "https://rayulumukku.com/projects/ai-resume-analyzer/#application",
              name: "AI Resume Analyzer",
              url: "https://rayulumukku.com/projects/ai-resume-analyzer/",
              description:
                "An AI-powered resume analyzer that evaluates ATS compatibility, identifies resume weaknesses, and provides actionable suggestions for improvement.",
              applicationCategory: "BusinessApplication",
              applicationSubCategory: "Resume Analysis",
              operatingSystem: "Any",
              browserRequirements: "Requires a modern web browser",
              isAccessibleForFree: true,
              featureList: [
                "AI resume analysis",
                "ATS compatibility score",
                "Resume keyword analysis",
                "Resume improvement suggestions",
                "Resume weakness detection",
              ],
              provider: {
                "@type": "Person",
                "@id": "https://rayulumukku.com/#person",
                name: "Rayulu Mukku",
                url: "https://rayulumukku.com/",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-surface-page text-dark-300">
        <script src="https://js.puter.com/v2/"></script>
        <ThemeProvider>
          <div className="flex-1 flex flex-col">{children}</div>
          <Footer />
        </ThemeProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Error";
  let details = "An unexpected error occurred";
  let is404 = false;
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    is404 = error.status === 404;
    message = is404 ? "404" : "Error";
    details = is404
      ? "The requested page could not be found"
      : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <div className="flex-1 bg-surface-page flex flex-col">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-16 text-center">
        <div className="relative mb-6">
          <span
            className="text-7xl sm:text-9xl font-semibold tabular-nums text-dark-300 tracking-tight select-none"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {message}
          </span>
          <div className="mt-2 flex items-center justify-center">
            <span className="bg-brand-red text-white text-xs font-medium px-3 py-1 rounded-md">
              {is404 ? "Page not found" : "Application error"}
            </span>
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-semibold text-dark-300 mb-3 max-w-md">
          {is404 ? "Page not found" : "Something went wrong"}
        </h1>

        <p className="text-brand-gray text-sm sm:text-base max-w-md mb-8 leading-relaxed">
          {details}
        </p>

        {stack && (
          <pre className="w-full max-w-2xl p-4 bg-brand-dark text-badge-red rounded-xl overflow-x-auto text-left text-xs mb-8 border border-border-dark">
            <code>{stack}</code>
          </pre>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-sm sm:max-w-none">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-hover text-white font-semibold px-6 py-3 rounded-lg text-sm transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/40 focus-visible:ring-offset-2 active:scale-[0.98]"
          >
            <Home className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            Back to Home
          </Link>

          <Link
            to="/upload"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-surface-card hover:bg-surface-muted text-dark-300 border border-border-default font-medium px-6 py-3 rounded-lg text-sm transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/40 active:scale-[0.98]"
          >
            <Upload className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            Upload Resume
          </Link>
        </div>
      </main>
    </div>
  );
}
