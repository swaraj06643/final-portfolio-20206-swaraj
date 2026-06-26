import Link from "next/link";
import { ListItemReveal, SectionReveal } from "@/components/SectionReveal";
import { formatPostDate, getSortedPosts } from "@/lib/posts";

export function Writing() {
  const posts = getSortedPosts();

  return (
    <section className="border-t border-border py-20">
      <SectionReveal>
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="mb-2 text-2xl font-semibold">Writing</h2>
          <p className="mb-10 text-lg text-muted">Sharing what I learn</p>

          <ul className="space-y-6">
            {posts.map((post, index) => (
              <ListItemReveal key={post.slug} index={index}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block no-underline hover:no-underline"
                >
                  <p className="text-sm leading-relaxed">
                    <span className="font-medium text-foreground group-hover:text-accent">
                      {post.title}
                    </span>
                    <span className="text-muted"> — {post.description} — </span>
                    <span className="italic text-muted">
                      {formatPostDate(post.date)}
                    </span>
                  </p>
                </Link>
              </ListItemReveal>
            ))}
          </ul>
        </div>
      </SectionReveal>
    </section>
  );
}
