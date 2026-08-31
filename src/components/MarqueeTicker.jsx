const MARQUEE_ITEMS = [
  { icon: 'fa-car-side', label: 'Automotive Connected Vehicles IoT', color: 'var(--accent-cyan)' },
  { icon: 'fa-tower-cell', label: 'Telecom OSS/BSS SOM Platform', color: 'var(--accent-emerald)' },
  { icon: 'fa-gauge-high', label: 'Smart Grid Cloud & DB Migration', color: 'var(--accent-amber)' },
  { icon: 'fa-leaf', label: 'Java & Spring Boot 3.x Microservices', color: 'var(--accent-emerald)' },
  { icon: 'fa-bolt', label: 'Apache Kafka Partitioned Streams', color: 'var(--accent-purple)' },
  { icon: 'fa-database', label: 'Sub-ms Redis L2 Distributed Caching', color: 'var(--accent-rose)' },
  { icon: 'fa-wand-magic-sparkles', label: 'Devin AI & Windsurf IDE Workflows', color: 'var(--accent-cyan)' },
  { icon: 'fa-shield-halved', label: 'Zero-Downtime PostgreSQL Architecture', color: 'var(--accent-amber)' },
];

export default function MarqueeTicker() {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        padding: '12px 0',
        background: 'rgba(10, 14, 24, 0.75)',
        backdropFilter: 'blur(16px)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        zIndex: 15,
      }}
    >
      <div className="marquee-track">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div
            key={idx}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '4px 16px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: 'var(--text-secondary)',
              whiteSpace: 'nowrap',
            }}
          >
            <i className={`fa-solid ${item.icon}`} style={{ color: item.color, fontSize: '0.75rem' }} />
            <span>{item.label}</span>
            <span style={{ color: 'var(--border-dim)', marginLeft: '12px' }}>•</span>
          </div>
        ))}
      </div>

      <style>{`
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marqueeScroll 35s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
        @keyframes marqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  );
}
