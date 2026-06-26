"use client";

import Link from "next/link";
import { useState } from "react";
import { SectionReveal } from "@/components/SectionReveal";
import { social } from "@/lib/social";

function Question({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-medium text-muted">{children}</p>
  );
}

function Answer({ children }: { children: React.ReactNode }) {
  return <p className="text-foreground">{children}</p>;
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href={`mailto:${social.email}`} className="text-foreground">
        {social.email}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="rounded-sm border border-border px-2 py-0.5 text-xs text-muted transition-colors hover:text-foreground"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}

export function SayHi() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-border py-20">
      <SectionReveal>
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="mb-2 text-2xl font-semibold">Say hi</h2>
          <p className="mb-10 text-lg text-muted">
            Let&apos;s connect and build something
          </p>

          <div className="space-y-6 text-sm leading-relaxed">
            <Question>Hey, can I reach out?</Question>
            <Answer>Of course.</Answer>

            <Question>Even if it&apos;s just to say hi?</Question>
            <Answer>Especially if it&apos;s just to say hi.</Answer>

            <Question>Nice. What&apos;s the best way?</Question>
            <Answer>Email is usually the easiest.</Answer>
            <CopyEmailButton />

            <Question>What should I write?</Question>
            <Answer>
              Anything — a project idea, a collab, a question, or just a hello.
            </Answer>

            <Question>And if I don&apos;t feel like writing an email?</Question>
            <Answer>
              That&apos;s fine. Book a free call directly on my calendar.
            </Answer>
            <p>
              <Link
                href={social.cal}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground"
              >
                Book a Call →
              </Link>
            </p>

            <Question>Where else can I find you?</Question>
            <Answer>I share things occasionally online.</Answer>
            <div className="flex flex-wrap gap-4">
              <Link
                href={social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground"
              >
                Twitter/X →
              </Link>
              <Link
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground"
              >
                LinkedIn →
              </Link>
            </div>

            <Question>Sounds good.</Question>
            <Answer>
              Looking forward to it. Big idea or simple hello — I&apos;m here.
            </Answer>

            <p className="pt-2 text-muted">peace and love)</p>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
