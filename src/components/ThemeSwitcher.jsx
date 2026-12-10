import { useEffect, useState } from 'react';
import { playClickSound } from '../utils/soundFx';

const THEMES = [
  { id: 'emerald', label: 'Emerald', color: '#10b981', light: '#34d399', glow: 'rgba(16, 185, 129, 0.18)' },
  { id: 'cyan', label: 'Cyan', color: '#06b6d4', light: '#22d3ee', glow: 'rgba(6, 182, 212, 0.18)' },
  { id: 'violet', label: 'Violet', color: '#a855f7', light: '#c084fc', glow: 'rgba(168, 85, 247, 0.18)' },
  { id: 'amber', label: 'Amber', color: '#f59e0b', light: '#fbbf24', glow: 'rgba(245, 158, 11, 0.18)' },
];

function applyTheme(theme) {
  const root = document.documentElement;
  root.style.setProperty('--accent-emerald', theme.color);
  root.style.setProperty('--accent-emerald-light', theme.light);
  root.style.setProperty('--accent-emerald-glow', theme.glow);
}

export default function ThemeSwitcher() {
  const [activeTheme, setActiveTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'emerald');

  useEffect(() => {
    const theme = THEMES.find((item) => item.id === activeTheme) || THEMES[0];
    applyTheme(theme);
    localStorage.setItem('portfolio-theme', theme.id);
  }, [activeTheme]);

  const handleSelectTheme = (theme) => {
    playClickSound();
    setActiveTheme(theme.id);
  };

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px',
      padding: '3px 6px',
      borderRadius: '9999px',
      background: 'var(--surface-dark)',
      border: '1px solid var(--border-dim)',
    }} title="Select Cyber Theme Accent">
      {THEMES.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => handleSelectTheme(t)}
          aria-label={`Switch to ${t.label} theme`}
          aria-pressed={activeTheme === t.id}
          style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: t.color,
            border: activeTheme === t.id ? '2px solid #ffffff' : '1px solid transparent',
            boxShadow: activeTheme === t.id ? `0 0 10px ${t.color}` : undefined,
            cursor: 'pointer',
            padding: 0,
            transition: 'all 0.2s ease',
          }}
        />
      ))}
    </div>
  );
}
