import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { getTotalCareerExperience, getRoleDurations } from '../utils/experienceCalculator';
import { playClickSound, playSuccessSound } from '../utils/soundFx';

export default function RecruiterModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const exp = getTotalCareerExperience();
  const roles = getRoleDurations();
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const restoreFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      if (restoreFocusRef.current instanceof HTMLElement) {
        restoreFocusRef.current.focus();
        restoreFocusRef.current = null;
      }
      return undefined;
    }

    restoreFocusRef.current = document.activeElement;
    const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 50);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = dialogRef.current?.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const recruiterSummaryText = `SIDDESH VEERAPPA CHAVADI — SOFTWARE SPECIALIST (${exp.totalYearsFormatted} Experience)
Location: Bengaluru, Karnataka, India | Contact: +91-8660541832 | siddesh3664@gmail.com
LinkedIn: https://www.linkedin.com/in/siddesh-vc-0065a8189/ | GitHub: https://github.com/Siddesh-3664

CORE SUMMARY:
• Software Specialist with ${exp.liveDurationString} of enterprise engineering experience across Automotive IoT, Telecom SOM, and Smart Grid Cloud.
• Core Stack: Java, Spring Boot 3.x, Apache Kafka, MQTT Protocol, Redis L2 Cache, PostgreSQL, AWS API Gateway.

EXPERIENCE SNAPSHOT:
1. 6D Technologies (Mar 2025 – Present) | Software Specialist
   • Telecom Service Order Management (SOM), Spring Boot microservices, Kafka event queues, Devin/Windsurf AI.
2. Intelliswift Software / Bosch (Sep 2024 – Feb 2025) | Software Specialist
   • Smart Meter IoT REST APIs, automated cron batch aggregation, MySQL to PostgreSQL migration with controlled rollout.
3. Tata Elxsi (Jun 2021 – Aug 2024 • ${roles.tataElxsi.calculatedDuration}) | Software Specialist
   • Connected Vehicles Platform, FOTA trigger APIs, MQTT telemetry, Redis L2 caching, Apache Kafka.

EDUCATION:
• B.E. — Don Bosco Institute of Technology, VTU (2020) | CGPA: 6.71`;

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(recruiterSummaryText);
      setCopied(true);
      playSuccessSound();
      setTimeout(() => setCopied(false), 2500);
    } catch {
      //
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="palette-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          style={{ zIndex: 80 }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="recruiter-brief-title"
            initial={{ scale: 0.95, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{
              width: '100%',
              maxWidth: '580px',
              background: 'rgba(12, 16, 26, 0.98)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              borderRadius: '18px',
              boxShadow: '0 25px 70px rgba(0,0,0,0.8), 0 0 40px rgba(16, 185, 129, 0.15)',
              overflow: 'hidden',
              maxHeight: '90vh',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header */}
            <div style={{
              padding: '14px 18px',
              background: 'var(--surface-dark)',
              borderBottom: '1px solid var(--border-dim)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '6px', background: 'var(--accent-emerald-glow)', color: 'var(--accent-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem' }}>
                  <i className="fa-solid fa-briefcase" />
                </div>
                <div>
                  <div id="recruiter-brief-title" style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 800 }}>Recruiter Quick Brief</div>
                  <div style={{ color: 'var(--accent-emerald)', fontSize: '0.62rem', fontFamily: 'var(--font-mono)' }}>
                    Executive Summary for Hiring Managers
                  </div>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close recruiter brief"
                onClick={() => { playClickSound(); onClose(); }}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.9rem', width: '32px', height: '32px' }}
              >
                ✕
              </button>
            </div>

            {/* Content Body */}
            <div style={{ padding: '1.25rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.78rem' }}>
              
              {/* Profile Card */}
              <div style={{ padding: '12px', borderRadius: '10px', background: 'var(--surface-card)', border: '1px solid var(--border-dim)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ color: '#fff', fontWeight: 800, fontSize: '0.95rem' }}>Siddesh Veerappa Chavadi</div>
                  <div style={{ color: 'var(--accent-emerald)', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>Software Specialist</div>
                  <div style={{ color: 'var(--text-dim)', fontSize: '0.65rem', marginTop: '2px' }}>Bengaluru, Karnataka, India • {exp.totalYearsFormatted} Experience</div>
                </div>
                <button
                  onClick={handleCopySummary}
                  style={{
                    padding: '7px 14px', borderRadius: '6px',
                    background: copied ? 'var(--accent-emerald)' : 'var(--surface-dark)',
                    border: '1px solid var(--border-dim)',
                    color: copied ? '#03201a' : '#fff',
                    fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 700,
                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
                  }}
                >
                  <i className={copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'} />
                  <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY BRIEF'}</span>
                </button>
              </div>

              {/* 30-Second Highlights Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.68rem' }}>
                <div style={{ padding: '10px', borderRadius: '8px', background: 'var(--surface-dark)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ color: 'var(--text-muted)' }}>PRIMARY DOMAIN 1:</div>
                  <div style={{ color: 'var(--accent-cyan)', fontWeight: 700, marginTop: '2px' }}>Automotive Connected IoT</div>
                  <div style={{ color: 'var(--text-dim)', fontSize: '0.6rem' }}>Tata Elxsi (FOTA & MQTT)</div>
                </div>
                <div style={{ padding: '10px', borderRadius: '8px', background: 'var(--surface-dark)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ color: 'var(--text-muted)' }}>PRIMARY DOMAIN 2:</div>
                  <div style={{ color: 'var(--accent-emerald)', fontWeight: 700, marginTop: '2px' }}>Telecom OSS/BSS SOM</div>
                  <div style={{ color: 'var(--text-dim)', fontSize: '0.6rem' }}>6D Technologies (Spring Boot & Kafka)</div>
                </div>
              </div>

              {/* Key Competencies */}
              <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'var(--surface-dark)', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 700 }}>
                  Core Tech Stack
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {['Java (Core & Adv)', 'Spring Boot 3.x', 'Apache Kafka', 'MQTT Protocol', 'Redis L2 Cache', 'PostgreSQL', 'MySQL', 'AWS Gateway', 'Devin AI', 'Windsurf IDE'].map((t) => (
                    <span key={t} className="tech-tag" style={{ fontSize: '0.65rem' }}>{t}</span>
                  ))}
                </div>
              </div>

              {/* Fast Direct Contacts */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                <a href="mailto:siddesh3664@gmail.com" className="btn-primary" style={{ fontSize: '0.72rem', padding: '9px', justifyContent: 'center' }}>
                  <i className="fa-regular fa-envelope" /> Email Directly
                </a>
                <a href="tel:+918660541832" className="btn-outline" style={{ fontSize: '0.72rem', padding: '9px', justifyContent: 'center' }}>
                  <i className="fa-solid fa-phone" /> Call: +91-8660541832
                </a>
              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
RecruiterModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
