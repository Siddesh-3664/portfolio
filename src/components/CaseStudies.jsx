import { motion } from 'framer-motion';
import useInView from '../hooks/useInView';

// Content is restructured from the same facts stated in the Experience section:
// no quantitative claims, no invented outcomes. Challenge text frames the
// problem space; approach items mirror the validated role bullets.
const CASE_STUDIES = [
  {
    id: 'fota',
    number: '01',
    domain: 'Automotive IoT — Tata Elxsi',
    color: 'var(--accent-cyan)',
    borderColor: 'rgba(6,182,212,0.4)',
    icon: 'fa-car-side',
    title: 'Firmware Over-The-Air Orchestration for Connected Vehicles',
    challenge: 'Vehicle ECUs are embedded, intermittently connected targets. Triggering and tracking firmware updates requires reliable cloud-to-vehicle command delivery and continuous telemetry, not just a one-way push.',
    approach: [
      ['Developed the', 'FOTA trigger API', 'with Northbound/Southbound microservice communication layers for the vehicle cloud.'],
      ['Integrated', 'MQTT', 'for real-time bidirectional telemetry between cloud platforms and vehicle ECUs.'],
      ['Leveraged', 'Apache Kafka', 'for asynchronous, fault-tolerant event-driven communication across vehicle microservices.'],
      ['Implemented', 'Redis distributed L2 caching', 'for low-latency vehicle state retrieval and reduced database load.'],
    ],
    outcome: 'Event-driven orchestration designed for fault tolerance, with cached vehicle state enabling low-latency reads on the production connected-vehicle platform.',
    tags: ['FOTA APIs', 'MQTT', 'Kafka', 'Redis L2', 'Microservices'],
  },
  {
    id: 'migration',
    number: '02',
    domain: 'Smart Grid IoT — Intelliswift / Bosch',
    color: 'var(--accent-amber)',
    borderColor: 'rgba(245,158,11,0.4)',
    icon: 'fa-database',
    title: 'MySQL to PostgreSQL Migration on a Smart Meter Cloud Platform',
    challenge: 'A live smart meter IoT platform depended on its relational datastore. Moving from MySQL to PostgreSQL required preserving schema consistency and query behavior without an uncontrolled cutover.',
    approach: [
      ['Executed the', 'MySQL to PostgreSQL migration', 'with schema consistency, controlled rollout, and query optimization.'],
      ['Developed and maintained', 'RESTful APIs', 'for bidirectional interaction between the meter cloud and external utility systems.'],
      ['Implemented automated', 'cron job schedulers', 'for periodic tasks and batch data aggregation.'],
      ['Configured', 'AWS API Gateway', 'cloud endpoints and deployment pipelines.'],
    ],
    outcome: 'A controlled, consistency-preserving migration path with optimized queries, automated batch rollups, and gateway-managed cloud endpoints.',
    tags: ['MySQL ➔ PostgreSQL', 'Migration', 'Cron Batching', 'AWS API Gateway'],
  },
  {
    id: 'som',
    number: '03',
    domain: 'Telecom OSS/BSS — 6D Technologies (Current)',
    color: 'var(--accent-emerald)',
    borderColor: 'rgba(16,185,129,0.4)',
    icon: 'fa-tower-cell',
    title: 'Service Order Lifecycle Orchestration in Telecom SOM',
    challenge: 'Telecom service orders span multi-step provisioning workflows across interacting systems. Order lifecycle management needs asynchronous, decoupled coordination between service domains rather than brittle point-to-point coupling.',
    approach: [
      ['Architecting and scaling the', 'Telecom SOM platform', 'for end-to-end service lifecycle management.'],
      ['Developing', 'Java and Spring Boot', 'microservices for distributed order orchestration and automated provisioning.'],
      ['Implementing', 'Kafka-based event-driven architecture', 'for asynchronous, decoupled communication between service domains.'],
      ['Designing and integrating', 'REST APIs', 'for order processing and Northbound/Southbound integrations.'],
    ],
    outcome: 'Current role — orchestration architecture in active development, delivered with an AI-assisted engineering workflow (Devin AI, Windsurf IDE).',
    tags: ['Telecom SOM', 'Spring Boot 3.x', 'Kafka', 'Order Orchestration'],
  },
];

export default function CaseStudies() {
  const [ref, inView] = useInView({ threshold: 0.05 });

  return (
    <section id="case-studies" className="section" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container" ref={ref}>
        <div style={{ marginBottom: '2rem' }}>
          <span className="section-label">
            <i className="fa-solid fa-diagram-project" />
            03. Selected Engineering Work
          </span>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginTop: '4px' }}>
            Case Studies: Problem → Approach → Outcome
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '6px', maxWidth: '640px' }}>
            Real work from the three domains, restructured for depth. Outcomes are described qualitatively — no invented metrics.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {CASE_STUDIES.map((cs, i) => (
            <motion.article
              key={cs.id}
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="experience-inner"
              style={{ border: `1px solid ${cs.borderColor}`, borderLeft: `3px solid ${cs.color}` }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px', marginBottom: '4px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: cs.color, letterSpacing: '0.08em' }}>
                  CASE {cs.number} · {cs.domain.toUpperCase()}
                </span>
                <i className={`fa-solid ${cs.icon}`} style={{ color: cs.color, opacity: 0.6 }} aria-hidden="true" />
              </div>

              <h3 style={{ color: '#fff', fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.9rem' }}>
                {cs.title}
              </h3>

              <div style={{ marginBottom: '0.9rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '4px' }}>
                  THE PROBLEM
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6, margin: 0 }}>
                  {cs.challenge}
                </p>
              </div>

              <div style={{ marginBottom: '0.9rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '4px' }}>
                  THE APPROACH
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', margin: 0, padding: 0, fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                  {cs.approach.map((b, j) => (
                    <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <span style={{ color: cs.color, fontFamily: 'var(--font-mono)', marginTop: '2px', flexShrink: 0 }}>❯</span>
                      <span>{b[0]} <strong style={{ color: '#fff', fontWeight: 600 }}>{b[1]}</strong> {b[2]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginBottom: '0.9rem' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: '4px' }}>
                  THE OUTCOME
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6, margin: 0 }}>
                  {cs.outcome}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', paddingTop: '0.85rem', borderTop: '1px solid var(--border-subtle)' }}>
                {cs.tags.map((tag) => (
                  <span key={tag} className="tech-tag" style={{ fontSize: '0.65rem' }}>{tag}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
