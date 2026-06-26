export type ProjectStatus = "Live" | "In progress";

export type ProjectMedia = {
  type: "image" | "video";
  src: string;
};

export type Project = {
  name: string;
  description: string;
  status: ProjectStatus;
  year: number;
  tags: string[];
  liveUrl?: string;
  githubUrl: string;
  media?: ProjectMedia;
};

export const projects: Project[] = [
  {
    name: "Nexora AI",
    description:
      "An AI vibe-coding platform that generates websites, PDFs, and resumes with downloadable source code.",
    status: "Live",
    year: 2025,
    tags: ["AI", "Next.js", "TypeScript", "Vercel"],
    liveUrl: "https://nexora-ai-o5tt.onrender.com",
    githubUrl: "https://github.com/swaraj06643",
    media: { type: "image", src: "/projects/nexora-ai.png" },
  },
  {
    name: "Hirepilot",
    description:
      "A humanized ATS-scored resume generator that helps candidates get hired faster.",
    status: "Live",
    year: 2025,
    tags: ["Resume", "ATS", "AI", "Tailwind"],
    liveUrl: "https://hirepilot-ai.vercel.app",
    githubUrl: "https://github.com/swaraj06643",
    media: { type: "image", src: "/projects/hirepilot.png" },
  },
  {
    name: "Rakshyak App",
    description:
      "An emergency access platform for India — nearest hospital, ambulance, police, and location-aware safety in one tap.",
    status: "Live",
    year: 2024,
    tags: ["Emergency Access", "Safety", "Location Aware", "India"],
    githubUrl: "https://github.com/swaraj06643",
    media: { type: "video", src: "/projects/rakshyak-app.mp4" },
  },
  {
    name: "Mind Forge",
    description:
      "A mental ability and coding practice engine for students from class 6 to B.Tech.",
    status: "In progress",
    year: 2025,
    tags: ["EdTech", "Coding Practice", "Neural Growth"],
    githubUrl: "https://github.com/swaraj06643",
    media: { type: "video", src: "/projects/mind-forge.mp4" },
  },
  {
    name: "Face Score",
    description:
      "Face analysis app with form-factor insights, personalized exercises, and Dual Analysis mode to compare two people side-by-side.",
    status: "Live",
    year: 2025,
    tags: ["Face Analysis", "Score Engine", "Dual Analysis"],
    githubUrl: "https://github.com/swaraj06643",
    media: { type: "video", src: "/projects/face-score.mp4" },
  },
  {
    name: "Local Connect",
    description:
      "Civic reporting platform with one-click issue submission, progress tracking, reward system, and Google ML Kit integration.",
    status: "Live",
    year: 2024,
    tags: ["Dart", "Civic Reports", "Google ML Kit"],
    githubUrl: "https://github.com/swaraj06643",
    media: { type: "video", src: "/projects/local-connect.mp4" },
  },
];
