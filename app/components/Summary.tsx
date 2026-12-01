"use client";

import {
  AlignLeft,
  LayoutList,
  MessageSquareQuote,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import ScoreBadge from "~/components/ScoreBadge";
import ScoreGauge from "~/components/ScoreGauge";
import { getScoreColors } from "~/theme/colors";
import { useTheme } from "~/theme/ThemeContext";

const CategoryRow = ({
  title,
  score,
  icon: Icon,
}: {
  title: string;
  score: number;
  icon: LucideIcon;
}) => {
  const { colors } = useTheme();
  const clampedScore = Math.max(
    0,
    Math.min(100, Math.round(Number.isFinite(score) ? score : 0))
  );
  const info = getScoreColors(clampedScore, colors);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border-default bg-surface-subtle p-3 sm:p-4">
      <div className="flex items-center gap-3 min-w-0">
        <Icon
          className="w-4 h-4 shrink-0"
          strokeWidth={1.5}
          style={{ color: colors.text.secondary }}
          aria-hidden="true"
        />
        <p
          className="text-sm sm:text-base font-medium truncate"
          style={{ color: colors.text.primary }}
        >
          {title}
        </p>
        <ScoreBadge score={clampedScore} variant="label" />
      </div>

      <p
        className="text-base sm:text-lg font-semibold tabular-nums shrink-0"
        style={{ color: colors.text.muted }}
      >
        <span style={{ color: info.text }}>{clampedScore}</span>
        <span>/100</span>
      </p>
    </div>
  );
};

const Summary = ({ feedback }: { feedback: Feedback }) => {
  const { colors } = useTheme();

  return (
    <section
      aria-label="Resume Score Summary"
      className="rounded-2xl border shadow-xs w-full p-5 sm:p-6 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        backgroundColor: colors.surface.card,
        borderColor: colors.border.default,
      }}
    >
      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 pb-5 text-center sm:text-left">
        <ScoreGauge score={feedback.overallScore} />

        <div className="flex flex-col gap-1">
          <h2
            className="text-xl sm:text-2xl font-semibold"
            style={{ color: colors.text.primary }}
          >
            Your Resume Score
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: colors.text.muted }}>
            Calculated across tone, content impact, document structure, and
            role-relevant skills
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <CategoryRow
          title="Tone & Style"
          score={feedback.toneAndStyle.score}
          icon={MessageSquareQuote}
        />
        <CategoryRow
          title="Content"
          score={feedback.content.score}
          icon={AlignLeft}
        />
        <CategoryRow
          title="Structure"
          score={feedback.structure.score}
          icon={LayoutList}
        />
        <CategoryRow
          title="Skills"
          score={feedback.skills.score}
          icon={Sparkles}
        />
      </div>
    </section>
  );
};

export default Summary;
