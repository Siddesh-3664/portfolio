import { useState } from 'react';
import { motion } from 'framer-motion';
import useInView from '../hooks/useInView';

const SYSTEMS = [
  {
    id: 'iot',
    icon: 'fa-car-side',
    color: 'var(--accent-cyan)',
    bg: 'rgba(6, 182, 212, 0.1)',
    domain: 'Automotive IoT Platform (Tata Elxsi)',
    title: 'Connected Vehicle Platform & FOTA Engine',
    desc: 'Connected vehicle architecture enabling real-time telemetry streaming and remote Firmware Over-The-Air (FOTA) update orchestration for automotive ECUs.',
    metrics: [
      { label: 'Protocols', value: 'MQTT / TLS, REST' },
      { label: 'Caching', value: 'Redis L2 Distributed Cache' },
      { label: 'Event Bus', value: 'Apache Kafka Partitioned' },
    ],
    pipeline: {
      label: '// Vehicle-to-Cloud Telemetry Pipeline:',
      steps: ['Vehicle ECU', 'MQTT Broker', 'Ingestion Microservice', 'Redis L2 Cache + Kafka', 'FOTA Trigger API'],
      color: 'var(--accent-cyan)',
    },
    tags: ['Java', 'FOTA Trigger APIs', 'MQTT Protocol', 'Redis Caching', 'Apache Kafka', 'Northbound / Southbound', 'ECU Firmware'],
  },
  {
    id: 'telecom',
    icon: 'fa-tower-cell',
    color: 'var(--accent-emerald)',
    bg: 'rgba(16, 185, 129, 0.1)',
    domain: 'Telecom OSS/BSS Core (6D Technologies)',
    title: 'Telecom Service Order Management (SOM)',
    desc: 'Order lifecycle orchestration engine decomposing complex telecom requests into orchestrated microservice workflows with durable state persistence.',
    metrics: [
      { label: 'Framework', value: 'Spring Boot 3.x' },
      { label: 'Throughput', value: 'Telecom SOM Workflows' },
      { label: 'AI Accelerators', value: 'Devin & Windsurf IDE' },
    ],
    pipeline: {
      label: '// Order Orchestration Pipeline:',
      steps: ['Order Ingress', 'REST APIs', 'Kafka Partition Bus', 'Spring Boot SOM Core', 'OSS/BSS Provisioning Gateway'],
      color: 'var(--accent-emerald)',
    },
    tags: ['Java', 'Spring Boot 3.x', 'Apache Kafka', 'Telecom SOM', 'OSS/BSS', 'REST APIs', 'Devin AI', 'Windsurf IDE'],
  },
  {
    id: 'smartgrid',
    icon: 'fa-gauge-high',
    color: 'var(--accent-amber)',
    bg: 'rgba(245, 158, 11, 0.1)',
    domain: 'Smart Grid & Cloud (Intelliswift / Bosch)',
    title: 'Smart Meter IoT & Database Migration',
    desc: 'Cloud interaction platform for smart energy meter grids. Engineered automated cron job aggregators and executed seamless database migration from MySQL to PostgreSQL.',
    metrics: [
      { label: 'Migration', value: 'MySQL ➔ PostgreSQL' },
      { label: 'Automation', value: 'Cron Job Schedulers' },
      { label: 'Cloud Gateway', value: 'AWS API Gateway' },
    ],
    pipeline: {
      label: '// Grid Ingestion & Migration Pipeline:',
      steps: ['Smart Meter', 'AWS API Gateway', 'RESTful APIs', 'Cron Aggregator', 'PostgreSQL Sink + Cassandra'],
      color: 'var(--accent-amber)',
    },
    tags: ['Java', 'MySQL ➔ PostgreSQL', 'Cron Schedulers', 'AWS API Gateway', 'PostgreSQL', 'Cassandra', 'REST APIs'],
  },
];

export default function Systems() {
  const [ref, inView] = useInView({ threshold: 0.08 });
  const [activeTab, setActiveTab] = useState('all');

  const filtered = activeTab === 'all' ? SYSTEMS : SYSTEMS.filter(s => s.id === activeTab);

  return (
    <section id="systems" className="section" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container" ref={ref}>
        
        {/* Section Header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <span className="section-label">
              <i className="fa-solid fa-network-wired" />
              05. Enterprise Systems Architecture & Deep Dives
            </span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginTop: '6px' }}>
              Core Systems & Architectural Blueprints
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            <button onClick={() => setActiveTab('all')} className={`domain-tab ${activeTab === 'all' ? 'active' : ''}`} aria-pressed={activeTab === 'all'}>All 3 Systems</button>
            <button onClick={() => setActiveTab('iot')} className={`domain-tab ${activeTab === 'iot' ? 'active' : ''}`} aria-pressed={activeTab === 'iot'}>🚗 Connected Vehicle</button>
            <button onClick={() => setActiveTab('telecom')} className={`domain-tab ${activeTab === 'telecom' ? 'active' : ''}`} aria-pressed={activeTab === 'telecom'}>📡 Telecom SOM</button>
            <button onClick={() => setActiveTab('smartgrid')} className={`domain-tab ${activeTab === 'smartgrid' ? 'active' : ''}`} aria-pressed={activeTab === 'smartgrid'}>⚡ Smart Grid</button>
          </div>
        </div>

        {/* Systems Cards Grid */}
        <div className="systems-grid">
          {filtered.map((sys, i) => (
            <motion.div
              key={sys.id}
              layout
              className="glass-card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              style={{
                padding: '1.75rem',
                border: `1px solid ${sys.color}35`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div style={{
                    width: '50px', height: '50px', borderRadius: '12px',
                    background: sys.bg, border: `1px solid ${sys.color}40`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: sys.color, fontSize: '1.35rem',
                  }}>
                    <i className={`fa-solid ${sys.icon}`} />
                  </div>
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: sys.color,
                    background: `${sys.color}15`, padding: '3px 10px', borderRadius: '4px',
                    border: `1px solid ${sys.color}30`, fontWeight: 700,
                  }}>SYSTEM OVERVIEW</span>
                </div>

                <div style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: sys.color, fontWeight: 700, textTransform: 'uppercase' }}>
                  {sys.domain}
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', marginTop: '4px', marginBottom: '10px' }}>
                  {sys.title}
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                  {sys.desc}
                </p>

                {/* Key Architecture Metrics Box */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', marginBottom: '1.25rem' }}>
                  {sys.metrics.map((m) => (
                    <div key={m.label} style={{ padding: '8px 10px', borderRadius: '6px', background: 'var(--surface-dark)', border: '1px solid var(--border-subtle)', textAlign: 'center' }}>
                      <div style={{ fontSize: '0.58rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', textTransform: 'uppercase' }}>{m.label}</div>
                      <div style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: '#fff', fontWeight: 600, marginTop: '2px' }}>{m.value}</div>
                    </div>
                  ))}
                </div>

                {/* Architecture Pipeline Flow Preview */}
                <div style={{ background: 'var(--surface-dark)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-dim)', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', overflow: 'auto' }}>
                  <div style={{ color: sys.pipeline.color, fontWeight: 700, marginBottom: '6px' }}>{sys.pipeline.label}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
                    {sys.pipeline.steps.map((step, idx) => (
                      <span key={step} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ background: 'var(--surface-card)', padding: '2px 8px', borderRadius: '4px', border: '1px solid var(--border-dim)', color: '#fff' }}>{step}</span>
                        {idx < sys.pipeline.steps.length - 1 && <span style={{ color: sys.pipeline.color }}>➔</span>}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Tech Tags */}
              <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)', marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {sys.tags.map((t) => (
                  <span key={t} className="tech-tag" style={{ fontSize: '0.65rem' }}>{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      <style>{`
        .systems-grid { display: grid; grid-template-columns: 1fr; gap: 1.5rem; }
        @media (min-width: 768px) { .systems-grid { grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); } }
      `}</style>
    </section>
  );
}
