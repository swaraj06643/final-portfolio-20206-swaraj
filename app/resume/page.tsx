import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionReveal } from "@/components/SectionReveal";
import { ResumeViewer } from "@/components/ResumeViewer";

export const metadata = {
  title: "Resume — Subhasish Rath",
  description:
    "Resume of Subhasish Rath — Full Stack Developer & AI/ML Engineer.",
};

export default function ResumePage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <section className="py-20">
          <SectionReveal>
            <div className="mx-auto max-w-3xl px-6">
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="text-3xl font-semibold">Resume</h1>
                  <p className="mt-1 text-sm text-muted">
                    Full Stack Developer & AI/ML Engineer
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2 text-sm text-foreground no-underline transition-colors hover:bg-surface"
                  >
                    Open PDF ↗
                  </Link>
                  <a
                    href="/resume.pdf"
                    download="Subhasish_Rath_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2 text-sm text-foreground no-underline transition-colors hover:bg-surface"
                  >
                    Download
                  </a>
                </div>
              </div>

              <ResumeViewer />

              <p className="mt-4 text-center text-sm text-muted">
                Having trouble?{" "}
                <Link
                  href="/resume.pdf"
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
