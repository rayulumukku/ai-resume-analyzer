"use client";

import { CheckCircle2, ShieldAlert, ShieldCheck, ShieldX, Wrench } from "lucide-react";
import type { FC } from "react";
import ScoreBadge from "~/components/ScoreBadge";
import { getScoreColors } from "~/theme/colors";
import { useTheme } from "~/theme/ThemeContext";

interface Suggestion {
  type: "good" | "improve";
  tip: string;
}

interface ATSProps {
  score: number;
  suggestions: Suggestion[];
}

const ATS: FC<ATSProps> = ({ score, suggestions }) => {
  const { colors } = useTheme();
  const clampedScore = Math.max(
    0,
    Math.min(100, Math.round(Number.isFinite(score) ? score : 0))
  );
  const scoreInfo = getScoreColors(clampedScore, colors);

  const TierIcon =
    scoreInfo.tier === "strong"
      ? ShieldCheck
      : scoreInfo.tier === "moderate"
      ? ShieldAlert
      : ShieldX;

  return (
    <section
      aria-label="ATS Compatibility Report"
      className="rounded-2xl border shadow-xs w-full p-5 sm:p-6 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        backgroundColor: colors.surface.card,
        borderColor: colors.border.default,
      }}
    >
      {/* Top section with icon, headline, and canonical ScoreBadge */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0"
            style={{
              backgroundColor: scoreInfo.bg,
              color: scoreInfo.text,
              borderColor: scoreInfo.border,
            }}
          >
            <TierIcon className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2
              className="text-xl sm:text-2xl font-semibold leading-tight tabular-nums"
              style={{ color: colors.text.primary }}
            >
              ATS Score — {clampedScore}/100
            </h2>
            <p className="text-sm font-medium" style={{ color: scoreInfo.text }}>
              {scoreInfo.atsSubtitle}
            </p>
          </div>
        </div>

        <ScoreBadge score={clampedScore} variant="label" />
      </div>

      {/* Description */}
      <p
        className="text-sm leading-relaxed mb-5"
        style={{ color: colors.text.secondary }}
      >
        This score reflects how reliably Applicant Tracking Systems can parse, index,
        and rank your resume against typical screening filters
      </p>

      {/* Suggestions list */}
      {suggestions.length > 0 ? (
        <ul className="space-y-2 mb-5">
          {suggestions.map((suggestion, index) => {
            const isGood = suggestion.type === "good";
            const Icon = isGood ? CheckCircle2 : Wrench;
            return (
              <li
                key={index}
                className="flex items-start gap-3 rounded-lg border p-3 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  backgroundColor: isGood
                    ? colors.badge.greenBg
                    : colors.badge.yellowBg,
                  borderColor: isGood
                    ? colors.badge.greenBorder
                    : colors.badge.yellowBorder,
                  color: isGood ? colors.badge.greenText : colors.badge.yellowText,
                }}
              >
                <Icon className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <p className="min-w-0 flex-1 break-words text-sm font-medium leading-relaxed">
                  {suggestion.tip}
                </p>
              </li>
            );
          })}
        </ul>
      ) : (
        <div
          className="rounded-lg border p-4 text-sm mb-5"
          style={{
            backgroundColor: colors.surface.subtle,
            borderColor: colors.border.default,
            color: colors.text.muted,
          }}
        >
          No specific ATS suggestions were returned for this scan
        </div>
      )}

      {/* Closing note */}
      <p className="text-xs sm:text-sm" style={{ color: colors.text.muted }}>
        Keep refining your keywords and formatting to improve pass-through rates
        with automated recruiting filters
      </p>
    </section>
  );
};

export default ATS;
