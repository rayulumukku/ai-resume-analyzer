"use client";

import { ArrowLeft, ExternalLink, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ATS from "~/components/ATS";
import Details from "~/components/Details";
import Navbar from "~/components/Navbar";
import ScanLoader from "~/components/ScanLoader";
import Summary from "~/components/Summary";
import { usePuterStore } from "~/lib/puter";

export const meta = () => [
  { title: "Resume Review — Rubric" },
  {
    name: "description",
    content:
      "View your AI-generated resume analysis — ATS score, keyword analysis, tone, structure, and detailed improvement suggestions.",
  },
  { name: "robots", content: "noindex, nofollow" },
  { property: "og:title", content: "Resume Review — Rubric" },
  {
    property: "og:description",
    content:
      "Your AI resume review: ATS score, keyword analysis, and improvement tips.",
  },
  { property: "og:type", content: "website" },
];

const Resume = () => {
  const { auth, isLoading, fs, kv } = usePuterStore();
  const { id } = useParams();
  const [imageUrl, setImageUrl] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !auth.isAuthenticated)
      navigate(`/auth?next=/resume/${id}`);
  }, [isLoading]);

  useEffect(() => {
    let active = true;
    let pdfObjectUrl = "";
    let imgObjectUrl = "";

    const loadResume = async () => {
      const resume = await kv.get(`resume:${id}`);
      if (!resume || !active) return;

      const data = JSON.parse(resume);

      const resumeBlob = await fs.read(data.resumePath);
      if (!resumeBlob || !active) return;

      const pdfBlob = new Blob([resumeBlob], { type: "application/pdf" });
      pdfObjectUrl = URL.createObjectURL(pdfBlob);
      setResumeUrl(pdfObjectUrl);

      const imageBlob = await fs.read(data.imagePath);
      if (!imageBlob || !active) return;
      imgObjectUrl = URL.createObjectURL(imageBlob);
      setImageUrl(imgObjectUrl);

      setFeedback(data.feedback);
    };

    loadResume();

    return () => {
      active = false;
      if (pdfObjectUrl) URL.revokeObjectURL(pdfObjectUrl);
      if (imgObjectUrl) URL.revokeObjectURL(imgObjectUrl);
    };
  }, [id]);

  return (
    <div className="flex-1 bg-surface-page flex flex-col">
      <Navbar />

      {/* Sub-navigation bar */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-wrap items-center justify-between gap-3">
        <Link to="/" className="back-button">
          <ArrowLeft className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span>Back to Homepage</span>
        </Link>

        {resumeUrl && (
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border-default bg-surface-card hover:bg-surface-muted px-3 py-2 text-sm font-medium text-dark-300 transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/40"
          >
            <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>Open PDF</span>
          </a>
        )}
      </div>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left — Document preview (sticky on desktop only) */}
          <section
            aria-label="Uploaded Resume Preview"
            className="lg:col-span-5 lg:sticky lg:top-20"
          >
            <div className="bg-surface-card rounded-2xl border border-border-default p-3 sm:p-4 shadow-xs">
              {imageUrl && resumeUrl ? (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg overflow-hidden border border-border-default hover:border-brand-red transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/40"
                >
                  <img
                    src={imageUrl}
                    alt="Uploaded resume preview"
                    className="w-full h-auto max-h-[75vh] object-contain bg-surface-subtle"
                  />
                </a>
              ) : (
                <div className="w-full aspect-[3/4] rounded-lg border border-border-default bg-surface-subtle flex flex-col items-center justify-center gap-3 text-brand-gray">
                  <FileText className="w-8 h-8" strokeWidth={1.5} aria-hidden="true" />
                  <span className="text-sm font-medium">
                    Loading document preview
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* Right — Feedback panels */}
          <section
            aria-label="Resume Review Feedback"
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1">
              <h1 className="text-2xl sm:text-3xl font-semibold text-dark-300">
                Resume Review
              </h1>
              <p className="text-sm text-brand-gray">
                Detailed ATS compatibility, section scoring, and actionable
                recommendations
              </p>
            </div>

            {feedback ? (
              <div className="flex flex-col gap-6 animate-in fade-in duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                <Summary feedback={feedback} />
                <ATS
                  score={feedback.ATS.score || 0}
                  suggestions={feedback.ATS.tips || []}
                />
                <Details feedback={feedback} />
              </div>
            ) : (
              <div className="bg-surface-card rounded-2xl border border-border-default p-6 shadow-xs">
                <ScanLoader
                  title="Loading resume feedback"
                  subtitle="Preparing your ATS and section breakdown"
                />
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default Resume;
