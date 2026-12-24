import Hero from "@/components/Hero/Hero";
import ProjectsGrid from "@/components/ProjectsGrid/ProjectsGrid";
import ExperienceSection from "@/components/ExperienceSection/ExperienceSection";
import { SkillsTabs } from "@/components/SkillsTabs/SkillsTabs";
import EducationGrid from "@/components/EducationGrid/EducationGrid";
import ContactCTA from "@/components/ContactCTA/ContactCTA";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <ProjectsGrid />
        <ExperienceSection />
        <SkillsTabs />
        <EducationGrid />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
