import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { GitHubActivity } from "@/components/GitHubActivity";
import { WorkExperience } from "@/components/WorkExperience";
import { Writing } from "@/components/Writing";
import { Certifications } from "@/components/Certifications";
import { SayHi } from "@/components/SayHi";
import { Quote } from "@/components/Quote";
import { VisitorCounter } from "@/components/VisitorCounter";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Hero />
        <Projects />
        <GitHubActivity username="swaraj06643" />
        <WorkExperience />
        <Writing />
        <Certifications />
        <SayHi />
        <Quote />
        <VisitorCounter />
      </main>
      <Footer />
    </>
  );
}
