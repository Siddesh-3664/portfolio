import { motion } from 'framer-motion';
import useInView from '../hooks/useInView';
import { getTotalCareerExperience } from '../utils/experienceCalculator';

const STATS = [
  {
    icon: 'fa-car-side',
    value: '3.2+ Yrs',
    label: 'Automotive IoT & FOTA',
    sublabel: 'Tata Elxsi Core Platform',
    color: 'var(--accent-cyan)',
    borderColor: 'rgba(6, 182, 212, 0.3)',
  },
  {
    icon: 'fa-bolt',
    value: '100k+ TPS',
    label: 'Kafka Event Ingestion',
    sublabel: 'Zero-Loss Stream Scaling',
    color: 'var(--accent-purple)',
    borderColor: 'rgba(168, 85, 247, 0.3)',
  },
  {
    icon: 'fa-database',
    value: '< 1.0 ms',
    label: 'Redis L2 Cache Latency',
    sublabel: '99.6% Cache Hit Ratio',
    color: 'var(--accent-emerald)',
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  {
    icon: 'fa-server',
    value: '100%',
    label: 'Zero-Downtime DB Migration',
    sublabel: 'MySQL ➔ PostgreSQL (Bosch)',
    color: 'var(--accent-amber)',
    borderColor: 'rgba(245, 158, 11, 0.3)',
  },
];

export default function Milestones() {
  const [ref, inView] = useInView({ threshold: 0.1 });
  const exp = getTotalCareerExperience();

  return (
    <section style={{ padding: '2rem 0', position: 'relative', zIndex: 12 }}>
      <div className="container" ref={ref}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '12px',
        }}>
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="glass-card"
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.08, duration: 0.4 }}
              style={{
                padding: '1.15rem 1.25rem',
                border: `1px solid ${stat.borderColor}`,
                background: 'rgba(14, 20, 34, 0.85)',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
              }}
            >
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                background: `${stat.color}15`,
                border: `1px solid ${stat.color}35`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: stat.color,
                fontSize: '1.1rem',
                flexShrink: 0,
              }}>
                <i className={`fa-solid ${stat.icon}`} />
              </div>

              <div>
                <div style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  color: '#fff',
                  lineHeight: 1.1,
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  marginTop: '2px',
                }}>
                  {stat.label}
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.62rem',
                  color: stat.color,
                  marginTop: '1px',
                }}>
                  {stat.sublabel}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
