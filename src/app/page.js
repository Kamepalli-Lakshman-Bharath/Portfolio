import { ScrollProgressBar } from "@/components/ui/MotionPrimitives";
import HeroSection from "@/components/sections/HeroSection";
import SnapshotsSection from "@/components/sections/SnapshotsSection";
import ExperienceSkillsSection from "@/components/sections/ExperienceSkillsSection";
import EducationCertificatesSection from "@/components/sections/EducationCertificatesSection";
import AboutContactSection from "@/components/sections/AboutContactSection";

export default function Home() {
  return (
    <>
      <div className="studio-backdrop" aria-hidden="true" />
      <ScrollProgressBar />
      <main>
        <HeroSection />
        <SnapshotsSection />
        <ExperienceSkillsSection />
        <EducationCertificatesSection />
        <AboutContactSection />
      </main>
    </>
  );
}
