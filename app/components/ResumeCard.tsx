"use client";

import { ArrowUpRight, Briefcase, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import ScoreBadge from "~/components/ScoreBadge";
import ScoreCircle from "~/components/ScoreCircle";
import { usePuterStore } from "~/lib/puter";
import { useTheme } from "~/theme/ThemeContext";

const ResumeCard = ({
  resume: { id, companyName, jobTitle, feedback, imagePath },
}: {
  resume: Resume;
}) => {
  const { fs } = usePuterStore();
  const { colors } = useTheme();
  const [resumeUrl, setResumeUrl] = useState("");
  const [loadingPreview, setLoadingPreview] = useState(true);

  useEffect(() => {
    let active = true;
    let objectUrl = "";

    const loadResume = async () => {
      setLoadingPreview(true);
      try {
        const blob = await fs.read(imagePath);
        if (!blob || !active) return;
        objectUrl = URL.createObjectURL(blob);
        setResumeUrl(objectUrl);
      } catch {
        if (active) setResumeUrl("");
      } finally {
        if (active) setLoadingPreview(false);
      }
    };

    loadResume();

    return () => {
      active = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [fs, imagePath]);

  const displayTitle = companyName || "Resume Analysis";

  return (
    <Link to={`/resume/${id}`} className="resume-card group">
      <div className="resume-card-header">
        <div className="flex flex-col gap-1.5 min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <ScoreBadge score={feedback.overallScore} variant="label" />
          </div>
          <h2
            className="text-lg sm:text-xl font-semibold break-words leading-snug mt-1"
            style={{ color: colors.text.primary }}
          >
            {displayTitle}
          </h2>
          {jobTitle && (
            <p
              className="flex items-center gap-2 text-sm break-words"
              style={{ color: colors.text.muted }}
            >
              <Briefcase className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="truncate">{jobTitle}</span>
            </p>
          )}
        </div>

        <ScoreCircle score={feedback.overallScore} />
      </div>

      <div
        className="w-full rounded-lg border overflow-hidden transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          backgroundColor: colors.surface.subtle,
          borderColor: colors.border.default,
        }}
      >
        {resumeUrl ? (
          <img
            src={resumeUrl}
            alt={`${displayTitle} resume preview`}
            className="w-full h-[240px] sm:h-[280px] object-cover object-top"
          />
        ) : (
          <div
            className="w-full h-[240px] sm:h-[280px] flex flex-col items-center justify-center gap-2"
            style={{ color: colors.text.muted }}
          >
            <FileText className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-xs font-medium">
              {loadingPreview ? "Loading preview" : "Preview unavailable"}
            </span>
          </div>
        )}
      </div>

      <div
        className="flex items-center justify-between text-xs sm:text-sm font-medium pt-1"
        style={{ color: colors.brand.primary }}
      >
        <span>View full report</span>
        <ArrowUpRight
          className="w-4 h-4 transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>
    </Link>
  );
};

export default ResumeCard;
