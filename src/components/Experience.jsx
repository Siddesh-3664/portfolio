import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useInView from '../hooks/useInView';
import { getRoleDurations, calculateExperience, SIXD_TECH_START } from '../utils/experienceCalculator';

export default function Experience() {
  const [ref] = useInView({ threshold: 0.05 });
  const [filter, setFilter] = useState('all');

  const currentRole = calculateExperience(SIXD_TECH_START);
  const durations = getRoleDurations();

  const JOBS = [
    {
      id: '6dtech',
      domain: 'telecom',
      domainLabel: 'Telecom OSS/BSS SOM',
      current: true,
      color: 'var(--accent-emerald)',
      borderColor: 'rgba(16,185,129,0.4)',
      title: 'Software Specialist',
      company: '6D Technologies',
      roleType: 'Permanent Position',
      project: 'Telecom Service Order Management (SOM) Platform',
      date: 'Mar 2025 – Present',
      duration: `${currentRole.detailedString} (Live)`,
      bullets: [
        ['Architecting and scaling the', 'Telecom Service Order Management (SOM) platform', 'responsible for end-to-end telecom service lifecycle management.'],
        ['Developing microservices using', 'Java and Spring Boot', 'for distributed order orchestration and automated provisioning fulfillment.'],
        ['Implementing', 'Kafka-based event-driven architecture', 'for asynchronous, decoupled communication between telecom service domains.'],
        ['Designing and integrating', 'REST APIs', 'for telecom order processing workflows and Northbound/Southbound integrations.'],
        ['Working with', 'Apache Kafka, Spring Framework, and distributed systems', 'to reliably handle concurrent telecom order workflows.'],
        ['Leveraging modern AI-assisted engineering tools including', 'Devin and Windsurf IDE', 'to accelerate feature development and streamline code reviews.'],
      ],
      tags: ['Java', 'Spring Boot 3.x', 'Apache Kafka', 'Telecom SOM', 'OSS/BSS', 'REST APIs', 'Devin AI', 'Windsurf IDE'],
    },
    {
      id: 'bosch',
      domain: 'smartgrid',
      domainLabel: 'Smart Grid IoT & Cloud',
      color: 'var(--accent-amber)',
      borderColor: 'rgba(245,158,11,0.4)',
      title: 'Software Specialist',
      company: 'Intelliswift Software',
      extra: 'External Employee at Bosch',
      roleType: 'Client Deployment: Bosch Engineering',
      project: 'Smart Meter IoT Cloud Platform',
      date: 'Sep 2024 – Feb 2025',
      duration: durations.bosch.calculatedDuration,
      bullets: [
        ['Developed and maintained high-reliability', 'RESTful APIs', 'to enable seamless bidirectional interaction between the smart meter IoT cloud platform and external utility systems.'],
        ['Implemented automated', 'cron job schedulers', 'to orchestrate periodic tasks, batch data aggregations, and optimize overall platform throughput.'],
        ['Executed the mission-critical database migration from', 'MySQL to PostgreSQL', 'ensuring schema consistency, controlled rollout, and query optimization.'],
        ['Acquired in-depth working knowledge of', 'AWS Cloud infrastructure', ', including AWS API Gateway configurations and deployment pipelines.'],
      ],
      tags: ['Java', 'RESTful APIs', 'MySQL ➔ PostgreSQL', 'Cron Schedulers', 'AWS API Gateway', 'Smart Grid IoT'],
    },
    {
      id: 'tataelxsi',
      domain: 'iot',
      domainLabel: 'Automotive Connected Vehicles IoT',
      color: 'var(--accent-cyan)',
      borderColor: 'rgba(6,182,212,0.4)',
      title: 'Software Specialist',
      company: 'Tata Elxsi',
      roleType: 'Core Engineering',
      project: 'Connected Vehicle Platform IoT Project',
      date: 'Jun 2021 – Aug 2024',
      duration: durations.tataElxsi.calculatedDuration,
      bullets: [
        ['Developed the', 'Firmware Over-The-Air (FOTA) trigger API', 'and engineered robust Northbound/Southbound microservice communication layers for vehicle cloud infrastructure.'],
        ['Integrated the', 'MQTT protocol for real-time, bidirectional telemetry communication', 'between cloud platforms and connected vehicle ECUs.'],
        ['Created high-performance', 'RESTful APIs', 'for seamless interaction between vehicle cloud services and external systems.'],
        ['Implemented automated', 'cron job schedulers', 'for background maintenance tasks, vehicle health monitoring, and system optimization.'],
        ['Leveraged', 'Apache Kafka messaging', 'for asynchronous, fault-tolerant event-driven communication across connected vehicle microservices.'],
        ['Utilized', 'Redis for distributed L2 caching', 'to support low-latency vehicle state retrieval and reduce database load.'],
      ],
      tags: ['Java', 'FOTA Trigger APIs', 'MQTT Protocol', 'Apache Kafka', 'Redis L2 Cache', 'Northbound / Southbound', 'Connected Vehicles'],
    },
  ];

  const filteredJobs = filter === 'all' ? JOBS : JOBS.filter(j => j.domain === filter);

  return (
    <section id="experience" className="section" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container" ref={ref}>
        
        {/* Section Header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <span className="section-label">
              <i className="fa-solid fa-briefcase" />
              02. Professional Work History
            </span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginTop: '4px' }}>
              Enterprise Experience Timeline
            </h2>
          </div>

          {/* Domain Filter Switcher */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            <button onClick={() => setFilter('all')} className={`domain-tab ${filter === 'all' ? 'active' : ''}`} aria-pressed={filter === 'all'}>All Roles</button>
            <button onClick={() => setFilter('iot')} className={`domain-tab ${filter === 'iot' ? 'active' : ''}`} aria-pressed={filter === 'iot'}>🚗 Automotive IoT</button>
            <button onClick={() => setFilter('telecom')} className={`domain-tab ${filter === 'telecom' ? 'active' : ''}`} aria-pressed={filter === 'telecom'}>📡 Telecom SOM</button>
            <button onClick={() => setFilter('smartgrid')} className={`domain-tab ${filter === 'smartgrid' ? 'active' : ''}`} aria-pressed={filter === 'smartgrid'}>⚡ Smart Grid</button>
          </div>
        </div>

        {/* Vertical Timeline */}
        <div className="timeline">
          <AnimatePresence mode="popLayout">
            {filteredJobs.map((job, i) => (
              <motion.div
                key={job.id}
                layout
                className="experience-card"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                style={{ marginBottom: i < filteredJobs.length - 1 ? '2.5rem' : 0 }}
              >
                {/* Glowing Node */}
                <div className="timeline-node" style={{
                  background: job.color, borderColor: job.color,
                  boxShadow: `0 0 14px ${job.color}`,
                }} />

                <div className="experience-inner" style={{ border: `1px solid ${job.borderColor}` }}>
                  
                  {/* Header */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '0.85rem' }}>
                    <div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        {job.current && (
                          <span style={{
                            padding: '2px 8px', borderRadius: '4px',
                            fontSize: '0.6rem', fontFamily: 'var(--font-mono)', fontWeight: 700,
                            background: 'var(--accent-emerald-glow)', color: 'var(--accent-emerald)',
                            border: '1px solid rgba(16,185,129,0.3)',
                          }}>CURRENT ROLE</span>
                        )}
                        <span style={{
                          padding: '2px 8px', borderRadius: '4px',
                          fontSize: '0.6rem', fontFamily: 'var(--font-mono)', fontWeight: 700,
                          background: `${job.color}15`, color: job.color,
                          border: `1px solid ${job.color}35`,
                        }}>{job.domainLabel}</span>
                      </div>

                      <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff' }}>{job.title}</h3>
                      
                      <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <i className="fa-solid fa-building" style={{ fontSize: '0.72rem', color: job.color }} />
                          <strong style={{ color: '#fff' }}>{job.company}</strong>
                        </span>
                        {job.extra && (
                          <>
                            <span style={{ color: 'var(--text-muted)' }}>·</span>
                            <span style={{ color: job.color, fontFamily: 'var(--font-mono)', fontSize: '0.7rem', background: `${job.color}12`, padding: '1px 7px', borderRadius: '4px' }}>{job.extra}</span>
                          </>
                        )}
                      </div>

                      <div style={{ color: 'var(--text-dim)', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', marginTop: '3px' }}>
                        {job.project}
                      </div>
                    </div>

                    <div style={{
                      fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#fff',
                      background: 'var(--surface-dark)', padding: '5px 12px', borderRadius: '6px',
                      border: '1px solid var(--border-dim)', display: 'flex', alignItems: 'center', gap: '6px',
                      flexShrink: 0,
                    }}>
                      <i className="fa-regular fa-calendar" style={{ fontSize: '0.68rem', color: job.color }} />
                      <span>{job.date}</span>
                      <span style={{ color: job.color, fontWeight: 700 }}>• {job.duration}</span>
                    </div>
                  </div>

                  {/* Bullets */}
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', margin: '1rem 0', fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    {job.bullets.map((b, bi) => (
                      <li key={bi} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <span style={{ color: job.color, fontFamily: 'var(--font-mono)', marginTop: '2px', flexShrink: 0 }}>❯</span>
                        <span>{b[0]} {b[1] && <strong style={{ color: '#fff', fontWeight: 600 }}>{b[1]}</strong>} {b[2]}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', paddingTop: '0.85rem', borderTop: '1px solid var(--border-subtle)' }}>
                    {job.tags.map((t) => (
                      <span key={t} className="tech-tag" style={{ fontSize: '0.65rem' }}>{t}</span>
                    ))}
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
