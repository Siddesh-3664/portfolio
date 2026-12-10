import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import useInView from '../hooks/useInView';

const MONO = 'var(--font-mono)';

// ---------- Tokenizer playground (approximate, honestly labeled) ----------
function tokenizeApprox(text) {
  const tokens = [];
  const re = /(\s+|[A-Za-z]+|\d+|[^\sA-Za-z\d])/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    const piece = m[0];
    if (/^\s+$/.test(piece)) continue;
    if (/^[A-Za-z]{6,}$/.test(piece)) {
      for (let i = 0; i < piece.length; i += 4) tokens.push(piece.slice(i, i + 4));
    } else {
      tokens.push(piece);
    }
  }
  return tokens;
}

const TOKEN_COLORS = ['#10b981', '#06b6d4', '#a855f7', '#f59e0b', '#f43f5e'];

function TokenizerDemo() {
  const [text, setText] = useState('Kafka streams events into PostgreSQL');
  const tokens = tokenizeApprox(text);
  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, 160))}
        aria-label="Text to tokenize"
        style={{ width: '100%', background: 'var(--surface-dark)', border: '1px solid var(--border-dim)', borderRadius: '8px', padding: '8px 10px', color: '#fff', fontSize: '0.8rem', fontFamily: MONO, marginBottom: '10px' }}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', minHeight: '34px', marginBottom: '8px' }}>
        {tokens.map((t, i) => (
          <motion.span key={`${i}-${t}`} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            style={{ padding: '3px 7px', borderRadius: '5px', fontSize: '0.72rem', fontFamily: MONO, background: `${TOKEN_COLORS[i % 5]}18`, color: TOKEN_COLORS[i % 5], border: `1px solid ${TOKEN_COLORS[i % 5]}45` }}>
            {t}
          </motion.span>
        ))}
      </div>
      <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontFamily: MONO }}>
        ≈ {tokens.length} tokens · simplified illustration — production tokenizers use BPE with model-specific vocabularies
      </div>
    </div>
  );
}

// ---------- Mini RAG demo: real keyword retrieval over resume chunks ----------
const CHUNKS = [
  { id: 'C1', text: 'Tata Elxsi: FOTA trigger APIs, MQTT telemetry, Redis L2 cache, Kafka event buses for connected vehicles.' },
  { id: 'C2', text: 'Bosch (Intelliswift): MySQL to PostgreSQL migration, cron batch schedulers, AWS API Gateway for smart meters.' },
  { id: 'C3', text: '6D Technologies: telecom Service Order Management, Spring Boot microservices, Kafka order orchestration.' },
  { id: 'C4', text: 'Skills: Java, SQL, Spring Boot 3.x, Kafka, MQTT, Redis, PostgreSQL, MongoDB, Cassandra, AWS.' },
  { id: 'C5', text: 'AI workflow: Devin, Codex, Claude and Windsurf for feature delivery and automated code review.' },
];

function scoreChunk(query, chunk) {
  const words = query.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 2);
  return words.reduce((acc, w) => acc + (chunk.text.toLowerCase().includes(w) ? 1 : 0), 0);
}

function RagDemo() {
  const [q, setQ] = useState('Where did he work with Kafka?');
  const [stage, setStage] = useState(0);
  const scored = CHUNKS.map((c) => ({ ...c, score: scoreChunk(q, c) })).sort((a, b) => b.score - a.score);
  const top = scored.filter((c) => c.score > 0).slice(0, 2);

  useEffect(() => {
    setStage(0);
    const timers = [1, 2, 3].map((s) => setTimeout(() => setStage(s), s * 900));
    return () => timers.forEach(clearTimeout);
  }, [q]);

  const stages = ['1 · QUERY', '2 · RETRIEVE', '3 · AUGMENT', '4 · GENERATE'];
  return (
    <div>
      <input value={q} onChange={(e) => setQ(e.target.value.slice(0, 90))} aria-label="RAG question"
        style={{ width: '100%', background: 'var(--surface-dark)', border: '1px solid var(--border-dim)', borderRadius: '8px', padding: '8px 10px', color: '#fff', fontSize: '0.8rem', fontFamily: MONO, marginBottom: '10px' }} />
      <div style={{ display: 'flex', gap: '5px', marginBottom: '10px', flexWrap: 'wrap' }}>
        {stages.map((st, i) => (
          <span key={st} style={{ fontSize: '0.6rem', fontFamily: MONO, padding: '2px 8px', borderRadius: '4px', border: `1px solid ${stage >= i ? 'var(--accent-emerald)' : 'var(--border-dim)'}`, color: stage >= i ? 'var(--accent-emerald)' : 'var(--text-dim)', transition: 'all 0.3s' }}>{st}</span>
        ))}
      </div>
      {stage >= 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '8px' }}>
          {scored.map((c) => (
            <motion.div key={c.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
              style={{ fontSize: '0.68rem', fontFamily: MONO, padding: '5px 8px', borderRadius: '6px', border: `1px solid ${top.includes(c) && stage >= 2 ? 'var(--accent-emerald)' : 'var(--border-subtle)'}`, background: top.includes(c) && stage >= 2 ? 'rgba(16,185,129,0.08)' : 'transparent', color: 'var(--text-muted)', opacity: c.score === 0 ? 0.45 : 1 }}>
              <span style={{ color: 'var(--accent-cyan)' }}>{c.id}</span> score:{c.score} — {c.text.slice(0, 64)}…
            </motion.div>
          ))}
        </div>
      )}
      {stage >= 3 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: '0.68rem', fontFamily: MONO, color: 'var(--accent-emerald)', padding: '6px 8px', background: 'rgba(16,185,129,0.07)', borderRadius: '6px' }}>
          → top {top.length || 0} chunk(s) injected into the prompt; the model answers grounded in them. Production RAG uses vector embeddings instead of keyword overlap — same retrieval idea.
        </motion.div>
      )}
    </div>
  );
}

// ---------- Tool calling flow animation ----------
const TOOL_STEPS = [
  { label: 'USER', color: 'var(--accent-cyan)', text: '"What will his experience be in March 2028?"' },
  { label: 'LLM', color: 'var(--accent-purple)', text: 'tool_call: compute_experience({ from: "2021-06-01", to: "2028-03-01" })' },
  { label: 'TOOL', color: 'var(--accent-amber)', text: '{ years: 6, months: 9 }  ← deterministic code, not the model' },
  { label: 'LLM', color: 'var(--accent-purple)', text: '"By March 2028, he will have ≈ 6 years 9 months of experience."' },
];

function ToolCallDemo() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % (TOOL_STEPS.length + 2)), 1400);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {TOOL_STEPS.map((st, i) => (
        <motion.div key={i} animate={{ opacity: step > i ? 1 : 0.18, x: step > i ? 0 : -6 }} transition={{ duration: 0.35 }}
          style={{ fontSize: '0.68rem', fontFamily: MONO, padding: '6px 9px', borderRadius: '6px', border: `1px solid ${st.color}40`, background: `${st.color}0d` }}>
          <span style={{ color: st.color, fontWeight: 700 }}>{st.label} → </span>
          <span style={{ color: 'var(--text-secondary)' }}>{st.text}</span>
        </motion.div>
      ))}
    </div>
  );
}

// ---------- AI toolchain ----------
const TOOLS = [
  { name: 'Devin', role: 'Autonomous feature delivery & code review', color: 'var(--accent-emerald)', icon: 'fa-robot' },
  { name: 'Claude', role: 'Pair programming, design review & reasoning', color: 'var(--accent-amber)', icon: 'fa-brain' },
  { name: 'Codex', role: 'Code generation & refactoring workflows', color: 'var(--accent-cyan)', icon: 'fa-code' },
  { name: 'Windsurf', role: 'AI-native IDE — daily driver at 6D Tech', color: 'var(--accent-purple)', icon: 'fa-wind' },
];

export default function AILab() {
  const [ref, inView] = useInView({ threshold: 0.05 });
  const cards = [
    { title: 'Tokenizer Playground', icon: 'fa-scissors', color: 'var(--accent-cyan)', body: <TokenizerDemo />, note: 'Type anything — watch it split into approximate tokens.' },
    { title: 'Mini RAG — Live Retrieval', icon: 'fa-magnifying-glass', color: 'var(--accent-emerald)', body: <RagDemo />, note: 'Real retrieval scoring over my actual resume chunks.' },
    { title: 'Tool Calling Anatomy', icon: 'fa-gears', color: 'var(--accent-amber)', body: <ToolCallDemo />, note: 'How agents call deterministic tools instead of guessing.' },
  ];
  return (
    <section id="ai-lab" className="section" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container" ref={ref}>
        <div style={{ marginBottom: '2rem' }}>
          <span className="section-label"><i className="fa-solid fa-brain" /> 08. AI Engineering Lab</span>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginTop: '4px' }}>How I Work With AI — Interactive</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '6px', maxWidth: '660px' }}>
            Not just buzzwords — hands-on demos of the concepts behind the AI-assisted workflow I use daily. Even SID-E, the robot in the corner, runs on this pipeline.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1.75rem' }}>
          {TOOLS.map((t) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4 }}
              style={{ flex: '1 1 180px', padding: '10px 12px', borderRadius: '10px', border: `1px solid ${t.color}35`, background: `${t.color}08` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '3px' }}>
                <i className={`fa-solid ${t.icon}`} style={{ color: t.color, fontSize: '0.8rem' }} />
                <strong style={{ color: '#fff', fontSize: '0.82rem' }}>{t.name}</strong>
              </div>
              <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)', fontFamily: MONO }}>{t.role}</div>
            </motion.div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.1rem' }}>
          {cards.map((c, i) => (
            <motion.div key={c.title} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="experience-inner" style={{ border: `1px solid ${c.color}30` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <i className={`fa-solid ${c.icon}`} style={{ color: c.color, fontSize: '0.85rem' }} />
                <h3 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700 }}>{c.title}</h3>
              </div>
              <div style={{ fontSize: '0.66rem', color: 'var(--text-dim)', fontFamily: MONO, marginBottom: '10px' }}>{c.note}</div>
              {c.body}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
