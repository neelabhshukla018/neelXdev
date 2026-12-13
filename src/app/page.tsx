import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/AboutSection";
import ExperienceSection from "@/components/experience/ExperienceSection";
import SkillSection from "@/components/skills/SkillSection";
import ProjectSection from "@/components/projects/ProjectSection";
import GitHubActivitySection from "@/components/github/GitHubActivitySection";
import LeetCodeActivitySection from "@/components/leetcode/LeetCodeActivitySection";
import CertificateWallSection from "@/components/certificates/CertificateWallSection";
import ContactSection from "@/components/contact/ContactSection";

import GlobalBackground from "@/components/background/GlobalBackground";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Shared Background */}
      <GlobalBackground />

      {/* Content */}
      <div className="relative z-10">
        <Navbar />

        <Hero />

        <About />

        <ExperienceSection />

        <SkillSection />

        <ProjectSection />

        <GitHubActivitySection />

        <LeetCodeActivitySection />

        <CertificateWallSection />

        <ContactSection />
      </div>
    </main>
  );
}
