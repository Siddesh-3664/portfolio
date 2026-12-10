import { useState, useEffect } from 'react';
import BackgroundCanvas from './components/BackgroundCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import Milestones from './components/Milestones';
import About from './components/About';
import Experience from './components/Experience';
import CaseStudies from './components/CaseStudies';
import Simulator from './components/Simulator';
import ArchitectureGraph from './components/ArchitectureGraph';
import Systems from './components/Systems';
import Skills from './components/Skills';
import Terminal from './components/Terminal';
import AILab from './components/AILab';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import RecruiterModal from './components/RecruiterModal';
import Chatbot from './components/Chatbot';
import useScrollSpy from './hooks/useScrollSpy';
import { playClickSound, playSuccessSound } from './utils/soundFx';

const SECTION_IDS = [
  'hero',
  'about',
  'experience',
  'case-studies',
  'simulators',
  'architecture-hub',
  'systems',
  'skills',
  'terminal',
  'ai-lab',
  'education',
  'contact',
];

export default function App() {
  const activeSection = useScrollSpy(SECTION_IDS);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [recruiterModalOpen, setRecruiterModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handlePaletteShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', handlePaletteShortcut);
    return () => window.removeEventListener('keydown', handlePaletteShortcut);
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash.length <= 1) return undefined;

    const timer = window.setTimeout(() => {
      try {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - 78;
          window.scrollTo(0, top);
        }
      } catch {
        // Ignore malformed hash fragments.
      }
    }, 350);

    return () => window.clearTimeout(timer);
  }, []);

  const showToast = (msg) => {
    playSuccessSound();
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3000);
  };

  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: 'var(--bg-carbon)' }}>
      {/* Dynamic Celestial Particle & Glowing Aurora Canvas */}
      <BackgroundCanvas />

      {/* Navigation Header with Live Ping & Cyber Theme Switcher */}
      <Navbar
        activeSection={activeSection}
        onOpenPalette={() => { playClickSound(); setPaletteOpen(true); }}
        onOpenRecruiterModal={() => { playClickSound(); setRecruiterModalOpen(true); }}
      />

      {/* Main Content Sections */}
      <main style={{ position: 'relative', zIndex: 10 }}>
        <Hero />
        <MarqueeTicker />
        <Milestones />
        <About />
        <Experience />
        <CaseStudies />
        <Simulator />
        <ArchitectureGraph />
        <Systems />
        <Skills />
        <Terminal />
        <AILab />
        <Education />
        <Contact onShowToast={showToast} />
      </main>

      {/* Clean Unobstructed Footer */}
      <Footer />

      {/* Global Command Palette (Ctrl+K) */}
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />

      {/* Recruiter & Hiring Manager Quick Summary Modal */}
      <RecruiterModal
        isOpen={recruiterModalOpen}
        onClose={() => setRecruiterModalOpen(false)}
      />

      {/* Floating Interactive AI Chatbot Assistant */}
      <Chatbot />

      {/* Back To Top Floating Action */}
      <button
        className={`back-to-top ${showBackToTop ? 'show' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to Top"
      >
        <i className="fa-solid fa-arrow-up" style={{ fontSize: '0.85rem' }} />
      </button>

      {/* Toast Notification */}
      <div className={`toast ${toastVisible ? 'show' : ''}`} role="status">
        <i className="fa-solid fa-circle-check" style={{ color: 'var(--accent-emerald)', fontSize: '0.9rem' }} />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}
