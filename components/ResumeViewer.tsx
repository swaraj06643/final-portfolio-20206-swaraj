"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FileText, ExternalLink, Download } from "lucide-react";

type ResumeViewerProps = {
  src: string;
  title: string;
  downloadName: string;
};

export function ResumeViewer({ src, title, downloadName }: ResumeViewerProps) {
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile) {
      setUseFallback(true);
    }
  }, []);

  if (useFallback) {
    return (
      <div className="flex flex-col items-center justify-center rounded-sm border border-border bg-surface px-6 py-16 text-center">
        <FileText className="mb-4 h-12 w-12 text-muted" strokeWidth={1.25} />
        <p className="mb-2 text-lg font-medium text-foreground">{title}</p>
        <p className="mb-8 max-w-sm text-sm leading-relaxed text-muted">
          PDF preview works best in a new tab on mobile. Tap below to view or
          download.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-border bg-background px-4 py-2 text-sm text-foreground no-underline transition-colors hover:bg-surface"
          >
            <ExternalLink size={16} />
            Open PDF
          </Link>
          <a
            href={src}
            download={downloadName}
            className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2 text-sm text-foreground no-underline transition-colors hover:bg-surface"
          >
            <Download size={16} />
            Download
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-sm border border-border bg-surface">
      <object
        data={`${src}#view=FitH&toolbar=1`}
        type="application/pdf"
        className="h-[80vh] w-full"
        onError={() => setUseFallback(true)}
      >
        <embed
          src={`${src}#view=FitH`}
          type="application/pdf"
          className="h-[80vh] w-full"
        />
      </object>
    </div>
  );
}
