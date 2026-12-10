import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useInView from '../hooks/useInView';
import { playClickSound } from '../utils/soundFx';
import { TATA_ELXSI_YEARS_LABEL } from '../utils/experienceCalculator';

const SKILL_CATEGORIES = [
  {
    id: 'backend',
    domainTag: 'backend',
    icon: 'fa-code',
    color: 'var(--accent-emerald)',
    title: 'Languages & Core Frameworks',
    chips: [
      { label: 'Java (Core & Advanced)', highlight: 'emerald', bold: true, level: 'Primary Language' },
      { label: 'Spring Boot 3.x', highlight: 'emerald', bold: true, level: 'Microservices Core' },
      { label: 'SQL (Query Optimization)', highlight: 'emerald', level: 'Advanced' },
      { label: 'Spring Framework Core', highlight: 'emerald', level: 'Advanced' },
      { label: 'RESTful Microservices', highlight: 'emerald', bold: true, level: 'Expert' },
      { label: 'Distributed Systems Patterns', highlight: 'emerald', level: 'Advanced' },
    ],
  },
  {
    id: 'streaming',
    domainTag: 'streaming',
    icon: 'fa-satellite-dish',
    color: 'var(--accent-cyan)',
    title: 'Distributed Streaming & Caching',
    chips: [
      { label: 'Apache Kafka', highlight: 'cyan', bold: true, level: 'Partitioned Queues' },
      { label: 'MQTT Protocol', highlight: 'cyan', bold: true, level: 'Vehicle Telemetry' },
      { label: 'Redis L2 Distributed Cache', highlight: 'cyan', bold: true, level: 'Distributed Caching' },
      { label: 'Event-Driven Architecture', highlight: 'cyan', level: 'Advanced' },
      { label: 'Automated Cron Schedulers', highlight: 'cyan', level: 'Advanced' },
      { label: 'Durable Pub/Sub Streams', highlight: 'cyan', level: 'Advanced' },
    ],
  },
  {
    id: 'databases',
    domainTag: 'databases',
    icon: 'fa-database',
    color: 'var(--accent-amber)',
    title: 'Databases & Storage Layers',
    chips: [
      { label: 'PostgreSQL', highlight: 'amber', bold: true, level: 'Primary RDBMS' },
      { label: 'MySQL', highlight: 'amber', level: 'Advanced' },
      { label: 'MongoDB', highlight: 'amber', level: 'Document Store' },
      { label: 'Apache Cassandra', highlight: 'amber', bold: true, level: 'Audit & Time-Series' },
      { label: 'Database Migration', highlight: 'amber', bold: true, level: 'MySQL ➔ Postgres' },
      { label: 'Schema Indexing & Partitioning', highlight: 'amber', level: 'Advanced' },
    ],
  },
  {
    id: 'iot_domain',
    domainTag: 'domains',
    icon: 'fa-car-side',
    color: 'var(--accent-cyan)',
    title: 'Automotive Connected Vehicles IoT',
    chips: [
      { label: 'Connected Vehicles Platform', highlight: 'cyan', bold: true, level: `Tata Elxsi (${TATA_ELXSI_YEARS_LABEL})` },
      { label: 'FOTA Trigger APIs', highlight: 'cyan', bold: true, level: 'Firmware Updates' },
      { label: 'Vehicle ECU Telemetry Ingest', highlight: 'cyan', level: 'Real-Time Telematics' },
      { label: 'Northbound / Southbound Code', highlight: 'cyan', level: 'Cloud Bridge' },
      { label: 'Bidirectional Vehicle Pipes', highlight: 'cyan', level: 'MQTT & WebSockets' },
    ],
  },
  {
    id: 'telecom_domain',
    domainTag: 'domains',
    icon: 'fa-tower-cell',
    color: 'var(--accent-emerald)',
    title: 'Telecom OSS/BSS SOM & Smart Grid',
    chips: [
      { label: 'Telecom OSS / BSS', highlight: 'emerald', bold: true, level: 'Domain Core' },
      { label: 'Service Order Management (SOM)', highlight: 'emerald', bold: true, level: '6D Technologies' },
      { label: 'Order Lifecycle Orchestration', highlight: 'emerald', level: 'State Machines' },
      { label: 'Smart Meter IoT Platform', highlight: 'amber', bold: true, level: 'Bosch Engineering' },
      { label: 'Grid Consumption Batching', highlight: 'amber', level: 'Cron Aggregation' },
    ],
  },
  {
    id: 'ai_cloud',
    domainTag: 'ai_cloud',
    icon: 'fa-wand-magic-sparkles',
    color: 'var(--accent-purple)',
    title: 'AI Engineering, Cloud & DevOps',
    chips: [
      { label: 'Devin AI Engineering', highlight: 'purple', bold: true, level: 'Active Workflow' },
      { label: 'Windsurf IDE Toolchain', highlight: 'purple', bold: true, level: 'Active Workflow' },
      { label: 'AWS API Gateway', highlight: 'purple', level: 'Intermediate' },
      { label: 'AWS Cloud Fundamentals', highlight: 'purple', level: 'Working Knowledge' },
      { label: 'Linux OS & Shell Scripting', highlight: 'purple', level: 'Advanced' },
      { label: 'Git / GitHub CI & Maven', highlight: 'purple', level: 'Advanced' },
    ],
  },
];

export default function Skills() {
  const [ref] = useInView({ threshold: 0.08 });
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleFilterClick = (tag) => {
    playClickSound();
    setActiveFilter(tag);
  };

  const filteredCategories = SKILL_CATEGORIES.map(cat => {
    // Filter chips by search query
    const filteredChips = cat.chips.filter(chip => {
      const matchSearch = searchQuery.trim() === '' ||
        chip.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (chip.level && chip.level.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchSearch;
    });

    const matchCategory = activeFilter === 'all' || cat.domainTag === activeFilter || (activeFilter === 'domains' && cat.domainTag === 'domains');
    return { ...cat, chips: filteredChips, visible: matchCategory && filteredChips.length > 0 };
  }).filter(cat => cat.visible);

  return (
    <section id="skills" className="section" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container" ref={ref}>
        
        {/* Section Header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <span className="section-label">
              <i className="fa-solid fa-code" />
              05. Comprehensive Technical Skills Matrix
            </span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginTop: '4px' }}>
              Technologies, Protocols & Domain Stack
            </h2>
          </div>

          {/* Interactive Search Bar */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: 'var(--surface-dark)', padding: '6px 14px', borderRadius: '9999px',
            border: '1px solid var(--border-dim)', width: '100%', maxWidth: '280px',
          }}>
            <i className="fa-solid fa-magnifying-glass" style={{ color: 'var(--accent-emerald)', fontSize: '0.75rem' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. Kafka, Redis)..."
              aria-label="Search technical skills"
              style={{
                background: 'transparent', border: 'none', outline: 'none',
                color: '#fff', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', width: '100%',
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.7rem' }}
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1.5rem' }}>
          <button onClick={() => handleFilterClick('all')} className={`domain-tab ${activeFilter === 'all' ? 'active' : ''}`} aria-pressed={activeFilter === 'all'}>All Skills</button>
          <button onClick={() => handleFilterClick('backend')} className={`domain-tab ${activeFilter === 'backend' ? 'active' : ''}`} aria-pressed={activeFilter === 'backend'}>Java & Spring Boot</button>
          <button onClick={() => handleFilterClick('streaming')} className={`domain-tab ${activeFilter === 'streaming' ? 'active' : ''}`} aria-pressed={activeFilter === 'streaming'}>Kafka / MQTT / Redis</button>
          <button onClick={() => handleFilterClick('databases')} className={`domain-tab ${activeFilter === 'databases' ? 'active' : ''}`} aria-pressed={activeFilter === 'databases'}>Databases</button>
          <button onClick={() => handleFilterClick('domains')} className={`domain-tab ${activeFilter === 'domains' ? 'active' : ''}`} aria-pressed={activeFilter === 'domains'}>IoT & Telco Domains</button>
          <button onClick={() => handleFilterClick('ai_cloud')} className={`domain-tab ${activeFilter === 'ai_cloud' ? 'active' : ''}`} aria-pressed={activeFilter === 'ai_cloud'}>AI & Cloud</button>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat, i) => (
              <motion.div
                key={cat.id}
                layout
                className="glass-card"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05, duration: 0.35 }}
                style={{ padding: '1.5rem', border: `1px solid ${cat.color}35` }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#fff', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '1.15rem' }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '8px',
                    background: `${cat.color}15`, border: `1px solid ${cat.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: cat.color,
                  }}>
                    <i className={`fa-solid ${cat.icon}`} style={{ fontSize: '0.85rem' }} />
                  </div>
                  <span>{cat.title}</span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                  {cat.chips.map((c) => (
                    <span
                      key={c.label}
                      className={`skill-chip ${c.highlight ? c.highlight : ''}`}
                      style={{
                        display: 'inline-flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        gap: '2px',
                        padding: '6px 11px',
                        fontSize: '0.74rem',
                      }}
                    >
                      <span style={{ fontWeight: c.bold ? 700 : 500 }}>{c.label}</span>
                      {c.level && (
                        <span style={{ fontSize: '0.58rem', opacity: 0.75, fontFamily: 'var(--font-mono)' }}>
                          {c.level}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      <style>{`
        .skills-grid { display: grid; grid-template-columns: 1fr; gap: 1.25rem; }
        @media (min-width: 768px) { .skills-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1100px) { .skills-grid { grid-template-columns: repeat(3, 1fr); } }
      `}</style>
    </section>
  );
}
