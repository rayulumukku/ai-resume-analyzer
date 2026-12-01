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
