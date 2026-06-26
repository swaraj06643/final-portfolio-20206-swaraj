"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { MediaLightbox } from "@/components/MediaLightbox";
import type { ProjectMedia } from "@/lib/projects";

type ProjectPreviewProps = {
  media: ProjectMedia;
  title: string;
};

export function ProjectPreview({ media, title }: ProjectPreviewProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group mt-3 block max-w-[220px] text-left"
        aria-label={`View demo for ${title}`}
      >
        <div className="relative overflow-hidden rounded-sm border border-border bg-surface transition-colors group-hover:border-muted">
          {media.type === "video" ? (
            <>
              <video
                src={`${media.src}#t=0.5`}
                muted
                playsInline
                preload="metadata"
                className="aspect-video w-full object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-background/20 transition-colors group-hover:bg-background/30">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/80">
                  <Play size={14} className="ml-0.5 text-foreground" fill="currentColor" />
                </span>
              </span>
            </>
          ) : (
            <Image
              src={media.src}
              alt={title}
              width={440}
              height={248}
              className="aspect-video w-full object-cover"
            />
          )}
        </div>
        <span className="mt-1.5 block text-xs text-muted transition-colors group-hover:text-foreground">
          View demo
        </span>
      </button>

      <MediaLightbox
        open={open}
        onClose={() => setOpen(false)}
        type={media.type}
        src={media.src}
        alt={title}
      />
    </>
  );
}
