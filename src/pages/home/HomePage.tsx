import { AboutSummarySection } from './AboutSummarySection';
import { AcademySection } from './AcademySection';
import { CaseStudiesSection } from './CaseStudiesSection';
import { ExperienceSection } from './ExperienceSection';
import { FinalCtaSection } from './FinalCtaSection';
import { HeroSection } from './HeroSection';
import { MethodSection } from './MethodSection';
import { ThreeFrontsSection } from './ThreeFrontsSection';
import { WarningSignsSection } from './WarningSignsSection';
import { WhyWolflowerSection } from './WhyWolflowerSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WarningSignsSection />
      <ThreeFrontsSection />
      <MethodSection />
      <WhyWolflowerSection />
      <ExperienceSection />
      <CaseStudiesSection />
      <AcademySection />
      <AboutSummarySection />
      <FinalCtaSection />
    </>
  );
}
