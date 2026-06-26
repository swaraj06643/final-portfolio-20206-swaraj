export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: number;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "rag-pipeline-without-framework",
    title: "How I Built a RAG Pipeline Without a Framework",
    description:
      "What I learned shipping AstraDB from scratch without LangChain.",
    date: "2026-05-01",
    readingTime: 6,
    body: [
      "Most RAG tutorials hand you LangChain and call it a day. I wanted to understand what actually happens when a user asks a question — embedding, retrieval, reranking, and generation — without hiding behind abstractions.",
      "Building from scratch forced me to think about chunking strategy, metadata filtering, and when vector search alone isn't enough. The biggest lesson: your retrieval quality matters more than your LLM choice.",
      "I'll walk through the architecture decisions, the bugs that only showed up in production, and what I'd do differently on the next iteration.",
    ],
  },
  {
    slug: "prompt-engineering-is-real-engineering",
    title: "Why Prompt Engineering Is Real Engineering",
    description:
      "Structure, iteration, and evaluation matter more than clever phrasing.",
    date: "2026-04-01",
    readingTime: 5,
    body: [
      "Prompt engineering gets dismissed as 'just writing better sentences.' That's not how it works in production.",
      "Real prompt work looks like software engineering: version control, test suites, evaluation metrics, and rollback plans. You need structured outputs, failure modes, and latency budgets.",
      "The teams shipping reliable AI products treat prompts as code — with reviews, benchmarks, and continuous improvement loops.",
    ],
  },
  {
    slug: "nexora-ai-three-weeks",
    title: "Nexora AI: From Idea to Deployed in 3 Weeks",
    description:
      "The product decisions, tech choices, and things I'd change.",
    date: "2026-03-01",
    readingTime: 7,
    body: [
      "Nexora AI started as a simple question: what if you could vibe-code a full website and walk away with downloadable source code?",
      "Three weeks later, it was live on Render with PDF and resume generation, powered by LLM workflows and a Next.js frontend.",
      "This post covers the MVP scope cuts, the deployment surprises on Render's free tier, and the UX decisions that made the difference between a demo and a product.",
    ],
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getSortedPosts(): Post[] {
  return [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function formatPostDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}
