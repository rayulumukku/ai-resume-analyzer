"use client";

import { Home, Upload } from "lucide-react";
import { Link } from "react-router";
import Navbar from "~/components/Navbar";

export const meta = () => [
  { title: "404 Page Not Found — Rubric" },
  {
    name: "description",
    content: "The page you are looking for does not exist.",
  },
  { name: "robots", content: "noindex, follow" },
];

export default function NotFound() {
  return (
    <div className="flex-1 bg-surface-page flex flex-col">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-16 text-center">
        <div className="mb-6 flex flex-col items-center gap-2">
          <span
            className="text-7xl sm:text-9xl font-semibold tabular-nums text-dark-300 tracking-tight select-none"
            style={{ fontFamily: "var(--font-display)" }}
          >
            404
          </span>
          <span className="bg-brand-red text-white text-xs font-medium px-3 py-1 rounded-md">
            Page not found
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-semibold text-dark-300 mb-3 max-w-md">
          Lost your way?
        </h1>

        <p className="text-brand-gray text-sm sm:text-base max-w-md mb-8 leading-relaxed">
          The page you are looking for does not exist or has been moved to a new
          URL
        </p>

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
