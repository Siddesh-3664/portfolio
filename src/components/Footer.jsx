import { getTotalCareerExperience } from '../utils/experienceCalculator';

export default function Footer() {
  const exp = getTotalCareerExperience();
  return (
    <footer style={{
      borderTop: '1px solid var(--border-subtle)',
      padding: '2.5rem 0 3rem 0',
      background: 'rgba(5, 7, 13, 0.98)',
      fontFamily: 'var(--font-mono)',
      fontSize: '0.72rem',
      color: 'var(--text-muted)',
      position: 'relative',
      zIndex: 20,
    }}>
      <div className="container" style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-emerald)' }} className="animate-pulse-dot" />
          <span style={{ color: '#fff', fontWeight: 600 }}>SIDDESH VEERAPPA CHAVADI</span>
          <span style={{ color: 'var(--accent-emerald)' }}>• Software Specialist ({exp.totalYearsFormatted})</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ color: 'var(--text-dim)' }}>
            STACK: JAVA • SPRING BOOT • KAFKA • MQTT • REDIS • REACT
          </span>
          <span style={{ color: 'var(--border-dim)' }}>|</span>
          <span style={{ color: 'var(--text-muted)' }}>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
