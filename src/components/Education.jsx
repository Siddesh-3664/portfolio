import { motion } from 'framer-motion';
import useInView from '../hooks/useInView';

const DEGREES = [
  { year: '2020 GRADUATE', title: 'Bachelor of Engineering (B.E.)', school: 'Don Bosco Institute of Technology', board: 'VTU, Belagavi', scoreLabel: 'ACADEMIC SCORE', score: 'CGPA: 6.71', color: 'var(--accent-emerald)', hoverBorder: 'rgba(16,185,129,0.4)' },
  { year: '2016 GRADUATE', title: 'Pre-University Course (Class XII)', school: 'Bipin Chikkati PU College, Gadag', board: 'Karnataka PUE Board', scoreLabel: 'ACADEMIC SCORE', score: '76%', color: 'var(--accent-cyan)', hoverBorder: 'rgba(6,182,212,0.4)' },
  { year: '2014 GRADUATE', title: 'Secondary School (Class X)', school: 'Loyola High School, Gadag', board: 'KSEEB, Karnataka', scoreLabel: 'ACADEMIC SCORE', score: '83%', color: 'var(--accent-amber)', hoverBorder: 'rgba(245,158,11,0.4)' },
];

export default function Education() {
  const [ref, inView] = useInView({ threshold: 0.1 });

  return (
    <section id="education" className="section" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container" ref={ref}>
        <div className="section-header">
          <span className="section-label">09. Academic Credentials</span>
          <div className="section-line" />
        </div>

        <div className="edu-grid">
          {DEGREES.map((d, i) => (
            <motion.div
              key={d.title}
              className="glass-card"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              style={{ padding: '1.5rem' }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: d.color, fontWeight: 600, marginBottom: '8px' }}>{d.year}</div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>{d.title}</h3>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{d.school}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>{d.board}</div>
              <div style={{ marginTop: '1rem', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: d.color, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span>{d.scoreLabel}</span>
                <span style={{ fontWeight: 700 }}>{d.score}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .edu-grid { display: grid; grid-template-columns: 1fr; gap: 1.25rem; }
        @media (min-width: 768px) { .edu-grid { grid-template-columns: repeat(3, 1fr); } }
      `}</style>
    </section>
  );
}
