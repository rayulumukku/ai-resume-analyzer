"use client";

import { useTheme } from "~/theme/ThemeContext";

const ScoreCircle = ({ score = 75 }: { score: number }) => {
  const { colors } = useTheme();
  const clampedScore = Math.max(
    0,
    Math.min(100, Math.round(Number.isFinite(score) ? score : 0))
  );

  const radius = 40;
  const stroke = 8;
  const normalizedRadius = radius - stroke / 2;
  const circumference = 2 * Math.PI * normalizedRadius;
  const progress = clampedScore / 100;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div
      className="relative w-[88px] h-[88px] sm:w-[96px] sm:h-[96px] shrink-0"
      role="img"
      aria-label={`Score ${clampedScore} out of 100`}
    >
      <svg height="100%" width="100%" viewBox="0 0 100 100" className="-rotate-90">
        <circle
          cx="50"
          cy="50"
          r={normalizedRadius}
          stroke={colors.surface.track}
          strokeWidth={stroke}
          fill="transparent"
          className="transition-[stroke] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
        <circle
          cx="50"
          cy="50"
          r={normalizedRadius}
          stroke={colors.brand.primary}
          strokeOpacity={clampedScore === 0 ? 0 : 1}
          strokeWidth={stroke}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset,stroke,stroke-opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center tabular-nums">
        <span
          className="font-semibold text-sm sm:text-base leading-none"
          style={{ color: colors.text.primary }}
        >
          {clampedScore}
        </span>
        <span
          className="text-[11px] font-medium mt-0.5"
          style={{ color: colors.text.muted }}
        >
          /100
        </span>
      </div>
    </div>
  );
};

export default ScoreCircle;
