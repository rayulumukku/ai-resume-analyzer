"use client";

import {
  AlertTriangle,
  FileText,
  FolderOpen,
  Loader2,
  Trash2,
  UserCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Navbar from "~/components/Navbar";
import { usePuterStore } from "~/lib/puter";
import { useTheme } from "~/theme/ThemeContext";

const WipeApp = () => {
  const { auth, isLoading, error, fs, kv } = usePuterStore();
  const { colors } = useTheme();
  const navigate = useNavigate();
  const [files, setFiles] = useState<FSItem[]>([]);
  const [wiping, setWiping] = useState(false);

  const loadFiles = async () => {
    const files = (await fs.readDir("./")) as FSItem[];
    setFiles(files || []);
  };

  useEffect(() => {
    loadFiles();
  }, []);

  useEffect(() => {
    if (!isLoading && !auth.isAuthenticated) {
      navigate("/auth?next=/wipe");
    }
  }, [isLoading]);

  const handleDelete = async () => {
    setWiping(true);
    try {
      for (const file of files) {
        await fs.delete(file.path);
      }
      await kv.flush();
      await loadFiles();
    } finally {
      setWiping(false);
    }
  };

  return (
    <div className="flex-1 bg-surface-page flex flex-col">
      <Navbar />

      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {isLoading ? (
          <div className="bg-surface-card rounded-2xl border border-border-default p-8 flex flex-col items-center justify-center gap-3 text-center shadow-xs">
            <Loader2
              className="w-6 h-6 animate-spin text-brand-red"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-dark-300">
              Loading account storage
            </p>
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-2xl border p-6 flex items-start gap-3 shadow-xs"
            style={{
              backgroundColor: colors.badge.redBg,
              borderColor: colors.badge.redBorder,
              color: colors.badge.redText,
            }}
          >
            <AlertTriangle className="w-4 h-4 mt-1 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h1 className="text-lg font-semibold" style={{ color: colors.badge.redText }}>
                Storage Error
              </h1>
              <p className="text-sm mt-1">Error {error}</p>
            </div>
          </div>
        ) : (
          <section className="bg-surface-card rounded-2xl border border-border-default p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-semibold text-dark-300">
                  Manage App Data
                </h1>
                <p className="text-sm text-brand-gray mt-1">
                  Review stored files and clear all saved resume evaluations
                </p>
              </div>

              <div className="inline-flex items-center gap-2 rounded-md border border-border-default bg-surface-subtle px-3 py-1.5 text-xs font-medium text-dark-200 self-start sm:self-auto">
                <UserCheck
                  className="w-4 h-4 text-dark-200 shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>
                  Authenticated as:{" "}
                  <strong className="font-semibold text-dark-300">
                    {auth.user?.username || "Guest"}
                  </strong>
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-dark-300">
                  Existing files
                </h2>
                <span className="text-xs font-medium text-brand-gray tabular-nums">
                  {files.length} item{files.length !== 1 ? "s" : ""}
                </span>
              </div>

              {files.length > 0 ? (
                <ul className="space-y-2">
                  {files.map((file) => (
                    <li
                      key={file.id}
                      className="flex items-center gap-3 rounded-lg border border-border-default bg-surface-subtle px-4 py-3 text-sm font-medium text-dark-300"
                    >
                      <FileText
                        className="w-4 h-4 text-dark-200 shrink-0"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="truncate">{file.name}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-lg border border-border-default bg-surface-subtle p-6 flex flex-col items-center justify-center gap-2 text-center text-brand-gray">
                  <FolderOpen className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
                  <p className="text-sm font-medium">
                    No stored files found in your workspace
                  </p>
                </div>
              )}
            </div>

            <div className="pt-2">
              <button
                type="button"
                disabled={wiping}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-hover text-white font-semibold px-6 py-3 rounded-lg text-sm cursor-pointer transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/40 focus-visible:ring-offset-2 active:scale-[0.98] disabled:opacity-70 disabled:cursor-wait"
                onClick={() => handleDelete()}
              >
                {wiping ? (
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Trash2 className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                )}
                <span>{wiping ? "Wiping App Data" : "Wipe App Data"}</span>
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default WipeApp;
