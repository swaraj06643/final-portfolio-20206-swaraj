import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeColorMeta } from "@/components/ThemeColorMeta";
import { ThemeTransitionProvider } from "@/components/ThemeTransitionProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Subhasish Rath",
  description:
    "Full Stack Developer & AI/ML Engineer. B.Tech CSE @ Trident Academy, Bhubaneswar.",
  keywords: [
    "Subhasish Rath",
    "Full Stack",
    "AI",
    "LLM",
    "Portfolio",
    "Bhubaneswar",
  ],
  openGraph: {
    title: "Subhasish Rath",
    description: "Full Stack Developer & AI/ML Engineer",
    url: "https://subhasishrath.in",
    siteName: "Subhasish Rath",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@subhasishrath",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ThemeColorMeta />
          <ThemeTransitionProvider>{children}</ThemeTransitionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
