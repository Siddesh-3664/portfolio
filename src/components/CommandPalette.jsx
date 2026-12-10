import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { getTotalCareerExperience } from '../utils/experienceCalculator';

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef(null);
  const cardRef = useRef(null);
  const restoreFocusRef = useRef(null);

  const exp = getTotalCareerExperience();

  const NAV_ITEMS = [
    { href: '#about', label: 'About & 3 Domain Pillars', tag: 'OVERVIEW', icon: 'fa-solid fa-layer-group', color: 'var(--accent-emerald)' },
    { href: '#experience', label: 'Work Experience (6D Tech, Bosch, Tata Elxsi)', tag: exp.totalYearsFormatted, icon: 'fa-solid fa-briefcase', color: 'var(--accent-cyan)' },
    { href: '#case-studies', label: 'Case Studies: Problem, Approach, Outcome', tag: 'DEEP DIVES', icon: 'fa-solid fa-diagram-project', color: 'var(--accent-cyan)' },
    { href: '#simulators', label: 'Interactive Multi-Domain Simulation Lab', tag: 'SIMULATION LAB', icon: 'fa-solid fa-flask', color: 'var(--accent-amber)' },
    { href: '#architecture-hub', label: 'Architecture Topology & Code Blueprint', tag: 'CODE HUBS', icon: 'fa-solid fa-diagram-project', color: 'var(--accent-purple)' },
    { href: '#systems', label: 'Enterprise Systems Architecture & Pipelines', tag: 'SYSTEMS', icon: 'fa-solid fa-network-wired', color: 'var(--accent-cyan)' },
    { href: '#skills', label: 'Technical Skills Matrix & Stack', tag: 'SKILLS', icon: 'fa-solid fa-code', color: 'var(--accent-emerald)' },
    { href: '#terminal', label: 'Interactive Multi-Domain CLI Shell', tag: 'CLI SHELL', icon: 'fa-solid fa-terminal', color: 'var(--accent-rose)' },
    { href: '#ai-lab', label: 'AI Engineering Lab — Tokenizer, RAG, Tool Calling', tag: 'AI LAB', icon: 'fa-solid fa-brain', color: 'var(--accent-purple)' },
    { href: '#education', label: 'Academic Credentials (B.E., Class XII, Class X)', tag: 'EDUCATION', icon: 'fa-solid fa-graduation-cap', color: 'var(--accent-purple)' },
    { href: '#contact', label: 'Get in Touch (Email, Phone, LinkedIn, GitHub)', tag: 'CONTACT', icon: 'fa-solid fa-envelope', color: 'var(--accent-emerald)' },
  ];

  const filtered = NAV_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase()) ||
    item.tag.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      restoreFocusRef.current = document.activeElement;
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 50);
      return undefined;
    }

    if (restoreFocusRef.current instanceof HTMLElement) {
      restoreFocusRef.current.focus();
      restoreFocusRef.current = null;
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab') {
        const focusable = cardRef.current?.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((prev) => (prev + 1) % (filtered.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((prev) => (prev - 1 + filtered.length) % (filtered.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[selectedIdx]) {
          window.location.hash = filtered[selectedIdx].href;
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIdx, filtered, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="palette-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={cardRef}
            className="palette-card"
            role="dialog"
            aria-modal="true"
            aria-label="Portfolio command palette"
            initial={{ scale: 0.95, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {/* Search Input Bar */}
            <div style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', borderBottom: '1px solid var(--border-dim)', gap: '10px' }}>
              <i className="fa-solid fa-magnifying-glass" style={{ color: 'var(--accent-emerald)', fontSize: '0.85rem' }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIdx(0);
                }}
                placeholder="Type a section or command (e.g. IoT, Experience, Skills, Lab)..."
                aria-label="Search portfolio sections"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#fff',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                }}
              />
              <kbd style={{ padding: '2px 6px', fontSize: '0.6rem', borderRadius: '4px', background: 'var(--surface-dark)', border: '1px solid var(--border-dim)', color: 'var(--text-muted)' }}>
                ESC
              </kbd>
            </div>

            {/* List */}
            <div role="listbox" aria-label="Portfolio sections" style={{ maxHeight: '320px', overflowY: 'auto', padding: '8px' }}>
              {filtered.length === 0 ? (
                <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
                  No matching sections found for &quot;{query}&quot;
                </div>
              ) : (
                filtered.map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="palette-item"
                    role="option"
                    aria-selected={index === selectedIdx}
                    style={{
                      background: index === selectedIdx ? 'var(--surface-card-hover)' : 'transparent',
                      borderLeft: index === selectedIdx ? `3px solid ${item.color}` : '3px solid transparent',
                    }}
                    onMouseEnter={() => setSelectedIdx(index)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{
                        width: '28px', height: '28px', borderRadius: '6px',
                        background: `${item.color}15`, color: item.color,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem',
                      }}>
                        <i className={item.icon} />
                      </div>
                      <span style={{ color: '#fff', fontSize: '0.78rem', fontFamily: 'var(--font-body)' }}>{item.label}</span>
                    </div>

                    <span style={{
                      fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
                      color: item.color, background: `${item.color}15`,
                      padding: '2px 6px', borderRadius: '4px', border: `1px solid ${item.color}30`,
                    }}>
                      {item.tag}
                    </span>
                  </a>
                ))
              )}
            </div>

            {/* Footer */}
            <div style={{
              padding: '8px 16px', background: 'var(--surface-dark)',
              borderTop: '1px solid var(--border-subtle)', display: 'flex',
              alignItems: 'center', justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--text-dim)',
            }}>
              <span>Navigate with ↑ ↓ and Enter</span>
              <span style={{ color: 'var(--accent-emerald)' }}>Siddesh Portfolio v5.2</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
CommandPalette.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
