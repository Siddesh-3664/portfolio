import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { getTotalCareerExperience, calculateExperience, SIXD_TECH_START, TATA_ELXSI_YEARS_LABEL } from '../utils/experienceCalculator';
import { playClickSound } from '../utils/soundFx';

const ROTATING_TITLES = [
  { text: `Automotive Connected Vehicles & FOTA (Tata Elxsi - ${TATA_ELXSI_YEARS_LABEL})`, color: 'var(--accent-cyan)' },
  { text: 'Telecom OSS/BSS Service Order Management (6D Tech)', color: 'var(--accent-emerald)' },
  { text: 'Smart Grid IoT Cloud & Database Migration (Bosch)', color: 'var(--accent-amber)' },
  { text: 'Java, Spring Boot & Kafka Event-Driven Architecture', color: 'var(--accent-purple)' },
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [hudTab, setHudTab] = useState('iot');
  const [exp, setExp] = useState(getTotalCareerExperience());
  const [currentRoleExp, setCurrentRoleExp] = useState(calculateExperience(SIXD_TECH_START));
  const [now, setNow] = useState(new Date());
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return undefined;
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % ROTATING_TITLES.length);
    }, 3600);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  useEffect(() => {
    const clockTimer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    const expTimer = setInterval(() => {
      setExp(getTotalCareerExperience());
      setCurrentRoleExp(calculateExperience(SIXD_TECH_START));
    }, 3600000);

    return () => {
      clearInterval(clockTimer);
      clearInterval(expTimer);
    };
  }, []);

  const handleTabChange = (tabKey) => {
    playClickSound();
    setHudTab(tabKey);
  };

  return (
    <section id="hero" style={{ minHeight: 'calc(100vh - 60px)', paddingTop: '5.5rem', paddingBottom: '3.5rem', display: 'flex', alignItems: 'center', position: 'relative' }}>
      <div className="container">
        <div className="hero-grid">
          
          {/* Left Column: Clean, Polished Executive Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="hero-left"
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
          >
            {/* Top Pill Badges */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
              <div
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  padding: '5px 14px', borderRadius: '9999px',
                  background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.35)',
                  fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent-emerald)', fontWeight: 700,
                  boxShadow: '0 0 16px rgba(16, 185, 129, 0.12)',
                }}
              >
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-emerald)' }} className="animate-pulse-dot" />
                SOFTWARE SPECIALIST
              </div>
              
              <div
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  padding: '5px 12px', borderRadius: '9999px',
                  background: 'rgba(6, 182, 212, 0.08)', border: '1px solid rgba(6, 182, 212, 0.35)',
                  fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--accent-cyan)', fontWeight: 600,
                  boxShadow: '0 0 16px rgba(6, 182, 212, 0.12)',
                }}
              >
                <i className="fa-solid fa-bolt" style={{ fontSize: '0.65rem' }} />
                <span>{exp.totalYearsFormatted} LIVE EXP</span>
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="hero-title" style={{ fontWeight: 800, letterSpacing: '-0.04em', color: '#fff', lineHeight: 1.08, margin: 0 }}>
              Siddesh Veerappa <br />
              <span className="text-gradient">Chavadi</span>
            </h1>

            {/* Dynamic Rotating Specialty */}
            <div className="rotating-title-shell">
              <AnimatePresence mode="wait">
                <motion.div
                  key={titleIndex}
                  initial={{ opacity: 0, y: 12, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12, filter: 'blur(3px)' }}
                  transition={{ duration: 0.3 }}
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 600,
                    fontSize: '1.05rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: ROTATING_TITLES[titleIndex].color,
                  }}
                >
                  <span style={{ color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)' }}>❯</span>
                  <span>{ROTATING_TITLES[titleIndex].text}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Executive Bio */}
            <p className="hero-description" style={{
              color: 'var(--text-secondary)', lineHeight: 1.7, marginTop: '0.85rem', maxWidth: '620px', fontSize: '0.9rem'
            }}>
              Experienced Software Specialist with <strong style={{ color: '#fff' }}>{exp.liveDurationString}</strong> across <strong style={{ color: 'var(--accent-cyan)' }}>Automotive IoT</strong> (Tata Elxsi - {TATA_ELXSI_YEARS_LABEL}), <strong style={{ color: 'var(--accent-emerald)' }}>Telecom OSS/BSS SOM</strong> (6D Tech), and <strong style={{ color: 'var(--accent-amber)' }}>Smart Grid Cloud</strong> (Bosch). Expert in building distributed microservices using <span style={{ color: '#fff' }}>Java, Spring Boot, Kafka, MQTT, and Redis</span>.
            </p>

            {/* 3 Domain Quick-Cards Row */}
            <div className="domain-card-grid">
              <button
                onClick={() => handleTabChange('iot')}
                className={`domain-card-btn ${hudTab === 'iot' ? 'active-iot' : ''}`}
                aria-pressed={hudTab === 'iot'}
              >
                <div style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', fontWeight: 700 }}>🚗 AUTO IOT</div>
                <div style={{ color: '#fff', fontSize: '0.78rem', fontWeight: 700, marginTop: '2px' }}>Tata Elxsi</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.62rem', fontFamily: 'var(--font-mono)' }}>{TATA_ELXSI_YEARS_LABEL} • FOTA & MQTT</div>
              </button>

              <button
                onClick={() => handleTabChange('telecom')}
                className={`domain-card-btn ${hudTab === 'telecom' ? 'active-telecom' : ''}`}
                aria-pressed={hudTab === 'telecom'}
              >
                <div style={{ color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', fontWeight: 700 }}>📡 TELECOM SOM</div>
                <div style={{ color: '#fff', fontSize: '0.78rem', fontWeight: 700, marginTop: '2px' }}>6D Technologies</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.62rem', fontFamily: 'var(--font-mono)' }}>Kafka • OSS/BSS SOM</div>
              </button>

              <button
                onClick={() => handleTabChange('smartgrid')}
                className={`domain-card-btn ${hudTab === 'smartgrid' ? 'active-smartgrid' : ''}`}
                aria-pressed={hudTab === 'smartgrid'}
              >
                <div style={{ color: 'var(--accent-amber)', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', fontWeight: 700 }}>⚡ SMART GRID</div>
                <div style={{ color: '#fff', fontSize: '0.78rem', fontWeight: 700, marginTop: '2px' }}>Bosch Engineering</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.62rem', fontFamily: 'var(--font-mono)' }}>MySQL ➔ Postgres</div>
              </button>
            </div>

            {/* Action Buttons */}
            <div style={{ marginTop: '1.4rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
              <a
                href="#simulators"
                className="btn-primary"
                onClick={() => playClickSound()}
                style={{ padding: '0.7rem 1.4rem', fontSize: '0.78rem' }}
              >
                <i className="fa-solid fa-play" style={{ fontSize: '0.7rem' }} />
                <span>INTERACTIVE SIMULATION LAB</span>
              </a>

              <a
                href="#experience"
                className="btn-outline"
                onClick={() => playClickSound()}
                style={{ padding: '0.7rem 1.3rem', fontSize: '0.78rem' }}
              >
                <span>WORK EXPERIENCE</span>
                <i className="fa-solid fa-arrow-down" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }} />
              </a>

              {/* Social Channels */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <a
                  href="https://github.com/Siddesh-3664" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="GitHub" title="GitHub: Siddesh-3664"
                >
                  <i className="fa-brands fa-github" />
                </a>
                <a
                  href="https://www.linkedin.com/in/siddesh-vc-0065a8189/" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn" title="LinkedIn: siddesh-vc"
                >
                  <i className="fa-brands fa-linkedin-in" />
                </a>
                <a
                  href="mailto:siddesh3664@gmail.com" className="social-icon-btn" aria-label="Email" title="Email Siddesh"
                >
                  <i className="fa-regular fa-envelope" />
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right Column: High-End Glassmorphic Telemetry Card with Gentle Hover Elevation */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="hero-right"
          >
            <div className="telemetry-dashboard-card">
              
              {/* Top Glass Header */}
              <div style={{
                padding: '12px 16px', background: 'rgba(9, 13, 22, 0.9)',
                borderBottom: '1px solid var(--border-dim)',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <div className="terminal-dots">
                  <span className="terminal-dot red" />
                  <span className="terminal-dot yellow" />
                  <span className="terminal-dot green" />
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <i className="fa-solid fa-server" style={{ fontSize: '0.65rem', color: 'var(--accent-emerald)' }} />
                  <span>Siddesh-System // Portfolio</span>
                </div>
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--accent-emerald)',
                  background: 'var(--accent-emerald-glow)', padding: '2px 8px', borderRadius: '4px',
                  border: '1px solid rgba(16,185,129,0.3)', fontWeight: 700,
                  display: 'flex', alignItems: 'center', gap: '5px',
                }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-emerald)' }} className="animate-pulse-dot" />
                  LIVE
                </span>
              </div>

              {/* Profile Card Header */}
              <div style={{ padding: '1.35rem', fontFamily: 'var(--font-mono)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', paddingBottom: '14px', borderBottom: '1px solid var(--border-subtle)' }}>
                  <div style={{ position: 'relative', flexShrink: 0 }}>
                    <img
                      src="https://github.com/Siddesh-3664.png"
                      alt="Siddesh Veerappa Chavadi"
                      style={{ width: '52px', height: '52px', borderRadius: '12px', objectFit: 'cover', border: '2px solid var(--border-dim)' }}
                      onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Siddesh+Chavadi&background=10b981&color=fff&size=128'; }}
                    />
                    <span style={{
                      position: 'absolute', bottom: '-2px', right: '-2px', width: '13px', height: '13px',
                      borderRadius: '50%', background: 'var(--accent-emerald)',
                      border: '2px solid var(--bg-carbon)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#fff' }} className="animate-pulse-dot" />
                    </span>
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ color: '#fff', fontWeight: 800, fontSize: '0.92rem', letterSpacing: '-0.02em' }}>Siddesh Veerappa Chavadi</div>
                    <div style={{ color: 'var(--accent-emerald)', fontSize: '0.74rem', fontWeight: 600 }}>Software Specialist</div>
                    <div style={{ color: 'var(--text-dim)', fontSize: '0.64rem', marginTop: '2px' }}>
                      Bengaluru, India (IST) • {now.toLocaleTimeString([], { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </div>
                  </div>
                </div>

                {/* Live Career Duration Counter Grid */}
                <div style={{ marginTop: '14px', padding: '12px 14px', borderRadius: '10px', background: 'rgba(9, 13, 22, 0.75)', border: '1px solid var(--border-dim)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.62rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <i className="fa-solid fa-clock-rotate-left text-emerald" />
                      Total Career Experience (Live):
                    </span>
                    <span style={{ fontSize: '0.68rem', color: 'var(--accent-cyan)', fontWeight: 700 }}>{exp.totalYearsFormatted}</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', textAlign: 'center' }}>
                    <div style={{ padding: '8px 6px', borderRadius: '8px', background: 'var(--bg-carbon)', border: '1px solid rgba(16,185,129,0.3)', boxShadow: '0 0 12px rgba(16,185,129,0.08)' }}>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-emerald)' }}>{exp.years}</div>
                      <div style={{ fontSize: '0.58rem', color: 'var(--text-muted)', fontWeight: 600 }}>YEARS</div>
                    </div>
                    <div style={{ padding: '8px 6px', borderRadius: '8px', background: 'var(--bg-carbon)', border: '1px solid rgba(6,182,212,0.3)', boxShadow: '0 0 12px rgba(6,182,212,0.08)' }}>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>{exp.months}</div>
                      <div style={{ fontSize: '0.58rem', color: 'var(--text-muted)', fontWeight: 600 }}>MONTHS</div>
                    </div>
                    <div style={{ padding: '8px 6px', borderRadius: '8px', background: 'var(--bg-carbon)', border: '1px solid rgba(245,158,11,0.3)', boxShadow: '0 0 12px rgba(245,158,11,0.08)' }}>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-amber)' }}>{exp.days}</div>
                      <div style={{ fontSize: '0.58rem', color: 'var(--text-muted)', fontWeight: 600 }}>DAYS</div>
                    </div>
                  </div>
                </div>

                {/* Domain Selector Switcher */}
                <div style={{ marginTop: '14px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', marginBottom: '10px' }}>
                    <button
                      onClick={() => handleTabChange('iot')}
                      style={{
                        padding: '7px 4px', fontSize: '0.68rem', fontFamily: 'var(--font-mono)', borderRadius: '8px',
                        background: hudTab === 'iot' ? 'rgba(6, 182, 212, 0.2)' : 'rgba(9, 13, 22, 0.8)',
                        border: hudTab === 'iot' ? '1px solid var(--accent-cyan)' : '1px solid var(--border-dim)',
                        color: hudTab === 'iot' ? '#fff' : 'var(--text-muted)', cursor: 'pointer', fontWeight: 600,
                        transition: 'all 0.2s ease',
                      }}
                    >Auto IoT</button>
                    <button
                      onClick={() => handleTabChange('telecom')}
                      style={{
                        padding: '7px 4px', fontSize: '0.68rem', fontFamily: 'var(--font-mono)', borderRadius: '8px',
                        background: hudTab === 'telecom' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(9, 13, 22, 0.8)',
                        border: hudTab === 'telecom' ? '1px solid var(--accent-emerald)' : '1px solid var(--border-dim)',
                        color: hudTab === 'telecom' ? '#fff' : 'var(--text-muted)', cursor: 'pointer', fontWeight: 600,
                        transition: 'all 0.2s ease',
                      }}
                    >Telecom</button>
                    <button
                      onClick={() => handleTabChange('smartgrid')}
                      style={{
                        padding: '7px 4px', fontSize: '0.68rem', fontFamily: 'var(--font-mono)', borderRadius: '8px',
                        background: hudTab === 'smartgrid' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(9, 13, 22, 0.8)',
                        border: hudTab === 'smartgrid' ? '1px solid var(--accent-amber)' : '1px solid var(--border-dim)',
                        color: hudTab === 'smartgrid' ? '#fff' : 'var(--text-muted)', cursor: 'pointer', fontWeight: 600,
                        transition: 'all 0.2s ease',
                      }}
                    >Smart Grid</button>
                  </div>

                  <AnimatePresence mode="wait">
                    {hudTab === 'iot' && (
                      <motion.div
                        key="iot"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        style={{ background: 'rgba(6, 182, 212, 0.04)', padding: '12px 14px', borderRadius: '10px', border: '1px solid rgba(6,182,212,0.35)', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.7rem' }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: 'var(--text-muted)' }}>Company:</span>
                          <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>Tata Elxsi (3+ Years)</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: 'var(--text-muted)' }}>Focus:</span>
                          <span style={{ color: '#fff' }}>Connected Vehicles & FOTA</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: 'var(--text-muted)' }}>Stack:</span>
                          <span style={{ color: 'var(--accent-emerald)' }}>MQTT, Redis L2 Cache, Kafka</span>
                        </div>
                        {/* Interactive Dataflow Pipeline */}
                        <div style={{ marginTop: '4px', padding: '6px 8px', borderRadius: '6px', background: 'var(--bg-carbon)', border: '1px solid var(--border-dim)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.58rem', color: 'var(--text-muted)' }}>
                          <span>Vehicle ECU</span>
                          <span style={{ color: 'var(--accent-cyan)' }}>➔ MQTT ➔</span>
                          <span>Redis L2</span>
                          <span style={{ color: 'var(--accent-emerald)' }}>➔ Kafka</span>
                        </div>
                      </motion.div>
                    )}

                    {hudTab === 'telecom' && (
                      <motion.div
                        key="telecom"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        style={{ background: 'rgba(16, 185, 129, 0.04)', padding: '12px 14px', borderRadius: '10px', border: '1px solid rgba(16,185,129,0.35)', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.7rem' }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: 'var(--text-muted)' }}>Company:</span>
                          <span style={{ color: 'var(--accent-emerald)', fontWeight: 700 }}>6D Technologies ({currentRoleExp.detailedString})</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: 'var(--text-muted)' }}>Focus:</span>
                          <span style={{ color: '#fff' }}>Telecom OSS/BSS SOM</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: 'var(--text-muted)' }}>Stack:</span>
                          <span style={{ color: 'var(--accent-purple)' }}>Spring Boot, Kafka, Devin AI</span>
                        </div>
                        {/* Interactive Dataflow Pipeline */}
                        <div style={{ marginTop: '4px', padding: '6px 8px', borderRadius: '6px', background: 'var(--bg-carbon)', border: '1px solid var(--border-dim)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.58rem', color: 'var(--text-muted)' }}>
                          <span>Order API</span>
                          <span style={{ color: 'var(--accent-emerald)' }}>➔ SOM Engine ➔</span>
                          <span>Kafka Bus</span>
                          <span style={{ color: 'var(--accent-purple)' }}>➔ Network</span>
                        </div>
                      </motion.div>
                    )}

                    {hudTab === 'smartgrid' && (
                      <motion.div
                        key="smartgrid"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        style={{ background: 'rgba(245, 158, 11, 0.04)', padding: '12px 14px', borderRadius: '10px', border: '1px solid rgba(245,158,11,0.35)', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.7rem' }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: 'var(--text-muted)' }}>Company:</span>
                          <span style={{ color: 'var(--accent-amber)', fontWeight: 700 }}>Intelliswift / Bosch (6 Mos)</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: 'var(--text-muted)' }}>Focus:</span>
                          <span style={{ color: '#fff' }}>Smart Meter IoT Cloud</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ color: 'var(--text-muted)' }}>Stack:</span>
                          <span style={{ color: 'var(--accent-blue)' }}>MySQL ➔ Postgres, AWS Gateway</span>
                        </div>
                        {/* Interactive Dataflow Pipeline */}
                        <div style={{ marginTop: '4px', padding: '6px 8px', borderRadius: '6px', background: 'var(--bg-carbon)', border: '1px solid var(--border-dim)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.58rem', color: 'var(--text-muted)' }}>
                          <span>Smart Meters</span>
                          <span style={{ color: 'var(--accent-amber)' }}>➔ AWS Gateway ➔</span>
                          <span>Cron Batch</span>
                          <span style={{ color: 'var(--accent-blue)' }}>➔ PostgreSQL</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>

            </div>
          </motion.div>

        </div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.25rem;
          align-items: center;
        }
        .hero-title { font-size: 2.35rem; }
        .hero-right { display: block; }

        .rotating-title-shell {
          min-height: 44px;
          margin-top: 0.75rem;
          overflow: hidden;
          display: flex;
          align-items: center;
        }

        .domain-card-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 8px;
          margin-top: 1.25rem;
        }

        .telemetry-dashboard-card {
          border-radius: var(--radius-lg);
          border: 1px solid rgba(28, 39, 60, 0.85);
          background: rgba(14, 20, 34, 0.94);
          backdrop-filter: blur(28px);
          -webkit-backdrop-filter: blur(28px);
          box-shadow: 0 16px 45px rgba(0, 0, 0, 0.6);
          overflow: hidden;
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease;
        }

        .telemetry-dashboard-card:hover {
          transform: translateY(-6px);
          border-color: rgba(16, 185, 129, 0.4);
          box-shadow: 0 24px 60px -10px rgba(0, 0, 0, 0.75), 0 0 35px rgba(16, 185, 129, 0.15);
        }

        .domain-card-btn {
          padding: 10px 12px;
          border-radius: 10px;
          text-align: left;
          background: rgba(14, 20, 34, 0.8);
          border: 1px solid var(--border-dim);
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .domain-card-btn:hover {
          transform: translateY(-3px);
          border-color: var(--accent-emerald);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
        }

        .domain-card-btn.active-iot {
          background: rgba(6, 182, 212, 0.1);
          border-color: var(--accent-cyan);
          box-shadow: 0 0 16px rgba(6, 182, 212, 0.2);
        }

        .domain-card-btn.active-telecom {
          background: rgba(16, 185, 129, 0.1);
          border-color: var(--accent-emerald);
          box-shadow: 0 0 16px rgba(16, 185, 129, 0.2);
        }

        .domain-card-btn.active-smartgrid {
          background: rgba(245, 158, 11, 0.1);
          border-color: var(--accent-amber);
          box-shadow: 0 0 16px rgba(245, 158, 11, 0.2);
        }

        @media (min-width: 480px) {
          .hero-title { font-size: 2.85rem; }
        }

        @media (min-width: 640px) {
          .hero-title { font-size: 3.25rem; }
          .domain-card-grid { grid-template-columns: repeat(3, 1fr); }
        }

        @media (min-width: 1024px) {
          .hero-grid { grid-template-columns: 1.15fr 0.95fr; gap: 2.75rem; }
          .hero-title { font-size: 3.5rem; }
        }
      `}</style>
    </section>
  );
}
