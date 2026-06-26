import { SectionReveal } from "@/components/SectionReveal";

export function Quote() {
  return (
    <section className="border-t border-border py-16">
      <SectionReveal>
        <div className="mx-auto max-w-2xl px-6">
          {/* TODO: replace with Subhasish's favorite quote */}
          <blockquote className="border-l-2 border-accent pl-4 italic text-muted">
            &ldquo;The expert in anything was once a beginner.&rdquo;
          </blockquote>
        </div>
      </SectionReveal>
    </section>
  );
}
