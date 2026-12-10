import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { getTotalCareerExperience } from '../utils/experienceCalculator';
import { playClickSound, toggleSound, isSoundEnabled } from '../utils/soundFx';
import ThemeSwitcher from './ThemeSwitcher';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#case-studies', label: 'Case Studies' },
  { href: '#simulators', label: 'Simulation Lab' },
  { href: '#architecture-hub', label: 'Architecture' },
  { href: '#skills', label: 'Skills' },
  { href: '#terminal', label: 'Terminal' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ activeSection, onOpenPalette, onOpenRecruiterModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [soundOn, setSoundOn] = useState(isSoundEnabled());
  const mobileCloseRef = useRef(null);
  const restoreFocusRef = useRef(null);
  const exp = getTotalCareerExperience();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      restoreFocusRef.current = document.activeElement;
      document.body.style.overflow = 'hidden';
      const timer = window.setTimeout(() => mobileCloseRef.current?.focus(), 60);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = '';
      };
    }

    document.body.style.overflow = '';
    if (restoreFocusRef.current instanceof HTMLElement) {
      restoreFocusRef.current.focus();
      restoreFocusRef.current = null;
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleEscape = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [mobileOpen]);

  const handleToggleSound = () => {
    const newState = toggleSound();
    setSoundOn(newState);
    if (newState) playClickSound();
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          background: scrolled ? 'var(--bg-carbon-90)' : 'rgba(5, 7, 13, 0.85)',
          borderBottom: '1px solid var(--border-subtle)',
          transition: 'all 0.3s ease',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '62px', gap: '0.75rem' }}>
          
          {/* Brand Logo & Cluster Indicator */}
          <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }} onClick={closeMobile}>
            <div style={{
              position: 'relative', width: '34px', height: '34px', borderRadius: '8px',
              background: 'var(--surface-card)', border: '1px solid var(--border-dim)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 800, color: 'var(--accent-emerald)',
            }}>
              SVC
              <span style={{
                position: 'absolute', bottom: '-2px', right: '-2px', width: '9px', height: '9px',
                borderRadius: '50%', background: 'var(--accent-emerald)',
                border: '2px solid var(--bg-carbon)',
              }} className="animate-pulse-dot" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.88rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                Siddesh Chavadi
                <span className="badge-exp" style={{
                  fontSize: '0.58rem', fontFamily: 'var(--font-mono)', padding: '1px 6px',
                  borderRadius: '4px', background: 'var(--accent-emerald-glow)',
                  color: 'var(--accent-emerald)', border: '1px solid rgba(16,185,129,0.25)', fontWeight: 700,
                }} title={exp.liveDurationString}>{exp.totalYearsFormatted} EXP</span>
              </span>
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.58rem', color: 'var(--text-muted)',
                letterSpacing: '0.04em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '5px',
              }}>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--accent-emerald)', display: 'inline-block' }} />
                SOFTWARE SPECIALIST
              </span>
            </div>
          </a>

          {/* Desktop Pill Navigation */}
          <nav className="desktop-nav" style={{
            display: 'none', alignItems: 'center', gap: '2px',
            background: 'rgba(14, 20, 34, 0.85)', padding: '4px 6px', borderRadius: '9999px',
            border: '1px solid var(--border-dim)', backdropFilter: 'blur(12px)',
          }}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => playClickSound()}
                className={`nav-link${activeSection === item.href.slice(1) ? ' active' : ''}`}
                aria-current={activeSection === item.href.slice(1) ? 'page' : undefined}
                style={{
                  padding: '5px 11px', fontSize: '0.74rem', fontFamily: 'var(--font-mono)',
                  borderRadius: '9999px', color: 'var(--text-muted)', transition: 'all 0.2s ease',
                  textDecoration: 'none', whiteSpace: 'nowrap', fontWeight: 500,
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls Group */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
            
            {/* Portfolio availability indicator */}
            <div className="latency-badge" style={{
              display: 'none', alignItems: 'center', gap: '5px',
              padding: '4px 8px', borderRadius: '6px', background: 'var(--surface-dark)',
              border: '1px solid var(--border-dim)', fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--accent-emerald)',
            }} title="Open to software engineering opportunities">
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--accent-emerald)' }} className="animate-pulse-dot" />
              <span>OPEN TO WORK</span>
            </div>

            {/* Cyber Theme Switcher */}
            <div className="theme-switcher-wrapper">
              <ThemeSwitcher />
            </div>

            {/* SFX Audio Toggle Button */}
            <button
              onClick={handleToggleSound}
              className="sound-btn"
              title={soundOn ? 'Sound Effects Enabled (Click to Mute)' : 'Sound Effects Muted (Click to Enable)'}
              aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
              aria-pressed={soundOn}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '4px',
                padding: '5px 8px', borderRadius: '6px',
                background: soundOn ? 'rgba(16, 185, 129, 0.12)' : 'var(--surface-card)',
                border: soundOn ? '1px solid rgba(16, 185, 129, 0.35)' : '1px solid var(--border-dim)',
                color: soundOn ? 'var(--accent-emerald)' : 'var(--text-muted)',
                fontSize: '0.68rem', fontFamily: 'var(--font-mono)', cursor: 'pointer',
              }}
            >
              <i className={`fa-solid ${soundOn ? 'fa-volume-high' : 'fa-volume-xmark'}`} />
            </button>

            {/* Recruiter Quick Brief Button */}
            <button
              onClick={() => { playClickSound(); onOpenRecruiterModal(); }}
              className="recruiter-btn"
              style={{
                display: 'none', alignItems: 'center', gap: '5px',
                padding: '5px 10px', borderRadius: '6px',
                background: 'rgba(6, 182, 212, 0.1)', border: '1px solid rgba(6, 182, 212, 0.35)',
                color: 'var(--accent-cyan)', fontSize: '0.68rem', fontFamily: 'var(--font-mono)',
                fontWeight: 700, cursor: 'pointer',
              }}
              title="Open 30-Second Executive Summary for Hiring Managers"
            >
              <i className="fa-solid fa-briefcase" style={{ fontSize: '0.65rem' }} />
              <span>BRIEF</span>
            </button>

            {/* CMD Palette Trigger */}
            <button
              onClick={onOpenPalette}
              className="cmd-btn"
              style={{
                display: 'none', alignItems: 'center', gap: '6px',
                padding: '5px 10px', borderRadius: '6px',
                background: 'var(--surface-card)', border: '1px solid var(--border-dim)',
                fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)',
                cursor: 'pointer', transition: 'all 0.2s ease',
              }}
              title="Open Command Palette (Ctrl+K)"
            >
              <i className="fa-solid fa-terminal text-emerald" style={{ fontSize: '0.65rem' }} />
              <span>CMD</span>
            </button>

            {/* Contact Button */}
            <a
              href="#contact"
              onClick={() => playClickSound()}
              className="btn-primary"
              style={{ fontSize: '0.72rem', padding: '6px 12px', borderRadius: '6px', minHeight: 'auto' }}
            >
              <i className="fa-regular fa-paper-plane" style={{ fontSize: '0.65rem' }} />
              <span>CONTACT</span>
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => {
                playClickSound();
                setMobileOpen(!mobileOpen);
              }}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="mobile-toggle"
              style={{
                display: 'flex', padding: '8px 10px', color: 'var(--text-muted)',
                background: 'var(--surface-card)', border: '1px solid var(--border-dim)',
                borderRadius: '6px', cursor: 'pointer', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <i className={`fa-solid ${mobileOpen ? 'fa-xmark' : 'fa-bars'}`} style={{ fontSize: '0.95rem' }} />
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Fullscreen Animated Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ paddingTop: '70px' }}
          >
            <button
              ref={mobileCloseRef}
              type="button"
              onClick={() => {
                playClickSound();
                closeMobile();
              }}
              aria-label="Close navigation menu"
              style={{
                position: 'absolute', top: '14px', right: '14px', width: '42px', height: '42px',
                borderRadius: '8px', background: 'var(--surface-card)', border: '1px solid var(--border-dim)',
                color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1rem',
              }}
            >
              <i className="fa-solid fa-xmark" />
            </button>
            <motion.div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', width: '100%', padding: '0 1.5rem' }}>
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={() => {
                    playClickSound();
                    closeMobile();
                  }}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                  style={activeSection === item.href.slice(1) ? { color: 'var(--accent-emerald)', fontWeight: 700, background: 'var(--surface-card)' } : {}}
                >
                  {item.label}
                </motion.a>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_ITEMS.length * 0.04, duration: 0.25 }}
                style={{ marginTop: '1.25rem', width: '100%', maxWidth: '300px', display: 'flex', flexDirection: 'column', gap: '8px' }}
              >
                <button
                  onClick={() => {
                    playClickSound();
                    closeMobile();
                    onOpenRecruiterModal();
                  }}
                  style={{
                    width: '100%', padding: '10px', borderRadius: '8px',
                    background: 'rgba(6, 182, 212, 0.15)', border: '1px solid var(--accent-cyan)',
                    color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer',
                  }}
                >
                  💼 RECRUITER 30-SEC BRIEF
                </button>
                <a
                  href="#contact"
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: '0.8rem' }}
                  onClick={() => {
                    playClickSound();
                    closeMobile();
                  }}
                >
                  <i className="fa-regular fa-paper-plane" /> GET IN TOUCH
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .badge-exp { display: none !important; }
        .desktop-nav { display: none !important; }
        .cmd-btn { display: none !important; }
        .recruiter-btn { display: none !important; }
        .latency-badge { display: none !important; }
        .theme-switcher-wrapper { display: none; }
        .mobile-toggle { display: flex !important; }

        @media (min-width: 480px) {
          .badge-exp { display: inline-block !important; }
          .theme-switcher-wrapper { display: inline-flex; }
        }

        @media (min-width: 768px) {
          .latency-badge { display: inline-flex !important; }
          .recruiter-btn { display: inline-flex !important; }
        }

        @media (min-width: 1080px) {
          .desktop-nav { display: flex !important; }
          .cmd-btn { display: inline-flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </>
  );
}
Navbar.propTypes = {
  activeSection: PropTypes.string.isRequired,
  onOpenPalette: PropTypes.func.isRequired,
  onOpenRecruiterModal: PropTypes.func.isRequired,
};
