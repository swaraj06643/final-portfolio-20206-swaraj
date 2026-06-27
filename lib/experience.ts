export type Experience = {
  company: string;
  companyUrl?: string;
  logo?: string;
  logoFallback: string;
  logoSize?: "sm" | "md" | "lg";
  role: string;
  type: string;
  period: string;
  duration: string;
  ongoing?: boolean;
  ongoingProject?: {
    name: string;
    description: string;
    image?: string;
    githubUrl?: string;
    liveUrl?: string;
  };
  bullets: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    company: "MindBrain Innovations Pvt. Ltd., Bhubaneswar",
    companyUrl: "https://mindbrain.co.in",
    logo: "/logos/mindbrain.png",
    logoFallback: "MB",
    role: "AI/ML Engineer",
    type: "Internship",
    period: "Jun 2026 — Present",
    duration: "Ongoing",
    ongoing: true,
    ongoingProject: {
      name: "Podcast Buddy",
      description:
        "AI-powered news-to-podcast platform — fetch news, summarize with Gemini, generate two-host dialogue, and deliver a playable MP3 episode.",
      image: "/projects/podcast-buddy.png",
      githubUrl: "https://github.com/sumandey7684/Podcast-buddy",
    },
    bullets: [
      "Building AI-powered applications with Python, LLMs, and generative AI workflows for real-world product use cases.",
      "Leading development on Podcast Buddy — an ongoing podcast platform with hassle-free, single-click podcast generation on any topic.",
      "Designing end-to-end pipelines that turn user-selected topics into natural, listenable podcast episodes with minimal friction.",
      "Integrating LLM backends with modern frontend applications through REST APIs and production-ready deployment workflows.",
    ],
    tags: ["Python", "LLMs", "Generative AI", "Podcast Buddy", "REST APIs"],
  },
  {
    company: "CTTC Bhubaneswar",
    companyUrl: "https://cttc.gov.in",
    logo: "/logos/cttc.png",
    logoFallback: "CT",
    logoSize: "lg",
    role: "AI/ML Intern",
    type: "Internship",
    period: "Jun 2025 — Aug 2025",
    duration: "2m",
    bullets: [
      "Built and tested ML models for image classification using Python and scikit-learn.",
      "Worked on real-world AI datasets and preprocessing pipelines.",
      "Gained hands-on exposure to supervised learning and model evaluation.",
    ],
    tags: ["Python", "Machine Learning", "scikit-learn", "Jupyter"],
  },
];
