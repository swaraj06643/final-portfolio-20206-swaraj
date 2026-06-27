"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ListItemReveal, SectionReveal } from "@/components/SectionReveal";
import { experience } from "@/lib/experience";

const logoSizes = {
  sm: "h-10 w-10",
  md: "h-11 w-11",
  lg: "h-16 w-16",
} as const;

function CompanyLogo({
  logo,
  fallback,
  company,
  size = "md",
}: {
  logo?: string;
  fallback: string;
  company: string;
  size?: keyof typeof logoSizes;
}) {
  const [error, setError] = useState(false);
  const box = logoSizes[size];
  const px = size === "lg" ? 64 : size === "sm" ? 40 : 44;

  if (!logo || error) {
    return (
      <div
        className={`flex ${box} shrink-0 items-center justify-center rounded-sm border border-border bg-surface text-xs font-medium text-muted`}
      >
        {fallback}
      </div>
    );
  }

  return (
    <div
      className={`flex ${box} shrink-0 items-center justify-center overflow-hidden rounded-sm border border-border bg-white p-1 dark:bg-white`}
    >
      <Image
        src={logo}
        alt={company}
        width={px}
        height={px}
        className="h-full w-full object-contain"
        onError={() => setError(true)}
      />
    </div>
  );
}

export function WorkExperience() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-border py-20">
      <SectionReveal>
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="mb-2 text-2xl font-semibold">Work Experience</h2>
          <p className="mb-10 text-lg text-muted">Where I&apos;ve been</p>

          <ul className="divide-y divide-border">
            {experience.map((job, index) => (
              <ListItemReveal
                key={`${job.company}-${job.period}`}
                index={index}
                className="py-8 first:pt-0"
              >
                <div className="flex gap-4">
                  <CompanyLogo
                    logo={job.logo}
                    fallback={job.logoFallback}
                    company={job.company}
                    size={job.logoSize}
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-medium">
                        {job.companyUrl ? (
                          <Link
                            href={job.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {job.company}
                          </Link>
                        ) : (
                          job.company
                        )}
                      </h3>
                      {job.ongoing && (
                        <span className="inline-flex items-center gap-1.5 rounded-sm border border-border px-2 py-0.5 text-xs text-amber-600 dark:text-amber-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                          Ongoing
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-muted">
                      {job.role}
                    </p>
                    <p className="mt-2 text-xs text-muted">
                      Type: {job.type} | Period: {job.period} | Duration:{" "}
                      {job.duration}
                    </p>

                    {job.ongoingProject && (
                      <div className="mt-4 rounded-sm border border-border bg-surface px-3 py-3">
                        <p className="text-xs font-medium uppercase tracking-wide text-muted">
                          Ongoing project
                        </p>
                        <p className="mt-1 text-sm font-medium text-foreground">
                          {job.ongoingProject.name}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {job.ongoingProject.description}
                        </p>

                        {job.ongoingProject.image && job.ongoingProject.githubUrl && (
                          <Link
                            href={job.ongoingProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group mt-3 block max-w-[220px] no-underline hover:no-underline"
                          >
                            <div className="overflow-hidden rounded-sm border border-border transition-colors group-hover:border-muted">
                              <Image
                                src={job.ongoingProject.image}
                                alt={job.ongoingProject.name}
                                width={440}
                                height={248}
                                className="aspect-video w-full object-cover object-top"
                              />
                            </div>
                            <span className="mt-1.5 block text-xs text-muted transition-colors group-hover:text-foreground">
                              View on GitHub ↗
                            </span>
                          </Link>
                        )}
                      </div>
                    )}

                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                      {job.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-x-2 gap-y-1 text-xs text-muted">
                      {job.tags.map((tag, i) => (
                        <span key={tag}>
                          {tag}
                          {i < job.tags.length - 1 && (
                            <span className="ml-2 text-border">·</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ListItemReveal>
            ))}
          </ul>
        </div>
      </SectionReveal>
    </section>
  );
}
