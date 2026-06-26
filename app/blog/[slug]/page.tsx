import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionReveal } from "@/components/SectionReveal";
import {
  formatPostDate,
  getPostBySlug,
  posts,
} from "@/lib/posts";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  return {
    title: `${post.title} — Subhasish Rath`,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <article className="py-20">
          <SectionReveal>
            <div className="mx-auto max-w-2xl px-6">
              <Link
                href="/blog"
                className="mb-8 inline-block text-sm text-muted no-underline hover:text-foreground"
              >
                ← Back to writing
              </Link>

              <h1 className="mb-4 text-3xl font-semibold leading-tight">
                {post.title}
              </h1>

              <p className="mb-10 text-sm text-muted">
                {formatPostDate(post.date)} · ~{post.readingTime} min read
              </p>

              <div className="space-y-4 text-sm leading-relaxed text-foreground">
                {post.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </div>
          </SectionReveal>
        </article>
      </main>
      <Footer />
    </>
  );
}
