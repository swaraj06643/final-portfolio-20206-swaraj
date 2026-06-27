"use client";

import Image from "next/image";
import Link from "next/link";
import { Github, Instagram, Linkedin, Mail, Twitter } from "lucide-react";
import { SectionReveal } from "@/components/SectionReveal";
import { site, social, creator } from "@/lib/social";

const socialLinks = [
  { href: social.twitter, label: "Twitter", icon: Twitter },
  { href: social.github, label: "GitHub", icon: Github },
  { href: social.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: social.instagram, label: "Instagram", icon: Instagram },
  { href: `mailto:${social.email}`, label: "Email", icon: Mail },
];

export function Hero() {
  return (
    <section id="about" className="scroll-mt-20 py-20">
      <SectionReveal>
        <div className="mx-auto max-w-2xl px-6">
          <Image
            src="/profile.png"
            alt="Subhasish Rath"
            width={72}
            height={72}
            className="mb-6 h-[72px] w-[72px] rounded-full object-cover object-[center_18%] ring-1 ring-border"
            priority
          />

          <h1 className="mb-3 text-3xl font-semibold tracking-tight">
            Subhasish Rath
          </h1>

          <p className="mb-2 inline-block rounded-sm border border-border bg-surface px-2 py-0.5 text-sm text-muted">
            {site.role}
          </p>

          <p className="mt-4 text-sm text-muted">
            at{" "}
            <Link
              href={social.trident}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground"
            >
              {site.university}
            </Link>
          </p>

          <p className="mt-2 text-sm text-muted">
            Email:{" "}
            <a href={`mailto:${social.email}`} className="text-muted">
              {social.email}
            </a>
            <span className="mx-2 text-border">·</span>
            <Link href="/resume" className="text-muted hover:text-accent">
              Resume ↗
            </Link>
          </p>

          <div className="mt-6 flex items-center gap-4">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted transition-colors hover:text-accent no-underline hover:no-underline"
                aria-label={label}
              >
                <Icon size={20} />
              </Link>
            ))}
          </div>

          <p className="mt-3 text-xs text-muted">
            Content creator{" "}
            <Link
              href={social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-accent"
            >
              @{creator.handle}
            </Link>
            {" · "}
            {creator.followers} followers · {creator.viewsLastMonth} views last
            month
          </p>

          <div className="mt-8 space-y-4 text-sm leading-relaxed text-foreground">
            <p>
              Full stack developer and AI product builder focused on shipping
              clean, reliable systems. I work with LLMs, RAG pipelines, and
              agentic workflows — building things that feel natural to use, not
              just impressive in demos.
            </p>
            <p>
              Currently a third-year B.Tech CS student at Trident Academy of
              Technology, Bhubaneswar (CGPA 8.12). I care about latency,
              conversational UX, and end-to-end product ownership. Always
              learning, always improving, always shipping.
            </p>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
