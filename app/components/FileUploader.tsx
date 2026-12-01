"use client";

import { AlertCircle, CloudUpload, FileCheck2, X } from "lucide-react";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useTheme } from "~/theme/ThemeContext";
import { formatSize } from "../lib/utils";

interface FileUploaderProps {
  onFileSelect?: (file: File | null) => void;
}

const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20MB

const FileUploader = ({ onFileSelect }: FileUploaderProps) => {
  const { colors } = useTheme();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const nextFile = acceptedFiles[0] || null;
      setSelectedFile(nextFile);
      onFileSelect?.(nextFile);
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive, fileRejections } =
    useDropzone({
      onDrop,
      multiple: false,
      accept: { "application/pdf": [".pdf"] },
      maxSize: MAX_FILE_SIZE,
    });

  const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setSelectedFile(null);
    onFileSelect?.(null);
  };

  const rejectionMessage = fileRejections[0]?.errors[0]?.message;

  return (
    <div className="w-full space-y-2">
      <div
        {...getRootProps({
          className: `w-full rounded-2xl border-2 border-dashed p-6 sm:p-8 text-center cursor-pointer transition-[background-color,border-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/40 ${
            isDragActive
              ? "bg-badge-red border-brand-red"
              : "bg-surface-card border-border-default hover:bg-surface-muted hover:border-brand-red/60"
          }`,
        })}
      >
        <input {...getInputProps({ id: "uploader" })} />

        {selectedFile ? (
          <div
            className="uploader-selected-file text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg border border-border-default bg-surface-card text-dark-200 flex items-center justify-center shrink-0">
                <FileCheck2 className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p
                  className="text-sm font-semibold truncate max-w-[180px] sm:max-w-xs"
                  style={{ color: colors.text.primary }}
                >
                  {selectedFile.name}
                </p>
                <p className="text-xs tabular-nums" style={{ color: colors.text.muted }}>
                  {formatSize(selectedFile.size)}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRemove}
              aria-label="Remove selected file"
              className="p-2 rounded-lg border border-border-default bg-surface-card text-dark-200 cursor-pointer shrink-0 transition-[color,background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-surface-muted hover:text-dark-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/40"
            >
              <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 py-2">
            <div
              className={`w-10 h-10 rounded-lg border flex items-center justify-center mb-1 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isDragActive
                  ? "bg-surface-card border-brand-red text-brand-red"
                  : "bg-surface-subtle border-border-default text-dark-200"
              }`}
            >
              <CloudUpload className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <p className="text-sm sm:text-base" style={{ color: colors.text.secondary }}>
              <span className="font-semibold" style={{ color: colors.text.primary }}>
                {isDragActive ? "Drop your PDF here" : "Click to upload"}
              </span>{" "}
              {!isDragActive && "or drag and drop"}
            </p>
            <p className="text-xs sm:text-sm tabular-nums" style={{ color: colors.text.muted }}>
              PDF only (max {formatSize(MAX_FILE_SIZE)})
            </p>
          </div>
        )}
      </div>

      {rejectionMessage && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg border px-4 py-3 text-xs sm:text-sm font-medium"
          style={{
            backgroundColor: colors.badge.redBg,
            borderColor: colors.badge.redBorder,
            color: colors.badge.redText,
          }}
        >
          <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span>{rejectionMessage}</span>
        </div>
      )}
    </div>
  );
};

export default FileUploader;
