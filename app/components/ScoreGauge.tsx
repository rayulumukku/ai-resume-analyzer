"use client";

import { useTheme } from "~/theme/ThemeContext";

const ARC_RADIUS = 40;
const ARC_LENGTH = Math.PI * ARC_RADIUS;

const ScoreGauge = ({ score = 75 }: { score: number }) => {
  const { colors } = useTheme();
  const clampedScore = Math.max(
    0,
    Math.min(100, Math.round(Number.isFinite(score) ? score : 0))
  );
  const percentage = clampedScore / 100;
  const dashOffset = ARC_LENGTH * (1 - percentage);

  return (
    <div
      className="flex flex-col items-center shrink-0"
      role="img"
      aria-label={`Overall resume score ${clampedScore} out of 100`}
    >
      <div className="relative w-40 h-[92px]">
        <svg viewBox="0 0 100 58" className="w-full h-full overflow-visible">
          <path
            d="M10,48 A40,40 0 0,1 90,48"
            fill="none"
            stroke={colors.surface.track}
            strokeWidth="10"
            strokeLinecap="round"
            className="transition-[stroke] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />

          <path
            d="M10,48 A40,40 0 0,1 90,48"
            fill="none"
            stroke={colors.brand.primary}
            strokeOpacity={clampedScore === 0 ? 0 : 1}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={ARC_LENGTH}
            strokeDashoffset={dashOffset}
            className="transition-[stroke-dashoffset,stroke,stroke-opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-end pb-2 tabular-nums">
          <div
            className="text-2xl font-semibold leading-none"
            style={{ color: colors.text.primary }}
          >
            {clampedScore}
          </div>
          <div
            className="text-[11px] font-medium mt-0.5"
            style={{ color: colors.text.muted }}
          >
            /100
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScoreGauge;
