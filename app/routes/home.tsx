"use client";

import { BarChart3, Bot, Plus, Target, Upload } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import Navbar from "~/components/Navbar";
import ResumeCard from "~/components/ResumeCard";
import ScanLoader from "~/components/ScanLoader";
import { usePuterStore } from "~/lib/puter";
import { THEME_COLORS } from "~/theme/colors";
import { useTheme } from "~/theme/ThemeContext";
import type { Route } from "./+types/home";

export const links = () => [
  {
    rel: "canonical",
    href: "https://rayulumukku.com/projects/ai-resume-analyzer/",
  },
];

export function meta({}: Route.MetaArgs) {
  return [
    { name: "robots", content: "index, follow" },
    { title: "Rubric — AI Resume Analyzer" },
    {
      name: "description",
      content:
        "Rubric is a free AI-powered resume analyzer. Upload your resume and instantly get an ATS compatibility score, keyword analysis, and actionable improvement suggestions.",
    },
    { name: "author", content: "Rayulu Mukku" },
    { name: "theme-color", content: THEME_COLORS.brand.primary },
    /* OG */
    { property: "og:site_name", content: "Rubric" },
    { property: "og:type", content: "website" },
    {
      property: "og:url",
      content: "https://rayulumukku.com/projects/ai-resume-analyzer/",
    },
    { property: "og:title", content: "Rubric — AI Resume Analyzer" },
    {
      property: "og:description",
      content:
        "Upload your resume and get an ATS score, AI feedback, and improvement tips — instantly.",
    },
    {
      property: "og:image",
      content:
        "https://rayulumukku.com/projects/ai-resume-analyzer/images/resume_01.png",
    },
    /* Twitter */
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Rubric — AI Resume Analyzer" },
    {
      name: "twitter:description",
      content:
        "Upload your resume and get an ATS score, AI feedback, and improvement tips — instantly.",
    },
    { name: "twitter:image", content: "https://rayulumukku.com/projects/ai-resume-analyzer/images/resume_01.png" },
    { name: "twitter:creator", content: "@rayulumukku" },
  ];
}

const features = [
  {
    icon: Target,
    label: "ATS Score",
    desc: "See how well you pass applicant tracking filters",
  },
  {
    icon: Bot,
    label: "AI Feedback",
    desc: "Detailed, actionable improvement suggestions",
  },
  {
    icon: BarChart3,
    label: "Job Match",
    desc: "Compare your resume against any job description",
  },
];

const mockBars = [
  { label: "ATS Compatibility", pct: 92 },
  { label: "Content Quality", pct: 85 },
  { label: "Structure", pct: 78 },
];

export default function Home() {
  const { auth, kv } = usePuterStore();
  const { colors } = useTheme();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loadingResumes, setLoadingResumes] = useState(false);

  useEffect(() => {
    if (!auth.isAuthenticated) navigate("/auth?next=/");
  }, [auth.isAuthenticated]);

  useEffect(() => {
    const loadResumes = async () => {
      setLoadingResumes(true);
      const items = (await kv.list("resume:*", true)) as KVItem[];
      setResumes(items?.map((r) => JSON.parse(r.value) as Resume) || []);
      setLoadingResumes(false);
    };
    loadResumes();
  }, []);

  const isEmpty = !loadingResumes && resumes.length === 0;
  const hasItems = !loadingResumes && resumes.length > 0;

  return (
    <div className="flex-1 bg-surface-page flex flex-col">
      <Navbar />

      {/* Loading */}
      {loadingResumes && (
        <div className="flex-1 flex items-center justify-center px-4">
          <ScanLoader
            title="Loading your resumes"
            subtitle="Retrieving your saved evaluations"
          />
        </div>
      )}

      {/* Empty state — balanced responsive split hero */}
      {isEmpty && (
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 flex items-center">
          <section className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left — text + CTA + feature cards */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <h1 className="text-3xl sm:text-5xl font-semibold text-dark-300 leading-tight mb-4 max-w-xl">
                Track your applications &amp; resume ratings
              </h1>

              <p className="text-brand-gray text-base sm:text-lg leading-relaxed mb-6 max-w-lg">
                Upload your resume to get an ATS compatibility score, keyword
                review, and tailored improvement suggestions
              </p>

              <Link
                to="/upload"
                id="hero-upload-btn"
                className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-hover text-white font-semibold px-6 py-3 rounded-lg w-full sm:w-fit text-sm sm:text-base transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/40 focus-visible:ring-offset-2 active:scale-[0.98]"
              >
                <Upload className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                Upload Your First Resume
              </Link>

              {/* Feature cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 w-full">
                {features.map((f) => (
                  <div
                    key={f.label}
                    className="flex flex-col gap-2 bg-surface-card border border-border-default rounded-xl p-4 shadow-xs"
                  >
                    <f.icon
                      className="w-4 h-4 shrink-0"
                      strokeWidth={1.5}
                      style={{ color: colors.text.secondary }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-dark-300 text-sm font-semibold">{f.label}</p>
                      <p className="text-brand-gray text-xs leading-relaxed mt-1">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — dark preview panel */}
            <div className="lg:col-span-5">
              <div
                className="w-full rounded-2xl p-6 sm:p-8 border"
                style={{
                  backgroundColor: colors.brand.dark,
                  borderColor: colors.border.dark,
                }}
              >
                <p className="text-brand-on-dark-muted text-xs font-medium mb-4">
                  Sample report preview
                </p>

                <div
                  className="rounded-xl p-5 sm:p-6 border mb-4"
                  style={{
                    backgroundColor: colors.brand.darkElevated,
                    borderColor: colors.border.dark,
                  }}
                >
                  <p className="text-brand-on-dark-muted text-xs font-medium mb-2">
                    Overall score
                  </p>
                  <div className="flex items-end gap-2 mb-6 tabular-nums">
                    <span
                      className="text-5xl sm:text-6xl font-semibold leading-none"
                      style={{
                        fontFamily: "var(--font-display)",
                        color: colors.brand.primary,
                      }}
                    >
                      87
                    </span>
                    <span className="text-brand-on-dark-muted text-xl sm:text-2xl mb-1">
                      /100
                    </span>
                  </div>

                  <div className="space-y-3">
                    {mockBars.map((b) => (
                      <div key={b.label}>
                        <div className="flex justify-between text-xs text-brand-on-dark-muted mb-2">
                          <span>{b.label}</span>
                          <span className="text-white font-medium tabular-nums">
                            {b.pct}%
                          </span>
                        </div>
                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                            style={{
                              width: `${b.pct}%`,
                              backgroundColor: colors.brand.primary,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {["Strong keywords", "Clear format", "Add metrics"].map(
                    (t) => (
                      <span
                        key={t}
                        className="text-xs font-medium text-brand-on-dark-muted border rounded-md px-2.5 py-1"
                        style={{ borderColor: colors.border.dark }}
                      >
                        {t}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* Has resumes state */}
      {hasItems && (
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-dark-300">
                Your Resumes
              </h1>
              <p className="text-brand-gray text-sm mt-1 tabular-nums">
                {resumes.length} resume{resumes.length !== 1 ? "s" : ""} uploaded
                — select any card to open the full report
              </p>
            </div>
            <Link
              to="/upload"
              id="add-resume-btn"
              className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-hover text-white text-sm font-semibold px-4 py-2 rounded-lg transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/40 focus-visible:ring-offset-2 active:scale-[0.98] w-full sm:w-auto shrink-0"
            >
              <Plus className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              New Resume
            </Link>
          </div>

          <div className="h-px w-full bg-border-default mb-8" />

          <div className="resumes-section">
            {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
            ))}
          </div>
        </main>
      )}
    </div>
  );
}
