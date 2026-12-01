"use client";

import {
  AlignLeft,
  ArrowUpCircle,
  Check,
  LayoutList,
  Lightbulb,
  MessageSquareQuote,
  Sparkles,
  ThumbsUp,
  type LucideIcon,
} from "lucide-react";
import ScoreBadge from "~/components/ScoreBadge";
import { useTheme } from "~/theme/ThemeContext";
import {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionItem,
} from "./Accordion";

const CategoryHeader = ({
  title,
  categoryScore,
  icon: Icon,
}: {
  title: string;
  categoryScore: number;
  icon: LucideIcon;
}) => {
  const { colors } = useTheme();

  return (
    <div className="flex flex-wrap items-center gap-3 py-1">
      <Icon
        className="w-4 h-4 shrink-0"
        strokeWidth={1.5}
        style={{ color: colors.text.secondary }}
        aria-hidden="true"
      />
      <p
        className="text-base sm:text-lg font-semibold"
        style={{ color: colors.text.primary }}
      >
        {title}
      </p>
      <ScoreBadge score={categoryScore} variant="numeric" />
    </div>
  );
};

const CategoryContent = ({
  tips,
}: {
  tips: { type: "good" | "improve"; tip: string; explanation: string }[];
}) => {
  const { colors } = useTheme();

  if (tips.length === 0) {
    return (
      <p className="text-sm py-2" style={{ color: colors.text.muted }}>
        No detailed items available for this category
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Quick checklist summary */}
      <div
        className="w-full rounded-lg border p-4 grid grid-cols-1 sm:grid-cols-2 gap-3"
        style={{
          backgroundColor: colors.surface.subtle,
          borderColor: colors.border.default,
        }}
      >
        {tips.map((tip, index) => {
          const isGood = tip.type === "good";
          const Icon = isGood ? Check : ArrowUpCircle;
          return (
            <div className="flex items-start gap-2 min-w-0" key={index}>
              <Icon
                className="w-4 h-4 mt-0.5 shrink-0"
                strokeWidth={1.5}
                style={{
                  color: isGood
                    ? colors.badge.greenAccent
                    : colors.badge.yellowAccent,
                }}
                aria-hidden="true"
              />
              <p
                className="min-w-0 flex-1 break-words text-sm font-medium leading-snug"
                style={{ color: colors.text.secondary }}
              >
                {tip.tip}
              </p>
            </div>
          );
        })}
      </div>

      {/* Detailed explanation cards */}
      <div className="flex flex-col gap-3 w-full">
        {tips.map((tip, index) => {
          const isGood = tip.type === "good";
          const DetailIcon = isGood ? ThumbsUp : Lightbulb;
          return (
            <div
              key={`${index}-${tip.tip}`}
              className="flex flex-col gap-1.5 rounded-lg border p-4 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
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
              <div className="flex items-start gap-2 min-w-0">
                <DetailIcon
                  className="w-4 h-4 mt-0.5 shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <p className="min-w-0 flex-1 break-words text-sm sm:text-base font-semibold leading-snug">
                  {tip.tip}
                </p>
              </div>
              <p className="text-sm leading-relaxed pl-6 break-words">
                {tip.explanation}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Details = ({ feedback }: { feedback: Feedback }) => {
  return (
    <section aria-label="Detailed Category Breakdown" className="w-full">
      <Accordion defaultOpen="tone-style">
        <AccordionItem id="tone-style">
          <AccordionHeader itemId="tone-style">
            <CategoryHeader
              title="Tone & Style"
              categoryScore={feedback.toneAndStyle.score}
              icon={MessageSquareQuote}
            />
          </AccordionHeader>
          <AccordionContent itemId="tone-style">
            <CategoryContent tips={feedback.toneAndStyle.tips} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem id="content">
          <AccordionHeader itemId="content">
            <CategoryHeader
              title="Content"
              categoryScore={feedback.content.score}
              icon={AlignLeft}
            />
          </AccordionHeader>
          <AccordionContent itemId="content">
            <CategoryContent tips={feedback.content.tips} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem id="structure">
          <AccordionHeader itemId="structure">
            <CategoryHeader
              title="Structure"
              categoryScore={feedback.structure.score}
              icon={LayoutList}
            />
          </AccordionHeader>
          <AccordionContent itemId="structure">
            <CategoryContent tips={feedback.structure.tips} />
          </AccordionContent>
        </AccordionItem>

        <AccordionItem id="skills">
          <AccordionHeader itemId="skills">
            <CategoryHeader
              title="Skills"
              categoryScore={feedback.skills.score}
              icon={Sparkles}
            />
          </AccordionHeader>
          <AccordionContent itemId="skills">
            <CategoryContent tips={feedback.skills.tips} />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
};

export default Details;
