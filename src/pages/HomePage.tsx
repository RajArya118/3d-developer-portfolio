import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AboutSection } from '../components/sections/AboutSection';
import { CertificatesSection } from '../components/sections/CertificatesSection';
import { ContactSection } from '../components/sections/ContactSection';
import { HeroSection } from '../components/sections/HeroSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { TimelineSection } from '../components/sections/TimelineSection';

export function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        const timer = window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 120);
        return () => window.clearTimeout(timer);
      }
    }
    return undefined;
  }, [location.hash]);

  return (
    <main className="relative z-10">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <TimelineSection />
      <CertificatesSection />
      <ContactSection />
    </main>
  );
}
