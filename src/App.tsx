import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ArchitectureBlueprint } from './components/ArchitectureBlueprint';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { SkillsMatrix } from './components/SkillsMatrix';
import { OpenSourceShowcase } from './components/OpenSourceShowcase';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { PrintableResume } from './components/PrintableResume';
import { trackEvent } from './utils/analytics';
import type { DomainId } from './data/resumeData';

export function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeDomain, setActiveDomain] = useState<DomainId>('all');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteTab, setPaletteTab] = useState<'search' | 'terminal'>('search');

  useEffect(() => {
    trackEvent('page_view', window.location.pathname || '/');
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteTab('search');
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openPalette = (initialTab: 'search' | 'terminal' = 'search') => {
    setPaletteTab(initialTab);
    setPaletteOpen(true);
    trackEvent(initialTab === 'terminal' ? 'open_cli' : 'open_palette', `/${initialTab}`);
  };

  const handleSelectDomain = (domain: DomainId) => {
    setActiveDomain(domain);
    trackEvent('recruiter_lens', `/lens/${domain}`);
  };

  return (
    <>
      <div className="screen-only min-h-screen blueprint-grid relative">
        <Navbar
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode((prev) => !prev)}
          onOpenPalette={openPalette}
        />

        <main>
          <Hero
            onOpenTerminal={() => openPalette('terminal')}
            onSelectDomain={handleSelectDomain}
          />
          <ArchitectureBlueprint />
          <ExperienceTimeline
            activeDomain={activeDomain}
            onSelectDomain={handleSelectDomain}
          />
          <SkillsMatrix
            activeDomain={activeDomain}
            onSelectDomain={handleSelectDomain}
          />
          <OpenSourceShowcase />
        </main>

        <Footer />

        <CommandPalette
          isOpen={paletteOpen}
          initialTab={paletteTab}
          darkMode={darkMode}
          onClose={() => setPaletteOpen(false)}
          onToggleTheme={() => setDarkMode((prev) => !prev)}
          onSelectDomain={handleSelectDomain}
        />
      </div>

      <PrintableResume />
    </>
  );
}

export default App;
