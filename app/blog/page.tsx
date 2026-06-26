import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionReveal } from "@/components/SectionReveal";
import { formatPostDate, getSortedPosts } from "@/lib/posts";

export const metadata = {
  title: "Writing — Subhasish Rath",
  description: "Blog posts and notes on AI, full stack development, and product building.",
};

export default function BlogPage() {
  const posts = getSortedPosts();

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <section className="py-20">
          <SectionReveal>
            <div className="mx-auto max-w-2xl px-6">
              <h1 className="mb-2 text-3xl font-semibold">Writing</h1>
              <p className="mb-10 text-lg text-muted">Sharing what I learn</p>

              <ul className="space-y-8">
                {posts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group block no-underline hover:no-underline"
                    >
                      <h2 className="mb-1 text-lg font-medium text-foreground group-hover:text-accent">
                        {post.title}
                      </h2>
                      <p className="mb-2 text-sm text-muted">{post.description}</p>
                      <p className="text-xs italic text-muted">
                        {formatPostDate(post.date)} · ~{post.readingTime} min read
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </SectionReveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
