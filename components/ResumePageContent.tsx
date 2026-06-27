"use client";

import Link from "next/link";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionReveal } from "@/components/SectionReveal";
import { ResumeViewer } from "@/components/ResumeViewer";

const documents = [
  {
    id: "resume",
    label: "Resume",
    src: "/resume.pdf",
    downloadName: "Subhasish_Rath_Resume.pdf",
    title: "Subhasish Rath — Resume",
  },
  {
    id: "cover-letter",
    label: "Cover Letter",
    src: "/cover-letter.pdf",
    downloadName: "Subhasish_Rath_Cover_Letter.pdf",
    title: "Subhasish Rath — Cover Letter",
  },
] as const;

export function ResumePageContent() {
  const [active, setActive] = useState<(typeof documents)[number]["id"]>(
    "resume"
  );

  const current = documents.find((doc) => doc.id === active) ?? documents[0];

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <section className="py-20">
          <SectionReveal>
            <div className="mx-auto max-w-3xl px-6">
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h1 className="text-3xl font-semibold">Resume & CV</h1>
                  <p className="mt-1 text-sm text-muted">
                    Full Stack Developer & AI/ML Engineer
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {documents.map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => setActive(doc.id)}
                      className={`rounded-sm border px-3 py-1.5 text-sm transition-colors ${
                        active === doc.id
                          ? "border-foreground bg-surface text-foreground"
                          : "border-border text-muted hover:text-foreground"
                      }`}
                    >
                      {doc.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-4 flex flex-wrap gap-3">
                <Link
                  href={current.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2 text-sm text-foreground no-underline transition-colors hover:bg-surface"
                >
                  Open {current.label} ↗
                </Link>
                <a
                  href={current.src}
                  download={current.downloadName}
                  className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2 text-sm text-foreground no-underline transition-colors hover:bg-surface"
                >
                  Download
                </a>
              </div>

              <ResumeViewer
                key={current.src}
                src={current.src}
                title={current.title}
                downloadName={current.downloadName}
              />

              <p className="mt-4 text-center text-sm text-muted">
                Having trouble?{" "}
                <Link
                  href={current.src}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open the PDF directly
                </Link>
                .
              </p>
            </div>
          </SectionReveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
