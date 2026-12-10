import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import useInView from '../hooks/useInView';
import { getTotalCareerExperience, getRoleDurations, TATA_ELXSI_YEARS_LABEL } from '../utils/experienceCalculator';
import { playClickSound } from '../utils/soundFx';

const SUGGESTIONS = ['help', 'iot', 'telecom', 'smartgrid', 'fota', 'som', 'kafka', 'experience', 'skills', 'bench', 'education', 'contact'];

const escapeHtml = (value) => value
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const getCommands = () => {
  const exp = getTotalCareerExperience();
  const roles = getRoleDurations();
  return {
    help: () => `
<span style="color:var(--accent-emerald);font-weight:bold">Siddesh-CLI v5.2 — Available Commands:</span>
  <span style="color:var(--accent-cyan);font-weight:bold">iot</span>         - Automotive Connected Vehicle Platform & FOTA architecture (Tata Elxsi - ${roles.tataElxsi.compactString})
  <span style="color:var(--accent-emerald);font-weight:bold">telecom</span>     - Telecom OSS/BSS SOM & Kafka microservices architecture (6D Tech)
  <span style="color:var(--accent-amber);font-weight:bold">smartgrid</span>   - Smart Meter IoT, Cron aggregation & PostgreSQL migration (Bosch)
  <span style="color:var(--accent-cyan);font-weight:bold">fota</span>        - Firmware Over-The-Air (FOTA) trigger API details & MQTT protocol
  <span style="color:var(--accent-emerald);font-weight:bold">som</span>         - Telecom Service Order Management lifecycle & state machine
  <span style="color:var(--accent-purple);font-weight:bold">kafka</span>       - Apache Kafka partitioned event streaming & consumer scaling
  <span style="color:var(--text-secondary);font-weight:bold">experience</span>  - Full ${exp.totalYearsFormatted} (${exp.liveDurationString}) work history & enterprise impact
  <span style="color:var(--text-secondary);font-weight:bold">skills</span>      - Comprehensive technical skills matrix & proficiency
  <span style="color:var(--accent-emerald);font-weight:bold">bench</span>       - View illustrative event-stream benchmark example
  <span style="color:var(--text-secondary);font-weight:bold">education</span>   - Academic credentials (B.E., Class XII, Class X)
  <span style="color:var(--text-secondary);font-weight:bold">contact</span>     - Direct channels, email, phone & social profiles
  <span style="color:var(--accent-rose);font-weight:bold">clear</span>       - Clear shell output buffer`,

    iot: () => `
<strong style="color:var(--accent-cyan)">🚗 Automotive Connected Vehicle Platform & FOTA (Tata Elxsi - ${roles.tataElxsi.compactString}):</strong>
• Built Firmware Over-The-Air (FOTA) trigger APIs and Northbound/Southbound microservice cloud infrastructure.
• Integrated MQTT protocol for bidirectional real-time vehicle-to-cloud communication.
• Implemented low-latency vehicle state caching with a Redis L2 cache layer.
• Built asynchronous, decoupled microservice event buses using Apache Kafka.
• Developed automated cron job schedulers for platform health checks and vehicle state optimization.`,

    telecom: () => `
<strong style="color:var(--accent-emerald)">📡 Telecom OSS/BSS Service Order Management (SOM) Core (6D Technologies):</strong>
• Scaling core Telecom Service Order Management (SOM) platform for end-to-end telecom service lifecycles.
• Developing Java & Spring Boot microservices for order orchestration and automated fulfillment.
• Implemented Kafka-based event-driven architecture for resilient inter-service messaging.
• Designed and integrated high-throughput REST APIs for order provisioning workflows.
• Utilizing Devin and Windsurf AI IDEs to accelerate feature development and streamline code reviews.`,

    smartgrid: () => `
<strong style="color:var(--accent-amber)">⚡ Smart Grid & Smart Meter IoT (Intelliswift / Bosch):</strong>
• Developed RESTful interaction APIs for smart energy meter cloud infrastructure.
• Automated high-volume batch rollups using custom cron job schedulers.
• Successfully executed database migration from MySQL to PostgreSQL with controlled rollout.
• Configured and deployed cloud interaction endpoints utilizing AWS API Gateway.`,

    fota: () => `
<strong style="color:var(--accent-cyan)">FOTA (Firmware Over-The-Air) Trigger Architecture:</strong>
• Protocol: MQTT over TLS for bidirectional cloud-to-vehicle pipe.
• Cache: Low-latency Redis L2 cache for rapid ECU state validation.
• Verification: SHA-256 binary checksum validation & automated rollback handling.`,

    som: () => `
<strong style="color:var(--accent-emerald)">Telecom SOM (Service Order Management) Engine:</strong>
• Ingress: REST API Gateway with distributed idempotency tokens.
• Decomposition: Kafka topic queues with partitioned consumer scaling.
• Provisioning: Asynchronous Northbound BSS & Southbound network fulfillment.`,

    kafka: () => `
<strong style="color:var(--accent-purple)">Kafka Event-Driven Architecture:</strong>
• Topic partitioning designed for strict ordering and parallel scaling.
• Durable event persistence for telecom audit trails and billing reconciliation.
• Low-latency event dispatch across decoupled microservices.`,

    experience: () => `
<strong style="color:#fff">Total Career Experience: ${exp.totalYearsFormatted} (${exp.liveDurationString})</strong>
1. <strong style="color:var(--accent-emerald)">6D Technologies</strong> (Mar 2025 – Present) | Software Specialist
   • Telecom SOM platform, Java, Spring Boot, Apache Kafka, Devin/Windsurf AI
2. <strong style="color:var(--accent-amber)">Intelliswift Software / Bosch</strong> (Sep 2024 – Feb 2025 • ${roles.bosch.compactString}) | Software Specialist
   • Smart Meter IoT REST APIs, MySQL to PostgreSQL Migration, AWS API Gateway
3. <strong style="color:var(--accent-cyan)">Tata Elxsi</strong> (Jun 2021 – Aug 2024 • ${roles.tataElxsi.compactString}) | Software Specialist
   • Connected Vehicle Platform, FOTA Trigger APIs, MQTT, Redis, Apache Kafka`,

    skills: () => `
<strong style="color:var(--accent-emerald)">Languages & Frameworks:</strong> Java (Core/Adv), SQL, Spring Boot, Spring Framework, RESTful APIs, Microservices
<strong style="color:var(--accent-cyan)">Streaming & Caching:</strong> Apache Kafka, MQTT Protocol, Redis L2 Cache, Event-Driven Architecture
<strong style="color:var(--accent-amber)">Databases & Cloud:</strong> PostgreSQL, MySQL, MongoDB, Apache Cassandra, AWS API Gateway, Linux
<strong style="color:var(--accent-purple)">Domains & AI:</strong> Connected Vehicles IoT, Telecom SOM, Smart Grid, Devin AI, Windsurf IDE`,

    bench: () => `
<span style="color:var(--accent-emerald);font-weight:bold">Illustrative Event-Stream Benchmark Example (not live telemetry)...</span>
[Illustrative Example Result — values are simulated]
• Throughput: 14,840 msgs/sec
• P99 Latency: 11.2ms
• Redis L2 Cache Hit: 99.6%
• Kafka Consumer Lag: 0 msgs
• Status: ALL CLUSTER NODES NOMINAL & OPTIMAL.`,

    education: () => `
• Bachelor of Engineering (B.E.) — Don Bosco Institute of Tech | VTU (2020) | CGPA: 6.71
• Pre-University Course (Class XII) — Bipin Chikkati PU College | PUE (2016) | 76%
• Secondary School (Class X) — Loyola High School | KSEEB (2014) | 83%`,

    contact: () => `
• Email:    siddesh3664@gmail.com
• Phone:    +91-8660541832
• LinkedIn: https://www.linkedin.com/in/siddesh-vc-0065a8189/
• GitHub:   https://github.com/Siddesh-3664
• Location: Bengaluru, Karnataka, India`,
  };
};

export default function Terminal() {
  const [sectionRef, inView] = useInView({ threshold: 0.1 });
  const exp = getTotalCareerExperience();
  const [output, setOutput] = useState([
    { type: 'system', html: `<span style="color:var(--accent-emerald);font-weight:bold">Siddesh Veerappa Chavadi — Engineering CLI Shell [v5.2.0 • ${exp.totalYearsFormatted}]</span>` },
    { type: 'system', html: `<span style="color:var(--text-muted)">Domains: <span style="color:var(--accent-cyan)">🚗 Automotive IoT (${TATA_ELXSI_YEARS_LABEL})</span> | <span style="color:var(--accent-emerald)">📡 Telecom SOM</span> | <span style="color:var(--accent-amber)">⚡ Smart Grid</span></span>` },
    { type: 'system', html: '<span style="color:var(--text-secondary)">Type <span style="color:var(--accent-cyan);font-weight:bold">help</span> or click any suggestion chip below:</span>' },
  ]);
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef(null);
  const outputRef = useRef(null);

  const executeCmd = (cmdString) => {
    const raw = cmdString.trim();
    if (!raw) return;
    playClickSound();

    const newHist = [...history, raw];
    setHistory(newHist);
    setHistIdx(newHist.length);

    const cmd = raw.toLowerCase();
    const escapedRaw = escapeHtml(raw);
    const promptLine = { type: 'prompt', html: `<span style="color:var(--accent-emerald)">visitor@siddesh-sys:~$</span> ${escapedRaw}` };

    if (cmd === 'clear') {
      setOutput([]);
      return;
    }

    const commands = getCommands();
    const result = commands[cmd];
    let resultLine;
    if (result) {
      resultLine = { type: 'output', html: result() };
    } else {
      resultLine = { type: 'error', html: `<span style="color:var(--accent-rose)">command not found: '${escapedRaw}'. Type <span style="color:var(--accent-cyan);font-weight:bold">help</span> for a list of valid commands.</span>` };
    }

    setOutput(prev => [...prev, promptLine, resultLine]);
    setTimeout(() => { if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight; }, 40);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') {
      executeCmd(e.target.value);
      e.target.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (histIdx > 0) {
        const ni = histIdx - 1;
        setHistIdx(ni);
        e.target.value = history[ni];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx < history.length - 1) {
        const ni = histIdx + 1;
        setHistIdx(ni);
        e.target.value = history[ni];
      } else {
        setHistIdx(history.length);
        e.target.value = '';
      }
    }
  };

  return (
    <section id="terminal" className="section" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container" ref={sectionRef}>
        
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">
            <i className="fa-solid fa-terminal" />
            07. Interactive Multi-Domain CLI Shell
          </span>
          <div className="section-line" />
        </div>

        <motion.div
          className="terminal-window"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div style={{ padding: '12px 16px', background: 'var(--surface-dark)', borderBottom: '1px solid var(--border-dim)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="terminal-dots">
              <span className="terminal-dot red" />
              <span className="terminal-dot yellow" />
              <span className="terminal-dot green" />
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-dim)' }}>siddesh-cli — bash — 80x24 (Multi-Domain Edition)</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--accent-emerald)', background: 'var(--accent-emerald-glow)', padding: '2px 8px', borderRadius: '4px', fontWeight: 700 }}>INTERACTIVE</span>
          </div>

          {/* Terminal Output */}
          <div
            ref={outputRef}
            onClick={() => inputRef.current?.focus()}
            aria-live="polite"
            style={{
              padding: '1.25rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
              background: 'var(--bg-carbon-95)', minHeight: '260px', maxHeight: '380px',
              overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '6px', cursor: 'text',
            }}
          >
            {output.map((line, i) => (
              <div key={i} dangerouslySetInnerHTML={{ __html: line.html }} style={{ lineHeight: 1.65, whiteSpace: 'pre-wrap', color: 'var(--text-secondary)' }} />
            ))}
          </div>

          {/* Suggestion Chips */}
          <div style={{ padding: '8px 16px', background: 'var(--surface-card)', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '0.62rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Click Suggestion:</span>
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => executeCmd(s)}
                style={{
                  padding: '2px 8px', borderRadius: '4px', fontSize: '0.65rem', fontFamily: 'var(--font-mono)',
                  background: 'var(--surface-dark)', border: '1px solid var(--border-dim)', color: 'var(--accent-cyan)',
                  cursor: 'pointer', transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => { e.target.style.borderColor = 'var(--accent-emerald)'; e.target.style.color = '#fff'; }}
                onMouseLeave={(e) => { e.target.style.borderColor = 'var(--border-dim)'; e.target.style.color = 'var(--accent-cyan)'; }}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Input */}
          <div style={{ padding: '12px 16px', background: 'var(--surface-dark)', borderTop: '1px solid var(--border-dim)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', flexShrink: 0, fontWeight: 700 }}>visitor@siddesh-sys:~$</span>
            <input
              ref={inputRef}
              type="text"
              onKeyDown={handleKey}
              placeholder="Type a command (try 'iot', 'telecom', 'smartgrid', 'bench', 'help')..."
              aria-label="Terminal command input"
              autoComplete="off"
              spellCheck="false"
              style={{
                flex: 1, background: 'transparent', border: 'none', outline: 'none',
                color: '#fff', fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
              }}
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
