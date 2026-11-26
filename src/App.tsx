import { useCallback, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { KadamZone } from './components/KadamZone';
import { AkmeraZone } from './components/AkmeraZone';
import { ProjectArchive } from './components/ProjectArchive';
import { ProjectModal } from './components/ProjectModal';
import { ResumeSection } from './components/ResumeSection';
import { ContactFooter } from './components/ContactFooter';
import { SITE_PROFILE, type PortfolioProject } from './data/portfolioData';

export function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenProject = useCallback(
    (project: PortfolioProject, triggerEl: HTMLButtonElement | null) => {
      lastTriggerRef.current = triggerEl;
      setSelectedProject(project);
    },
    [],
  );

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    lastTriggerRef.current?.focus();
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_PROFILE.email);
      }
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 3200);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 3200);
    }
  }, []);

  return (
    <div className="min-h-dvh bg-[var(--bg-stone)] text-[var(--ink-editorial)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--ink-editorial)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection copiedEmail={copiedEmail} onCopyEmail={handleCopyEmail} />
        <KadamZone />
        <AkmeraZone />
        <ProjectArchive onSelectProject={handleOpenProject} />
        <ResumeSection />
      </main>

      <ContactFooter copiedEmail={copiedEmail} onCopyEmail={handleCopyEmail} />

      <ProjectModal project={selectedProject} onClose={handleCloseProject} />
    </div>
  );
}

export default App;
