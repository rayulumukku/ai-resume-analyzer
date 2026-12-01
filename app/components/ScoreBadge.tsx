"use client";

import { AlertOctagon, Award, Gauge } from "lucide-react";
import { cn } from "~/lib/utils";
import { getScoreColors } from "~/theme/colors";
import { useTheme } from "~/theme/ThemeContext";

export interface ScoreBadgeProps {
  score: number;
  variant?: "label" | "numeric" | "full";
  showIcon?: boolean;
  className?: string;
}

const ScoreBadge = ({
  score,
  variant = "label",
  showIcon = true,
  className,
}: ScoreBadgeProps) => {
  const { colors } = useTheme();
  const clampedScore = Math.max(
    0,
    Math.min(100, Math.round(Number.isFinite(score) ? score : 0))
  );
  const info = getScoreColors(clampedScore, colors);

  const Icon =
    info.tier === "strong"
      ? Award
      : info.tier === "moderate"
      ? Gauge
      : AlertOctagon;

  const textContent =
    variant === "numeric"
      ? `${clampedScore}/100`
      : variant === "full"
      ? `${info.label} · ${clampedScore}/100`
      : info.label;

  return (
    <span
      role="status"
      aria-label={`Score ${clampedScore} out of 100: ${info.label}`}
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-1 rounded-md border text-xs font-medium tabular-nums whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]",
        className
      )}
      style={{
        backgroundColor: info.bg,
        color: info.text,
        borderColor: info.border,
      }}
    >
      {showIcon && (
        <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
      )}
      <span>{textContent}</span>
    </span>
  );
};

export default ScoreBadge;
