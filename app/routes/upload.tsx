"use client";

import {
  AlignLeft,
  FileSearch,
  FileText,
  Key,
  TrendingUp,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router";
import FileUploader from "~/components/FileUploader";
import Navbar from "~/components/Navbar";
import ScanLoader from "~/components/ScanLoader";
import { convertPdfToImage } from "~/lib/pdf2img";
import { usePuterStore } from "~/lib/puter";
import { generateUUID } from "~/lib/utils";
import { THEME_COLORS } from "~/theme/colors";
import { useTheme } from "~/theme/ThemeContext";
import { prepareInstructions } from "../../constants";

export const links = () => [
  {
    rel: "canonical",
    href: "https://rayulumukku.com/projects/ai-resume-analyzer/upload",
  },
];

export const meta = () => [
  { name: "robots", content: "index, follow" },
  { title: "Upload Resume — Rubric" },
  {
    name: "description",
    content:
      "Upload your resume PDF and let AI analyze it for ATS compatibility, keyword gaps, and provide tailored improvement suggestions.",
  },
  { name: "author", content: "Rayulu Mukku" },
  { name: "theme-color", content: THEME_COLORS.brand.primary },
  /* OG */
  { property: "og:site_name", content: "Rubric" },
  { property: "og:type", content: "website" },
  {
    property: "og:url",
    content: "https://rayulumukku.com/projects/ai-resume-analyzer/upload",
  },
  { property: "og:title", content: "Upload Resume — Rubric" },
  {
    property: "og:description",
    content:
      "Get your resume analyzed by AI. ATS score, keyword gaps, and improvement tips in seconds.",
  },
  {
    property: "og:image",
    content:
      "https://rayulumukku.com/projects/ai-resume-analyzer/images/resume_01.png",
  },
  /* Twitter */
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: "Upload Resume — Rubric" },
  {
    name: "twitter:description",
    content:
      "Get your resume analyzed by AI. ATS score, keyword gaps, and improvement tips in seconds.",
  },
  {
    name: "twitter:image",
    content:
      "https://rayulumukku.com/projects/ai-resume-analyzer/images/resume_01.png",
  },
  { name: "twitter:creator", content: "@rayulumukku" },
];

const tips = [
  {
    icon: FileText,
    title: "Use a clean layout",
    body: "Single column, clear sections, no tables or graphics that confuse ATS",
  },
  {
    icon: Key,
    title: "Include keywords",
    body: "Mirror the exact phrases from the job description so ATS matches reliably",
  },
  {
    icon: AlignLeft,
    title: "Keep it to 1–2 pages",
    body: "Stay concise and focus on experience relevant to the target role",
  },
  {
    icon: TrendingUp,
    title: "Quantify achievements",
    body: 'Use concrete figures like "Improved load time by 40%" instead of vague claims',
  },
];

const steps = ["Upload PDF", "Fill Details", "Analyze"];

const Upload = () => {
  const { fs, ai, kv } = usePuterStore();
  const { colors } = useTheme();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusText, setStatusText] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const handleFileSelect = (file: File | null) => setFile(file);

  const handleAnalyze = async ({
    companyName,
    jobTitle,
    jobDescription,
    file,
  }: {
    companyName: string;
    jobTitle: string;
    jobDescription: string;
    file: File;
  }) => {
    setIsProcessing(true);

    setStatusText("Uploading the file...");
    const uploadedFile = await fs.upload([file]);
    if (!uploadedFile) return setStatusText("Error: Failed to upload file");

    setStatusText("Converting to image...");
    const imageFile = await convertPdfToImage(file);
    if (!imageFile.file)
      return setStatusText("Error: Failed to convert PDF to image");

    setStatusText("Uploading the image...");
    const uploadedImage = await fs.upload([imageFile.file]);
    if (!uploadedImage) return setStatusText("Error: Failed to upload image");

    setStatusText("Preparing data...");
    const uuid = generateUUID();
    const data = {
      id: uuid,
      resumePath: uploadedFile.path,
      imagePath: uploadedImage.path,
      companyName,
      jobTitle,
      jobDescription,
      feedback: "",
    };
    await kv.set(`resume:${uuid}`, JSON.stringify(data));

    setStatusText("Analyzing with AI...");
    const feedback = await ai.feedback(
      uploadedFile.path,
      prepareInstructions({ jobTitle, jobDescription })
    );
    if (!feedback) return setStatusText("Error: Failed to analyze resume");

    const feedbackText =
      typeof feedback.message.content === "string"
        ? feedback.message.content
        : feedback.message.content[0].text;

    data.feedback = JSON.parse(feedbackText);
    await kv.set(`resume:${uuid}`, JSON.stringify(data));
    setStatusText("Analysis complete, redirecting...");
    navigate(`/resume/${uuid}`);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget.closest("form");
    if (!form || !file) return;
    const fd = new FormData(form);
    handleAnalyze({
      companyName: fd.get("company-name") as string,
      jobTitle: fd.get("job-title") as string,
      jobDescription: fd.get("job-description") as string,
      file,
    });
  };

  return (
    <div className="flex-1 bg-surface-page flex flex-col">
      <Navbar />

      {/* Processing overlay */}
      {isProcessing && (
        <main className="flex-1 flex flex-col items-center justify-center gap-6 px-4 py-12">
          <ScanLoader
            title={statusText || "Analyzing your resume"}
            subtitle="This may take a moment"
          />

          <div className="flex flex-wrap items-center justify-center gap-3 px-4">
            {steps.map((s, i) => {
              const isCompletedOrCurrent =
                statusText.toLowerCase().includes("analyzing") ||
                statusText.toLowerCase().includes("complete")
                  ? true
                  : i < 2;
              return (
                <div key={s} className="flex items-center gap-2 sm:gap-3">
                  <div
                    className="flex items-center justify-center w-7 h-7 rounded-full text-xs font-semibold tabular-nums transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      backgroundColor: isCompletedOrCurrent
                        ? colors.brand.primary
                        : colors.surface.track,
                      color: isCompletedOrCurrent
                        ? colors.text.onDark
                        : colors.text.muted,
                    }}
                  >
                    {i + 1}
                  </div>
                  <span
                    className="text-xs sm:text-sm font-medium"
                    style={{
                      color: isCompletedOrCurrent
                        ? colors.text.primary
                        : colors.text.muted,
                    }}
                  >
                    {s}
                  </span>
                  {i < steps.length - 1 && (
                    <div
                      className="hidden sm:block w-8 h-px"
                      style={{ backgroundColor: colors.border.default }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </main>
      )}

      {/* Centered responsive form + tips layout */}
      {!isProcessing && (
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
            {/* LEFT — Form card */}
            <section className="bg-surface-card rounded-2xl border border-border-default p-5 sm:p-8 shadow-xs">
              <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl font-semibold text-dark-300 leading-tight">
                  Analyze Your Resume
                </h1>
                <p className="text-brand-gray mt-2 text-sm sm:text-base">
                  Fill in the job details and upload your PDF to get a
                  structured review
                </p>
              </div>

              <form
                id="upload-form"
                onSubmit={handleSubmit}
                className="flex flex-col gap-5 w-full"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                  <div className="form-div">
                    <label htmlFor="company-name">Company Name</label>
                    <input
                      type="text"
                      name="company-name"
                      placeholder="e.g. Google"
                      id="company-name"
                    />
                  </div>
                  <div className="form-div">
                    <label htmlFor="job-title">Job Title</label>
                    <input
                      type="text"
                      name="job-title"
                      placeholder="e.g. Frontend Engineer"
                      id="job-title"
                    />
                  </div>
                </div>

                <div className="form-div">
                  <label htmlFor="job-description">Job Description</label>
                  <textarea
                    rows={5}
                    name="job-description"
                    placeholder="Paste the job description here"
                    id="job-description"
                  />
                </div>

                <div className="form-div">
                  <label htmlFor="uploader">Resume PDF</label>
                  <FileUploader onFileSelect={handleFileSelect} />
                </div>

                <button
                  id="analyze-btn"
                  className="mt-1 w-full bg-brand-red hover:bg-brand-red-hover text-white font-semibold py-3 px-6 rounded-lg text-sm sm:text-base transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/40 focus-visible:ring-offset-2 active:scale-[0.98]"
                  type="submit"
                >
                  <FileSearch className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  Analyze Resume
                </button>
              </form>
            </section>

            {/* RIGHT — Tips & info sidebar */}
            <aside
              aria-label="Resume optimization tips"
              className="w-full rounded-2xl p-6 sm:p-7 border"
              style={{
                backgroundColor: colors.brand.dark,
                borderColor: colors.border.dark,
              }}
            >
              <p className="text-brand-on-dark-muted text-xs font-medium mb-6">
                Tips for a strong resume
              </p>

              <div className="flex flex-col gap-5">
                {tips.map((t) => (
                  <div key={t.title} className="flex gap-3 items-start">
                    <t.icon
                      className="w-4 h-4 text-brand-on-dark-muted mt-0.5 shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-white text-sm font-medium mb-1">
                        {t.title}
                      </p>
                      <p className="text-brand-on-dark-muted text-xs leading-relaxed">
                        {t.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="my-6 h-px w-full bg-white/10" />

              <div className="grid grid-cols-3 gap-3">
                {[
                  ["4", "Scoring axes"],
                  ["20 MB", "Max PDF size"],
                  ["ATS", "Filter check"],
                ].map(([val, lbl]) => (
                  <div key={lbl} className="text-center">
                    <p
                      className="text-lg sm:text-xl font-semibold text-white tabular-nums"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {val}
                    </p>
                    <p className="text-brand-on-dark-muted text-xs mt-1">
                      {lbl}
                    </p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </main>
      )}
    </div>
  );
};

export default Upload;
