import { useState } from 'react';
import { motion } from 'framer-motion';
import useInView from '../hooks/useInView';
import { getTotalCareerExperience } from '../utils/experienceCalculator';
import { playClickSound } from '../utils/soundFx';

const DOMAIN_CARDS = [
  {
    id: 'iot',
    icon: 'fa-car-side',
    color: 'var(--accent-cyan)',
    bg: 'rgba(6, 182, 212, 0.1)',
    domain: 'Automotive IoT & Cloud',
    company: 'Tata Elxsi (3.2 Years)',
    title: 'Connected Vehicle Platform & FOTA',
    desc: 'Engineered Firmware Over-The-Air (FOTA) trigger APIs and Northbound/Southbound cloud microservices. Integrated MQTT for real-time bidirectional vehicle telemetry and designed sub-millisecond Redis L2 caching layers for vehicle state tracking.',
    badges: ['FOTA Trigger APIs', 'MQTT Protocol', 'Redis Caching', 'Kafka Streaming', 'Connected Vehicles'],
  },
  {
    id: 'telecom',
    icon: 'fa-tower-cell',
    color: 'var(--accent-emerald)',
    bg: 'rgba(16, 185, 129, 0.1)',
    domain: 'Telecom OSS/BSS Core',
    company: '6D Technologies',
    title: 'Service Order Management (SOM)',
    desc: 'Architected high-throughput Telecom SOM order orchestration platforms. Implemented Kafka-based partitioned event streams for inter-service communication, RESTful APIs for order processing, and accelerated feature delivery using Devin & Windsurf AI IDEs.',
    badges: ['Telecom SOM', 'Spring Boot 3.x', 'Apache Kafka', 'REST APIs', 'Devin / Windsurf AI'],
  },
  {
    id: 'smartgrid',
    icon: 'fa-gauge-high',
    color: 'var(--accent-amber)',
    bg: 'rgba(245, 158, 11, 0.1)',
    domain: 'Smart Grid & Cloud Utilities',
    company: 'Intelliswift / Bosch',
    title: 'Smart Meter IoT & Database Migration',
    desc: 'Developed RESTful interaction APIs for smart energy meter IoT infrastructure. Built automated cron job schedulers for batch processing, executed zero-downtime database migration from MySQL to PostgreSQL, and leveraged AWS API Gateway services.',
    badges: ['MySQL ➔ PostgreSQL', 'Cron Schedulers', 'AWS API Gateway', 'Batch Aggregation', 'IoT Smart Grid'],
  },
];

const ARCH_METRICS = [
  { label: 'Primary Languages', value: 'Java (Core & Adv), SQL', color: '#fff' },
  { label: 'Frameworks', value: 'Spring Boot, Spring Framework, REST APIs', color: 'var(--accent-emerald)' },
  { label: 'Messaging & Caching', value: 'Apache Kafka, MQTT, Redis L2 Cache', color: 'var(--accent-cyan)' },
  { label: 'Datastores', value: 'PostgreSQL, MySQL, MongoDB, Cassandra', color: 'var(--accent-amber)' },
  { label: 'AI-Assisted Workflow', value: 'Devin AI, Windsurf IDE', color: 'var(--accent-purple)' },
];

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.08 });
  const [hoveredCard, setHoveredCard] = useState(null);
  const exp = getTotalCareerExperience();

  return (
    <section id="about" className="section" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container" ref={ref}>
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">
            <i className="fa-solid fa-layer-group" />
            01. Architectural Philosophy & 3 Domain Pillars
          </span>
          <div className="section-line" />
        </div>

        <div className="about-grid">
          
          {/* Main Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="about-content"
          >
            <h2 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.2, marginBottom: '1rem' }}>
              Architecting High-Throughput Distributed Microservices, Event Streams & IoT Cloud Bridges.
            </h2>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '0.85rem' }}>
              With over <strong style={{ color: '#fff' }}>{exp.totalYearsFormatted} ({exp.liveDurationString}) of enterprise experience</strong> as a Software Specialist, my career spans three foundational pillars of modern distributed systems: <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>Automotive Connected Vehicles IoT</span> (Tata Elxsi for 3.2 Years), <span style={{ color: 'var(--accent-emerald)', fontWeight: 600 }}>Telecom Service Order Management (SOM)</span> (6D Technologies), and <span style={{ color: 'var(--accent-amber)', fontWeight: 600 }}>Smart Grid IoT Cloud & Database Migration</span> (Intelliswift/Bosch).
            </p>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.7 }}>
              Whether synchronizing vehicle telematics over <strong style={{ color: '#fff' }}>MQTT with sub-millisecond Redis caches</strong>, orchestrating order workflows across <strong style={{ color: '#fff' }}>Kafka event-driven microservices</strong>, or executing zero-downtime database migrations from <strong style={{ color: '#fff' }}>MySQL to PostgreSQL</strong>, I specialize in building resilient, fault-tolerant architectures accelerated by cutting-edge AI engineering toolchains (Devin & Windsurf).
            </p>

            {/* 3 Domain Pillar Cards */}
            <div className="pillars-grid" style={{ marginTop: '1.75rem' }}>
              {DOMAIN_CARDS.map((card, i) => (
                <motion.div
                  key={card.id}
                  className="glass-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.12 + i * 0.08, duration: 0.45 }}
                  onMouseEnter={() => setHoveredCard(card.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    padding: '1.35rem',
                    border: hoveredCard === card.id ? `1px solid ${card.color}` : '1px solid var(--border-dim)',
                    boxShadow: hoveredCard === card.id ? `0 10px 26px -8px ${card.color}30` : undefined,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                    <div style={{
                      width: '38px', height: '38px', borderRadius: '10px',
                      background: card.bg, color: card.color,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem',
                      border: `1px solid ${card.color}35`,
                    }}>
                      <i className={`fa-solid ${card.icon}`} />
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: card.color, background: `${card.color}15`, padding: '2px 8px', borderRadius: '4px', border: `1px solid ${card.color}30`, fontWeight: 700 }}>
                      {card.company}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    {card.domain}
                  </div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff', marginTop: '2px', marginBottom: '6px' }}>
                    {card.title}
                  </h3>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '1rem' }}>
                    {card.desc}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', paddingTop: '8px', borderTop: '1px solid var(--border-subtle)' }}>
                    {card.badges.map((b) => (
                      <span key={b} className="tech-tag" style={{ fontSize: '0.62rem' }}>{b}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

          </motion.div>

          {/* Right Sidebar: Tech Matrix HUD */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="about-sidebar"
          >
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-secondary)',
                textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.06em',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem',
              }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff' }}>
                  <i className="fa-solid fa-microchip" style={{ color: 'var(--accent-emerald)' }} />
                  Full Tech Stack
                </span>
                <span style={{ fontSize: '0.62rem', color: 'var(--accent-emerald)', background: 'var(--accent-emerald-glow)', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(16,185,129,0.3)', fontWeight: 700 }}>
                  {exp.totalYearsFormatted} LIVE
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
                {ARCH_METRICS.map((t) => (
                  <div key={t.label} style={{ padding: '8px 10px', borderRadius: '8px', background: 'var(--surface-dark)', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.6rem', textTransform: 'uppercase', marginBottom: '3px' }}>{t.label}</div>
                    <div style={{ color: t.color, fontWeight: 600, fontSize: '0.72rem' }}>{t.value}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <a
                  href="#simulators"
                  onClick={() => playClickSound()}
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center', fontSize: '0.75rem', padding: '9px' }}
                >
                  LAUNCH 3-IN-1 SIMULATOR ❯
                </a>
                <a
                  href="#experience"
                  onClick={() => playClickSound()}
                  className="btn-outline"
                  style={{ width: '100%', justifyContent: 'center', fontSize: '0.75rem', padding: '9px' }}
                >
                  VIEW WORK TIMELINE
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      <style>{`
        .about-grid { display: grid; grid-template-columns: 1fr; gap: 2.25rem; }
        .pillars-grid { display: grid; grid-template-columns: 1fr; gap: 1rem; }
        @media (min-width: 768px) { .pillars-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (min-width: 1024px) { .about-grid { grid-template-columns: 2.2fr 1fr; gap: 2.5rem; } }
      `}</style>
    </section>
  );
}
