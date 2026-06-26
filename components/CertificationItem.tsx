"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MediaLightbox } from "@/components/MediaLightbox";
import type { Certification } from "@/lib/certifications";

export function CertificationItem({ cert }: { cert: Certification }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1 text-sm leading-relaxed">
          <span className="font-medium text-foreground">{cert.name}</span>
          <span className="text-muted">
            {" "}
            — {cert.issuer} — {cert.date}
            {cert.grade ? ` · ${cert.grade}` : ""}
          </span>
          {cert.verifyUrl && (
            <span className="mt-1 block">
              <Link
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted hover:text-accent"
              >
                Verify ↗
              </Link>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="shrink-0 overflow-hidden rounded-sm border border-border transition-colors hover:border-muted"
          aria-label={`View certificate: ${cert.name}`}
        >
          <Image
            src={cert.image}
            alt={cert.name}
            width={56}
            height={40}
            className="h-10 w-14 object-cover object-top"
          />
        </button>
      </div>

      <MediaLightbox
        open={open}
        onClose={() => setOpen(false)}
        type="image"
        src={cert.image}
        alt={cert.name}
      />
    </>
  );
}
