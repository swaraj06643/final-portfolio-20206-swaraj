import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { social } from "@/lib/social";

const footerLinks = [
  { href: social.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: social.github, label: "GitHub", icon: Github },
  { href: `mailto:${social.email}`, label: "Gmail", icon: Mail },
];

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-2xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          © 2026 Subhasish Rath. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          {footerLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-accent no-underline hover:no-underline"
              aria-label={label}
            >
              <Icon size={18} />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
