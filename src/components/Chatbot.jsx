import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PropTypes from 'prop-types';
import { playClickSound, playSuccessSound } from '../utils/soundFx';
import { getTotalCareerExperience, getRoleDurations } from '../utils/experienceCalculator';
import SafeMarkdown from './SafeMarkdown';

const QUICK_PROMPTS = [
  '👋 Quick summary of Siddesh',
  '🚗 Automotive IoT at Tata Elxsi',
  '📡 Telecom SOM at 6D Technologies',
  '⚡ Bosch Smart Grid & DB migration',
  '🛠️ Primary tech stack',
  '📬 How to contact Siddesh',
];

const KNOWLEDGE_BASE = [
  {
    keywords: ['summary', 'who is', 'about', 'intro', 'overview', 'profile', 'siddesh', 'yourself'],
    response: `**Siddesh Veerappa Chavadi** is a **Software Specialist** based in Bengaluru, India with **${getTotalCareerExperience().totalYearsFormatted} of enterprise experience** (${getTotalCareerExperience().liveDurationString}).

He specializes in:
• **Automotive Connected Vehicles IoT & FOTA** (Tata Elxsi — ${getRoleDurations().tataElxsi.compactString})
• **Telecom OSS/BSS Service Order Management (SOM)** (6D Technologies — Current)
• **Smart Grid Cloud & Database Migration** (Intelliswift / Bosch)
• **Core Stack:** Java, Spring Boot 3.x, Apache Kafka, MQTT, Redis L2 Cache, PostgreSQL, and AWS API Gateway.`
  },
  {
    keywords: ['tata', 'elxsi', 'automotive', 'vehicle', 'fota', 'car', 'ecu', 'connected'],
    response: `🚗 **Tata Elxsi (Jun 2021 – Aug 2024 • ${getRoleDurations().tataElxsi.calculatedDuration}):**
Siddesh worked as a **Software Specialist** on the Connected Vehicle Platform IoT project:
• Engineered **Firmware Over-The-Air (FOTA) trigger APIs** for vehicle ECUs.
• Integrated **MQTT protocol** for real-time bidirectional cloud-to-vehicle telematics.
• Designed a **Redis L2 caching layer** achieving low-latency vehicle state retrieval.
• Built asynchronous, decoupled microservice event buses with **Apache Kafka**.`
  },
  {
    keywords: ['6d', 'sixd', 'telecom', 'som', 'oss', 'bss', 'current', 'present', 'service order'],
    response: `📡 **6D Technologies (Mar 2025 – Present • Current Role):**
Siddesh is working on the **Telecom Service Order Management (SOM)** core platform:
• Architecting and scaling order lifecycle orchestration engines.
• Developing microservices using **Java and Spring Boot 3.x**.
• Implementing **Kafka-based event-driven architecture** for inter-service communication.
• Designing REST APIs for order workflows.
• Leveraging **Devin AI and Windsurf IDE** to accelerate feature delivery and automated code reviews.`
  },
  {
    keywords: ['bosch', 'intelliswift', 'smart grid', 'smart meter', 'migration', 'mysql', 'postgres', 'postgresql', 'cron'],
    response: `⚡ **Intelliswift Software / Bosch (Sep 2024 – Feb 2025 • ${getRoleDurations().bosch.calculatedDuration}):**
Siddesh was deployed on the Smart Meter IoT platform:
• Built RESTful APIs for smart energy meter cloud interaction.
• Created automated **cron job schedulers** for periodic batch rollups.
• Executed a database migration from **MySQL to PostgreSQL** with controlled rollout.
• Configured cloud endpoints on **AWS API Gateway**.`
  },
  {
    keywords: ['skills', 'tech', 'stack', 'technologies', 'languages', 'tools', 'frameworks', 'kafka', 'redis', 'java', 'spring'],
    response: `🛠️ **Siddesh's Core Technical Matrix:**
• **Languages:** Java (Core & Advanced), SQL
• **Frameworks:** Spring Boot 3.x, Spring Framework, RESTful Microservices
• **Messaging & Caching:** Apache Kafka, MQTT Protocol, Redis L2 Distributed Cache
• **Databases:** PostgreSQL, MySQL, MongoDB, Apache Cassandra
• **Cloud & DevOps:** AWS API Gateway, AWS Fundamentals, Linux OS, Git, Maven
• **AI Tools:** Devin AI, Windsurf IDE`
  },
  {
    keywords: ['contact', 'email', 'phone', 'hire', 'reach', 'linkedin', 'github', 'interview', 'call', 'location'],
    response: `📬 **Get in Touch with Siddesh:**
• **Email:** [siddesh3664@gmail.com](mailto:siddesh3664@gmail.com)
• **Phone:** [+91-8660541832](tel:+918660541832)
• **LinkedIn:** [linkedin.com/in/siddesh-vc](https://www.linkedin.com/in/siddesh-vc-0065a8189/)
• **GitHub:** [github.com/Siddesh-3664](https://github.com/Siddesh-3664)
• **Location:** Bengaluru, Karnataka, India (IST)`
  },
  {
    keywords: ['education', 'degree', 'college', 'school', 'university', 'b.e', 'engineering', 'cgpa', 'vtu'],
    response: `🎓 **Academic Credentials:**
• **Bachelor of Engineering (B.E.):** Don Bosco Institute of Technology | VTU, Belagavi (2020) — **CGPA: 6.71**
• **Pre-University (Class XII):** Bipin Chikkati PU College | PUE Board (2016) — **76%**
• **Secondary School (Class X):** Loyola High School | KSEEB (2014) — **83%**`
  },
  {
    keywords: ['experience', 'years', 'total', 'duration', 'tenure'],
    response: `⏱️ **Experience Breakdown:**
• **Total Career Experience:** **${getTotalCareerExperience().totalYearsFormatted}** (${getTotalCareerExperience().liveDurationString})
• **Tata Elxsi:** ${getRoleDurations().tataElxsi.calculatedDuration} (Automotive IoT & FOTA)
• **Intelliswift / Bosch:** ${getRoleDurations().bosch.calculatedDuration} (Smart Grid IoT & DB Migration)
• **6D Technologies:** Mar 2025 – Present (Telecom SOM Core)`
  },
  {
    keywords: ['hi', 'hello', 'hey', 'greetings', 'namaste'],
    response: `Hello! 👋 I am **Siddesh's Portfolio FAQ Assistant**. 

I can answer any questions about his:
1. **${getTotalCareerExperience().totalYearsFormatted} career as a Software Specialist**
2. Work at **Tata Elxsi (Automotive IoT)**, **6D Tech (Telecom SOM)**, and **Bosch (Smart Grid)**
3. Technical skills (**Java, Spring Boot, Kafka, MQTT, Redis, PostgreSQL**)
4. Contact info and resume details.

What would you like to know?`
  },
];

function RobotAvatar({ thinking = false, waving = false, mini = false }) {
  const cls = [
    'robot-mascot',
    thinking ? 'robot-thinking' : 'robot-dancing',
    waving ? 'robot-waving' : '',
    mini ? 'robot-mini' : '',
  ].filter(Boolean).join(' ');
  return (
    <svg className={cls} viewBox="0 0 64 74" width={mini ? 26 : 54} height={mini ? 30 : 62} aria-hidden="true">
      <defs>
        <linearGradient id="rbHeadGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1b4a6b" />
          <stop offset="55%" stopColor="#1c3a5e" />
          <stop offset="100%" stopColor="#2d2a5e" />
        </linearGradient>
        <linearGradient id="rbTorsoGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#14395a" />
          <stop offset="100%" stopColor="#3b2a63" />
        </linearGradient>
      </defs>
      <ellipse className="rb-shadow" cx="32" cy="70" rx="13" ry="3" />
      <g className="rb-body">
        <line className="rb-antenna" x1="32" y1="5" x2="32" y2="13" />
        <circle className="rb-antenna-light" cx="32" cy="4.5" r="2.6" />
        <rect className="rb-ear" x="10" y="21" width="4.5" height="10" rx="2.2" />
        <rect className="rb-ear" x="49.5" y="21" width="4.5" height="10" rx="2.2" />
        <rect className="rb-head" x="14" y="12" width="36" height="27" rx="10" />
        <rect className="rb-visor" x="18.5" y="16.5" width="27" height="16" rx="7" />
        <g className="rb-eyes">
          <circle className="rb-eye" cx="26.5" cy="24.5" r="2.9" />
          <circle className="rb-eye" cx="37.5" cy="24.5" r="2.9" />
        </g>
        <path className="rb-mouth" d="M28 29.5 q4 2.6 8 0" />
        <rect className="rb-arm rb-arm-l" x="11" y="42" width="5.5" height="13" rx="2.7" />
        <rect className="rb-arm rb-arm-r" x="47.5" y="42" width="5.5" height="13" rx="2.7" />
        <rect className="rb-torso" x="20" y="40" width="24" height="21" rx="8" />
        <circle className="rb-core" cx="32" cy="50" r="4" />
        <rect className="rb-foot" x="22.5" y="61" width="8" height="5" rx="2.4" />
        <rect className="rb-foot" x="33.5" y="61" width="8" height="5" rx="2.4" />
      </g>
    </svg>
  );
}

RobotAvatar.propTypes = {
  thinking: PropTypes.bool,
  waving: PropTypes.bool,
  mini: PropTypes.bool,
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: `👋 **Beep boop — hello!** I'm **SID-E**, Siddesh's robot companion, powered by AI. Ask me *anything* about his **${getTotalCareerExperience().totalYearsFormatted} experience**, projects at **Tata Elxsi / 6D Tech / Bosch**, his tech stack — or even concepts like **Kafka, MQTT, or telecom SOM**!`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isWaving, setIsWaving] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);
  const speechSupported = typeof window !== 'undefined' &&
    (window.SpeechRecognition || window.webkitSpeechRecognition);
  const chatBottomRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-open once on startup and wave hello. No sound: browsers block autoplay audio.
  useEffect(() => {
    const openTimer = window.setTimeout(() => {
      if (window.sessionStorage.getItem('side-greeted')) return;
      window.sessionStorage.setItem('side-greeted', '1');
      setIsOpen(true);
      setIsWaving(true);
      window.setTimeout(() => setIsWaving(false), 3000);
    }, 1800);
    return () => window.clearTimeout(openTimer);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const timer = window.setTimeout(() => inputRef.current?.focus(), 150);
    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollTop = chatBottomRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Offline keyword fallback, used when the AI backend is unreachable
  // (local development, missing API key, rate limit, or network failure).
  const getKeywordResponse = (query) => {
    const lowerQuery = query.toLowerCase();

    for (const item of KNOWLEDGE_BASE) {
      if (item.keywords.some((kw) => lowerQuery.includes(kw))) {
        return item.response;
      }
    }

    return `I'm not completely sure about that specific detail, but **Siddesh Veerappa Chavadi** is a **Software Specialist with ${getTotalCareerExperience().totalYearsFormatted} of experience** in Java, Spring Boot, Apache Kafka, Connected Vehicles IoT, Telecom SOM, and Smart Grid cloud platforms.

Feel free to ask about his **work history**, **skills**, **projects**, or [email him directly](mailto:siddesh3664@gmail.com)!`;
  };

  const fetchAIResponse = async (query) => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query }),
        signal: controller.signal,
      });
      if (!res.ok) return null;
      const data = await res.json();
      return typeof data?.reply === 'string' && data.reply.trim() ? data.reply : null;
    } catch {
      return null;
    } finally {
      window.clearTimeout(timeout);
    }
  };

  const handleSend = (textToSend) => {
    const query = (textToSend || inputVal).trim();
    if (!query) return;

    playClickSound();

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    const startedAt = Date.now();

    fetchAIResponse(query).then((aiReply) => {
      const matchedResponse = aiReply || getKeywordResponse(query);

      // Keep a short minimum typing delay so the exchange feels natural.
      const elapsed = Date.now() - startedAt;
      const remaining = Math.max(0, 400 - elapsed);

      setTimeout(() => {
        const botMsg = {
          id: Date.now() + 1,
          sender: 'bot',
          text: matchedResponse,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);
        playSuccessSound();
      }, remaining);
    });
  };

  const toggleVoice = () => {
    if (!speechSupported) return;
    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }
    const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new Ctor();
    rec.lang = 'en-IN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) {
        setInputVal(transcript);
        handleSend(transcript);
      }
    };
    rec.onend = () => setIsListening(false);
    rec.onerror = () => setIsListening(false);
    recognitionRef.current = rec;
    setIsListening(true);
    playClickSound();
    rec.start();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    playClickSound();
    setMessages([
      {
        id: Date.now(),
        sender: 'bot',
        text: `SID-E memory wiped clean! ⚡ What would you like to know about Siddesh's engineering background?`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="chatbot-trigger-container">
        <button
          onClick={() => {
            playClickSound();
            setIsOpen(!isOpen);
          }}
          aria-label="Open SID-E, the portfolio assistant"
          className="chatbot-trigger-btn"
        >
          <RobotAvatar thinking={isTyping} waving={isWaving} />
          {!isOpen && (
            <span className="chatbot-online-dot animate-pulse-dot" />
          )}
        </button>
      </div>

      {/* Expandable Glassmorphic Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="chatbot-window"
            role="dialog"
            aria-label="SID-E portfolio assistant"
          >
            {/* Chat Header */}
            <div
              style={{
                padding: '10px 14px',
                background: 'var(--surface-dark)',
                borderBottom: '1px solid var(--border-dim)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, rgba(16,185,129,0.15) 0%, rgba(6,182,212,0.15) 100%)',
                    border: '1px solid var(--border-dim)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  <RobotAvatar thinking={isTyping} mini />
                </div>
                <div>
                  <div style={{ color: '#fff', fontSize: '0.8rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '5px' }}>
                    SID-E
                    <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#10b981' }} />
                  </div>
                  <div style={{ fontSize: '0.6rem', color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)' }}>
                    Siddesh's Interactive Digital Entity
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <button
                  onClick={clearChat}
                  title="Clear Chat History"
                  aria-label="Clear chat history"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: '4px',
                    fontSize: '0.75rem',
                  }}
                >
                  <i className="fa-solid fa-rotate-left" />
                </button>
                <button
                  onClick={() => {
                    playClickSound();
                    setIsOpen(false);
                  }}
                  title="Close Assistant"
                  aria-label="Close portfolio assistant"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: '4px',
                    fontSize: '0.85rem',
                  }}
                >
                  <i className="fa-solid fa-xmark" />
                </button>
              </div>
            </div>

            {/* Messages Body */}
            <div
              ref={chatBottomRef}
              aria-live="polite"
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '10px 12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '0.76rem',
              }}
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: m.sender === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '92%',
                    alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  }}
                >
                  <div
                    style={{
                      padding: '7px 11px',
                      borderRadius: m.sender === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                      background: m.sender === 'user' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'var(--surface-card)',
                      color: m.sender === 'user' ? '#03201a' : 'var(--text-primary)',
                      border: m.sender === 'user' ? '1px solid #34d399' : '1px solid var(--border-dim)',
                      fontWeight: m.sender === 'user' ? 600 : 400,
                      lineHeight: 1.5,
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                    }}
                  >
                    <SafeMarkdown text={m.text} />
                  </div>
                  <span style={{ fontSize: '0.55rem', color: 'var(--text-dim)', marginTop: '2px', fontFamily: 'var(--font-mono)' }}>
                    {m.time}
                  </span>
                </div>
              ))}

              {isTyping && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '5px 10px', background: 'var(--surface-card)', borderRadius: '10px', width: 'fit-content' }}>
                  <RobotAvatar thinking mini />
                  <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent-emerald)' }} className="animate-pulse-dot" />
                  <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent-cyan)' }} className="animate-pulse-dot" />
                  <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent-amber)' }} className="animate-pulse-dot" />
                  <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', marginLeft: '4px', fontFamily: 'var(--font-mono)' }}>Thinking...</span>
                </div>
              )}
            </div>

            {/* Quick Suggestion Chips */}
            <div
              style={{
                padding: '5px 10px',
                background: 'rgba(5, 7, 13, 0.9)',
                borderTop: '1px solid var(--border-subtle)',
                overflowX: 'auto',
                display: 'flex',
                gap: '5px',
                whiteSpace: 'nowrap',
              }}
            >
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSend(prompt)}
                  style={{
                    padding: '3px 8px',
                    borderRadius: '9999px',
                    background: 'var(--surface-card)',
                    border: '1px solid var(--border-dim)',
                    color: 'var(--accent-cyan)',
                    fontSize: '0.62rem',
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                    flexShrink: 0,
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--accent-emerald)';
                    e.currentTarget.style.color = '#fff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-dim)';
                    e.currentTarget.style.color = 'var(--accent-cyan)';
                  }}
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div
              style={{
                padding: '8px 10px',
                background: 'var(--surface-dark)',
                borderTop: '1px solid var(--border-dim)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about Siddesh's IoT, SOM, Kafka..."
                aria-label="Ask the portfolio FAQ assistant"
                style={{
                  flex: 1,
                  background: 'var(--surface-card)',
                  border: '1px solid var(--border-dim)',
                  borderRadius: '8px',
                  padding: '7px 10px',
                  color: '#fff',
                  fontSize: '0.75rem',
                  outline: 'none',
                  fontFamily: 'var(--font-body)',
                }}
              />
              <button
                onClick={toggleVoice}
                disabled={!speechSupported}
                aria-label={isListening ? 'Stop voice input' : 'Ask by voice'}
                title={speechSupported ? (isListening ? 'Listening… tap to stop' : 'Ask by voice') : 'Voice not supported in this browser'}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: isListening ? 'var(--accent-amber)' : 'var(--accent-emerald)',
                  cursor: speechSupported ? 'pointer' : 'not-allowed',
                  padding: '4px 6px',
                  fontSize: '0.85rem',
                  opacity: speechSupported ? 1 : 0.4,
                  animation: isListening ? 'antennaPulse 1s ease-in-out infinite' : 'none',
                }}
              >
                <i className={`fa-solid ${isListening ? 'fa-stop' : 'fa-microphone'}`} />
              </button>
              <button
                aria-label="Send message"
                onClick={() => handleSend()}
                disabled={!inputVal.trim()}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: inputVal.trim() ? 'var(--accent-emerald)' : 'var(--surface-card)',
                  border: '1px solid var(--border-dim)',
                  color: inputVal.trim() ? '#03201a' : 'var(--text-dim)',
                  cursor: inputVal.trim() ? 'pointer' : 'not-allowed',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem',
                  transition: 'all 0.2s ease',
                  flexShrink: 0,
                }}
              >
                <i className="fa-solid fa-paper-plane" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .chatbot-trigger-container {
          position: fixed;
          bottom: 1.25rem;
          right: 1.25rem;
          z-index: 55;
        }
        .chatbot-trigger-btn {
          width: 60px;
          height: 66px;
          border-radius: 14px;
          background: transparent;
          border: none;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          filter: drop-shadow(0 4px 10px rgba(6, 182, 212, 0.35));
        }
        .chatbot-trigger-btn:hover {
          filter: drop-shadow(0 6px 16px rgba(16, 185, 129, 0.55));
          transform: translateY(-2px);
        }
        .chatbot-online-dot {
          position: absolute;
          top: 6px;
          right: 2px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #10b981;
          border: 2px solid var(--bg-carbon);
        }
        .chatbot-window {
          position: fixed;
          bottom: 4.75rem;
          right: 1rem;
          width: calc(100vw - 2rem);
          max-width: 380px;
          height: 490px;
          max-height: calc(100vh - 6rem);
          background: rgba(12, 16, 26, 0.96);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(16, 185, 129, 0.35);
          border-radius: 18px;
          box-shadow: 0 16px 50px rgba(0, 0, 0, 0.75), 0 0 25px rgba(16, 185, 129, 0.12);
          z-index: 55;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        @media (min-width: 640px) {
          .chatbot-trigger-container {
            bottom: 1.5rem;
            right: 1.5rem;
          }
          .chatbot-trigger-btn {
            width: 64px;
            height: 70px;
          }
          .chatbot-window {
            bottom: 5.25rem;
            right: 1.5rem;
            width: 380px;
            height: 510px;
          }
        }
      `}</style>
    </>
  );
}
