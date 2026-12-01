"use client";

import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import BrandLogo from "~/components/BrandLogo";
import { useTheme } from "~/theme/ThemeContext";

const Footer = () => {
  const { colors } = useTheme();

  return (
    <footer
      className="w-full transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ backgroundColor: colors.brand.dark }}
    >
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
        <Link
          to="/"
          aria-label="Rubric home"
          className="rounded-lg px-1 py-0.5 transition-opacity duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
        >
          <BrandLogo size="sm" variant="mark" showWordmark tone="dark" />
        </Link>

        <p
          className="text-xs sm:text-sm text-center sm:text-right"
          style={{ color: colors.text.onDarkMuted }}
        >
          developed by :{" "}
          <a
            href="https://rayulumukku.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 font-semibold underline decoration-transparent hover:decoration-brand-red underline-offset-4 rounded px-1 py-0.5 transition-[opacity,text-decoration-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
          >
            <span style={{ color: colors.brand.primary }}>Rayulu Mukku</span>
            <ArrowUpRight
              className="w-4 h-4 shrink-0 transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              style={{ color: colors.text.onDark }}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
