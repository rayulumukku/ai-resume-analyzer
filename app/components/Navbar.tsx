"use client";

import { Globe, Upload } from "lucide-react";
import { Link, useLocation } from "react-router";
import BrandLogo from "~/components/BrandLogo";
import { useTheme } from "~/theme/ThemeContext";

const Navbar = () => {
  const location = useLocation();
  const { colors } = useTheme();
  const isHome = location.pathname === "/";

  return (
    <header
      className="w-full sticky top-0 z-40 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ backgroundColor: colors.brand.dark }}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto h-16 flex items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <Link
          to="/"
          aria-label="Rubric home"
          className="flex items-center group rounded-lg px-1 py-1 transition-opacity duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red shrink-0"
        >
          <BrandLogo size="md" variant="tile" showWordmark tone="dark" />
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            to="/"
            aria-current={isHome ? "page" : undefined}
            className={`hidden sm:inline-flex items-center text-sm font-medium px-2 py-1 rounded-md transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red ${
              isHome ? "text-white" : "text-brand-on-dark-muted hover:text-white"
            }`}
          >
            Home
          </Link>

          <a
            href="https://github.com/rayulumukku/ai-resume-analyzer"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View source on GitHub"
            className="p-2 rounded-lg text-brand-on-dark-muted hover:text-white hover:bg-white/10 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>

          <a
            href="https://rayulumukku.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View developer website"
            className="p-2 rounded-lg text-brand-on-dark-muted hover:text-white hover:bg-white/10 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
          >
            <Globe className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </a>

          <Link
            to="/upload"
            className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-hover text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 rounded-lg transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 active:scale-[0.98] shrink-0"
          >
            <Upload className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span className="hidden sm:inline">Upload Resume</span>
            <span className="sm:hidden">Upload</span>
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
