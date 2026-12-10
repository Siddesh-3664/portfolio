import { useState } from 'react';
import { motion } from 'framer-motion';
import useInView from '../hooks/useInView';
import PropTypes from 'prop-types';

const CHANNELS = [
  {
    icon: 'fa-regular fa-envelope',
    label: 'Email Address',
    value: 'siddesh3664@gmail.com',
    href: 'mailto:siddesh3664@gmail.com',
    color: 'var(--accent-emerald)',
  },
  {
    icon: 'fa-solid fa-phone',
    label: 'Direct Phone',
    value: '+91-8660541832',
    href: 'tel:+918660541832',
    color: 'var(--accent-emerald)',
  },
  {
    icon: 'fa-brands fa-linkedin-in',
    label: 'LinkedIn Profile',
    value: 'in/siddesh-vc',
    href: 'https://www.linkedin.com/in/siddesh-vc-0065a8189/',
    color: 'var(--accent-cyan)',
  },
  {
    icon: 'fa-brands fa-github',
    label: 'GitHub Repository',
    value: 'github/Siddesh-3664',
    href: 'https://github.com/Siddesh-3664',
    color: '#ffffff',
  },
  {
    icon: 'fa-brands fa-instagram',
    label: 'Instagram',
    value: '@siddesh_vc',
    href: 'https://www.instagram.com/siddesh_vc/',
    color: 'var(--accent-rose)',
  },
  {
    icon: 'fa-brands fa-facebook-f',
    label: 'Facebook',
    value: 'siddesh.chavadi1',
    href: 'https://www.facebook.com/siddesh.chavadi1',
    color: 'var(--accent-blue)',
  },
];

export default function Contact({ onShowToast }) {
  const [ref, inView] = useInView({ threshold: 0.1 });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const email = 'siddesh3664@gmail.com';
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = email;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }
      setCopied(true);
      if (onShowToast) onShowToast('Email copied to clipboard (siddesh3664@gmail.com)');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      if (onShowToast) onShowToast('Copied: siddesh3664@gmail.com');
    }
  };

  return (
    <section id="contact" className="section" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container" ref={ref}>
        <div className="contact-grid">
          
          {/* Left Column: CTA & Summary */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '5px 12px', borderRadius: '6px', width: 'fit-content',
              background: 'var(--surface-card)', border: '1px solid var(--border-dim)',
              fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--accent-emerald)', fontWeight: 700,
            }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--accent-emerald)' }} />
              DIRECT CONTACT & NETWORK
            </div>

            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', lineHeight: 1.15 }}>
              Let&apos;s Discuss Architecture &amp; Distributed Systems.
            </h2>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.7, maxWidth: '520px' }}>
              Open for senior backend engineering roles, technical architecture conversations, and IoT / Telecom / Distributed microservices projects. Reach out directly via email or any channel.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginTop: '0.25rem' }}>
              <a href="mailto:siddesh3664@gmail.com" className="btn-primary">
                <i className="fa-regular fa-paper-plane" style={{ fontSize: '0.7rem' }} />
                <span>SEND DIRECT EMAIL</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="btn-outline"
                style={copied ? { borderColor: 'var(--accent-emerald)', color: 'var(--accent-emerald)' } : {}}
              >
                <i className="fa-regular fa-copy" style={{ fontSize: '0.7rem' }} />
                <span>{copied ? 'COPIED!' : 'COPY EMAIL'}</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: 2x3 Channel Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="channels-grid"
          >
            {CHANNELS.map((ch) => (
              <a
                key={ch.label}
                href={ch.href}
                target={ch.href.startsWith('mailto') || ch.href.startsWith('tel') ? '_self' : '_blank'}
                rel={ch.href.startsWith('mailto') || ch.href.startsWith('tel') ? undefined : 'noopener noreferrer'}
                className="contact-card"
              >
                <div style={{
                  width: '38px', height: '38px', borderRadius: '8px',
                  background: 'var(--surface-dark)', border: '1px solid var(--border-dim)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: ch.color, fontSize: '0.95rem', flexShrink: 0,
                }}>
                  <i className={ch.icon} />
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: '0.62rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{ch.label}</div>
                  <div style={{ color: '#fff', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ch.value}</div>
                </div>
              </a>
            ))}
          </motion.div>

        </div>
      </div>

      <style>{`
        .contact-grid { display: grid; grid-template-columns: 1fr; gap: 2rem; align-items: center; }
        .channels-grid { display: grid; grid-template-columns: 1fr; gap: 10px; }
        @media (min-width: 640px) { .channels-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .contact-grid { grid-template-columns: 1fr 1.1fr; gap: 2.5rem; } }
      `}</style>
    </section>
  );
}
Contact.propTypes = {
  onShowToast: PropTypes.func.isRequired,
};
