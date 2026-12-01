"use client";

import { Loader2, LogIn, LogOut } from "lucide-react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import BrandLogo from "~/components/BrandLogo";
import { usePuterStore } from "~/lib/puter";

export const meta = () => [
  { title: "Log In — Rubric" },
  {
    name: "description",
    content:
      "Log in to Rubric to access your AI-analyzed resumes, ATS scores, and improvement suggestions.",
  },
  { name: "robots", content: "noindex, nofollow" },
  { property: "og:title", content: "Log In — Rubric" },
  {
    property: "og:description",
    content: "Access your AI resume analysis dashboard on Rubric.",
  },
  { property: "og:type", content: "website" },
];

const Auth = () => {
  const { isLoading, auth } = usePuterStore();
  const location = useLocation();
  const next = location.search.split("next=")[1] || "/";
  const navigate = useNavigate();

  useEffect(() => {
    if (auth.isAuthenticated) navigate(next);
  }, [auth.isAuthenticated, next]);

  return (
    <main className="flex-1 bg-surface-page flex items-center justify-center px-4 py-10 sm:py-14">
      <div className="w-full max-w-md bg-surface-card rounded-2xl border border-border-default shadow-xs p-6 sm:p-8 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]">
        <section className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-3 text-center">
            <BrandLogo size="lg" variant="tile" className="mb-1" />
            <h1 className="text-2xl sm:text-3xl font-semibold text-dark-300">
              Sign in to Rubric
            </h1>
            <h2 className="text-sm sm:text-base font-normal text-brand-gray">
              Sign in with Puter to access your saved resume analyses
            </h2>
          </div>

          <div className="w-full">
            {isLoading ? (
              <button
                type="button"
                disabled
                className="auth-button opacity-85 cursor-wait"
              >
                <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} aria-hidden="true" />
                <span>Signing you in</span>
              </button>
            ) : auth.isAuthenticated ? (
              <button
                type="button"
                className="auth-button"
                onClick={auth.signOut}
              >
                <LogOut className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Log Out</span>
              </button>
            ) : (
              <button
                type="button"
                className="auth-button"
                onClick={auth.signIn}
              >
                <LogIn className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>Log In with Puter</span>
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Auth;
