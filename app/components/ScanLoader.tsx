"use client";

import { Loader2, ScanText } from "lucide-react";
import { useTheme } from "~/theme/ThemeContext";

interface ScanLoaderProps {
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

const ScanLoader = ({
  title = "Analyzing your resume",
  subtitle = "This may take a moment",
  compact = false,
}: ScanLoaderProps) => {
  const { colors } = useTheme();

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center text-center ${
        compact ? "gap-4 py-8 px-4" : "gap-6 py-12 px-6"
      }`}
    >
      <div
        className="relative w-36 h-44 rounded-2xl border p-4 flex flex-col justify-between overflow-hidden shadow-xs transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          backgroundColor: colors.surface.card,
          borderColor: colors.border.default,
        }}
      >
        {/* Document wireframe lines */}
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: colors.brand.primary }}
          >
            <ScanText className="w-4 h-4 text-white" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <div className="flex-1 space-y-1.5">
            <div
              className="h-2 rounded-full w-4/5"
              style={{ backgroundColor: colors.surface.track }}
            />
            <div
              className="h-1.5 rounded-full w-1/2"
              style={{ backgroundColor: colors.surface.muted }}
            />
          </div>
        </div>

        <div className="space-y-2 my-2">
          <div
            className="h-2 rounded-full w-full"
            style={{ backgroundColor: colors.surface.track }}
          />
          <div
            className="h-2 rounded-full w-5/6"
            style={{ backgroundColor: colors.surface.track }}
          />
          <div
            className="h-2 rounded-full w-4/6"
            style={{ backgroundColor: colors.surface.muted }}
          />
          <div
            className="h-2 rounded-full w-full"
            style={{ backgroundColor: colors.surface.track }}
          />
          <div
            className="h-2 rounded-full w-3/4"
            style={{ backgroundColor: colors.surface.muted }}
          />
        </div>

        <div className="flex items-center justify-between pt-1">
          <div
            className="h-2 rounded-full w-10"
            style={{ backgroundColor: colors.surface.track }}
          />
          <Loader2
            className="w-4 h-4 animate-spin"
            strokeWidth={1.5}
            style={{ color: colors.brand.primary }}
            aria-hidden="true"
          />
        </div>

        {/* Animated flat crimson scan beam */}
        <div
          className="scan-beam absolute inset-x-0 top-0 h-14 pointer-events-none flex flex-col justify-end"
          aria-hidden="true"
        >
          <div
            className="h-0.5 w-full"
            style={{ backgroundColor: colors.brand.primary }}
          />
        </div>
      </div>

      <div className="space-y-1 max-w-sm">
        <p
          className="text-lg sm:text-xl font-semibold"
          style={{ color: colors.text.primary }}
        >
          {title}
        </p>
        {subtitle && (
          <p className="text-sm" style={{ color: colors.text.muted }}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default ScanLoader;
