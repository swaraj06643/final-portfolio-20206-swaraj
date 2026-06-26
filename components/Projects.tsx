"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ListItemReveal, SectionReveal } from "@/components/SectionReveal";
import { ProjectPreview } from "@/components/ProjectPreview";
import { projects, type ProjectStatus } from "@/lib/projects";

function StatusPill({ status }: { status: ProjectStatus }) {
  const isLive = status === "Live";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border border-border px-2 py-0.5 text-xs ${
        isLive ? "text-green-600 dark:text-green-400" : "text-amber-600 dark:text-amber-400"
      }`}
    >
      {isLive && (
        <motion.span
          className="inline-block h-1.5 w-1.5 rounded-full bg-green-500"
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
      {status}
    </span>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-border py-20">
      <SectionReveal>
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="mb-2 text-2xl font-semibold">Projects</h2>
          <p className="mb-10 text-lg text-muted">I love building things</p>

          <ul className="divide-y divide-border">
            {projects.map((project, index) => (
              <ListItemReveal
                key={project.name}
                index={index}
                className="-mx-3 px-3 py-6 transition-colors hover:bg-surface"
              >
                <div className="mb-2 flex items-center gap-3">
                  <StatusPill status={project.status} />
                  <span className="text-xs text-muted">{project.year}</span>
                </div>

                <h3 className="mb-2 text-lg font-medium">{project.name}</h3>
                <p className="mb-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                {project.media && (
                  <ProjectPreview media={project.media} title={project.name} />
                )}

                <div className="mb-3 mt-3 flex flex-wrap gap-x-2 gap-y-1 text-xs text-muted">
                  {project.tags.map((tag, i) => (
                    <span key={tag}>
                      {tag}
                      {i < project.tags.length - 1 && (
                        <span className="ml-2 text-border">·</span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 text-sm">
                  {project.liveUrl && (
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground"
                    >
                      Live ↗
                    </Link>
                  )}
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground"
                  >
                    GitHub ↗
                  </Link>
                </div>
              </ListItemReveal>
            ))}
          </ul>
        </div>
      </SectionReveal>
    </section>
  );
}
