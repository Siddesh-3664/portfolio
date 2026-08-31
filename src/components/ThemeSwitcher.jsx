import { useState } from 'react';
import { playClickSound } from '../utils/soundFx';

const THEMES = [
  { id: 'emerald', label: 'Emerald', color: '#10b981', glow: 'rgba(16, 185, 129, 0.18)' },
  { id: 'cyan', label: 'Cyan', color: '#06b6d4', glow: 'rgba(6, 182, 212, 0.18)' },
  { id: 'violet', label: 'Violet', color: '#a855f7', glow: 'rgba(168, 85, 247, 0.18)' },
  { id: 'amber', label: 'Amber', color: '#f59e0b', glow: 'rgba(245, 158, 11, 0.18)' },
];

export default function ThemeSwitcher() {
  const [activeTheme, setActiveTheme] = useState('emerald');

  const handleSelectTheme = (theme) => {
    playClickSound();
    setActiveTheme(theme.id);

    const root = document.documentElement;
    if (theme.id === 'emerald') {
      root.style.setProperty('--accent-emerald', '#10b981');
      root.style.setProperty('--accent-emerald-light', '#34d399');
      root.style.setProperty('--accent-emerald-glow', 'rgba(16, 185, 129, 0.15)');
    } else if (theme.id === 'cyan') {
      root.style.setProperty('--accent-emerald', '#06b6d4');
      root.style.setProperty('--accent-emerald-light', '#22d3ee');
      root.style.setProperty('--accent-emerald-glow', 'rgba(6, 182, 212, 0.15)');
    } else if (theme.id === 'violet') {
      root.style.setProperty('--accent-emerald', '#a855f7');
      root.style.setProperty('--accent-emerald-light', '#c084fc');
      root.style.setProperty('--accent-emerald-glow', 'rgba(168, 85, 247, 0.15)');
    } else if (theme.id === 'amber') {
      root.style.setProperty('--accent-emerald', '#f59e0b');
      root.style.setProperty('--accent-emerald-light', '#fbbf24');
      root.style.setProperty('--accent-emerald-glow', 'rgba(245, 158, 11, 0.15)');
    }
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
          onClick={() => handleSelectTheme(t)}
          aria-label={`Switch to ${t.label} theme`}
          style={{
            width: '14px',
            height: '14px',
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
