import { useState } from 'react';
import { motion } from 'framer-motion';
import useInView from '../hooks/useInView';
import { playClickSound } from '../utils/soundFx';

const ARCH_NODES = [
  {
    id: 'mqtt_iot',
    name: 'Vehicle & MQTT Broker',
    domain: 'Automotive IoT (Tata Elxsi)',
    icon: 'fa-car-side',
    color: 'var(--accent-cyan)',
    badge: 'INGESTION LAYER',
    throughput: 'Telemetry / FOTA Control',
    latency: 'MQTT over TLS Transport',
    protocol: 'MQTT over TLS 1.3 / TCP',
    desc: 'Handles real-time bidirectional telemetry streaming and remote Firmware Over-The-Air (FOTA) binary dispatch to connected vehicle ECUs.',
    codeSnippet: `// Vehicle Telemetry & FOTA Trigger Dispatch
@Service
public class FotaOrchestrationService {
    private final MqttAsyncClient mqttClient;
    private final KafkaTemplate<String, FotaEvent> kafkaTemplate;

    public void triggerVehicleOta(String vin, byte[] firmwarePayload) {
        String topic = "/vehicles/" + vin + "/fota/payload";
        MqttMessage message = new MqttMessage(firmwarePayload);
        message.setQos(2); // Exactly-once delivery
        mqttClient.publish(topic, message);
        kafkaTemplate.send("iot.fota.audit.stream", new FotaEvent(vin, "DISPATCHED"));
    }
}`
  },
  {
    id: 'kafka_bus',
    name: 'Apache Kafka Event Bus',
    domain: 'Distributed Messaging (All Domains)',
    icon: 'fa-bolt',
    color: 'var(--accent-purple)',
    badge: 'EVENT STREAMING',
    throughput: 'Partitioned Event Streams',
    latency: 'Ordered Partition Processing',
    protocol: 'Kafka Binary Protocol / Snappy',
    desc: 'High-throughput partitioned event queues decoupling microservices across Telecom SOM, Automotive FOTA, and Smart Grid pipelines with durable broker persistence.',
    codeSnippet: `// Kafka Partitioned Stream Consumer with Dead-Letter-Queue
@Component
public class TelecomOrderEventConsumer {
    @KafkaListener(
        topics = "telecom.som.order.decomposed",
        groupId = "som-fulfillment-workers",
        concurrency = "6"
    )
    public void consumeOrderEvent(ConsumerRecord<String, OrderPayload> record) {
        OrderPayload payload = record.value();
        orderOrchestrator.dispatchProvisioningTask(payload.getOrderId(), payload.getTaskGraph());
    }
}`
  },
  {
    id: 'spring_core',
    name: 'Spring Boot Microservices',
    domain: 'Telecom SOM & Core Architecture (6D Tech)',
    icon: 'fa-leaf',
    color: 'var(--accent-emerald)',
    badge: 'ORCHESTRATION ENGINE',
    throughput: 'Order Lifecycle Orchestration',
    latency: 'Stateful Workflow Execution',
    protocol: 'RESTful JSON / Spring Cloud',
    desc: 'Fault-tolerant microservice layer managing order lifecycles, rule evaluations, distributed transactions, and external BSS integration.',
    codeSnippet: `// Telecom SOM Order Lifecycle State Machine
@RestController
@RequestMapping("/api/v1/som")
public class ServiceOrderController {
    private final OrderStateMachineService stateMachine;

    @PostMapping("/orders")
    public ResponseEntity<OrderAck> submitOrder(@Valid @RequestBody ServiceOrderRequest req) {
        OrderTransaction txn = stateMachine.validateAndDecompose(req);
        return ResponseEntity.accepted().body(new OrderAck(txn.getId(), OrderStatus.ORCHESTRATING));
    }
}`
  },
  {
    id: 'redis_cache',
    name: 'Redis L2 Distributed Cache',
    domain: 'Low-Latency Caching (Tata Elxsi / 6D Tech)',
    icon: 'fa-database',
    color: 'var(--accent-rose)',
    badge: 'CACHING & LOCKS',
    throughput: 'Distributed State Caching',
    latency: 'Low-Latency State Access',
    protocol: 'RESP Protocol / Redis Cluster',
    desc: 'In-memory distributed cache providing low-latency vehicle telemetry lookups, distributed locks, and order state synchronization.',
    codeSnippet: `// Distributed Lock & Cached State Retrieval
@Service
public class RedisStateCacheManager {
    private final RedissonClient redisson;

    public boolean acquireDistributedLock(String orderId, long ttlSeconds) {
        RLock lock = redisson.getLock("lock:som:order:" + orderId);
        return lock.tryLock(100, ttlSeconds * 1000, TimeUnit.MILLISECONDS);
    }
}`
  },
  {
    id: 'postgres_db',
    name: 'PostgreSQL & Cassandra Storage',
    domain: 'Database & Migration (Bosch / 6D Tech)',
    icon: 'fa-server',
    color: 'var(--accent-amber)',
    badge: 'PERSISTENCE & AUDIT',
    throughput: 'Optimized Batch Ingestion',
    latency: 'Controlled Schema Migration',
    protocol: 'JDBC / Cassandra Native',
    desc: 'Database architecture migrated from MySQL to PostgreSQL with optimized indexing, time-series tables, and Cassandra audit logging.',
    codeSnippet: `// Automated Smart Grid Batch Sink & Cassandra Audit Log
@Repository
public class SmartGridBatchRepository {
    @Transactional
    public void persistMeterReadings(List<MeterReadingEntity> batch) {
        jdbcTemplate.batchUpdate(INSERT_QUERY, batch, 1000, (ps, reading) -> {
            ps.setString(1, reading.getMeterId());
            ps.setDouble(2, reading.getKwhConsumed());
            ps.setTimestamp(3, Timestamp.from(reading.getTimestamp()));
        });
    }
}`
  },
];

export default function ArchitectureGraph() {
  const [ref] = useInView({ threshold: 0.08 });
  const [selectedNodeId, setSelectedNodeId] = useState('mqtt_iot');
  const [copied, setCopied] = useState(false);

  const activeNode = ARCH_NODES.find(n => n.id === selectedNodeId) || ARCH_NODES[0];

  const handleSelectNode = (id) => {
    playClickSound();
    setSelectedNodeId(id);
    setCopied(false);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeNode.codeSnippet);
      setCopied(true);
      playClickSound();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      //
    }
  };

  return (
    <section id="architecture-hub" className="section" style={{ borderTop: '1px solid var(--border-subtle)', background: 'rgba(7, 10, 18, 0.5)' }}>
      <div className="container" ref={ref}>
        
        {/* Section Header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '2rem' }}>
          <div>
            <span className="section-label">
              <i className="fa-solid fa-diagram-project text-emerald" />
              Interactive Architecture Topology & Code Blueprint
            </span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginTop: '4px' }}>
              Distributed System Infrastructure Graph
            </h2>
          </div>
          <span style={{
            fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-emerald)',
            background: 'var(--accent-emerald-glow)', padding: '5px 14px', borderRadius: '9999px',
            border: '1px solid rgba(16,185,129,0.3)', fontWeight: 700,
          }}>
            CLICK ANY NODE TO INSPECT
          </span>
        </div>

        {/* Visual Node Flow Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '8px', marginBottom: '1.5rem' }}>
          {ARCH_NODES.map((node) => {
            const isSelected = node.id === selectedNodeId;
            return (
              <button
                key={node.id}
                onClick={() => handleSelectNode(node.id)}
                style={{
                  padding: '12px 14px', borderRadius: '12px', textAlign: 'left',
                  background: isSelected ? 'var(--surface-card-hover)' : 'var(--surface-card)',
                  border: isSelected ? `2px solid ${node.color}` : '1px solid var(--border-dim)',
                  boxShadow: isSelected ? `0 0 20px ${node.color}30` : undefined,
                  cursor: 'pointer', transition: 'all 0.25s ease',
                  position: 'relative', overflow: 'hidden',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '8px',
                    background: `${node.color}15`, border: `1px solid ${node.color}35`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: node.color, fontSize: '0.9rem',
                  }}>
                    <i className={`fa-solid ${node.icon}`} />
                  </div>
                  <span style={{ fontSize: '0.58rem', fontFamily: 'var(--font-mono)', color: node.color, fontWeight: 700 }}>
                    {node.badge}
                  </span>
                </div>
                <div style={{ color: '#fff', fontSize: '0.82rem', fontWeight: 700 }}>{node.name}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.62rem', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
                  {node.latency}
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Node Detail & Code Inspector Split Card */}
        <motion.div
          key={selectedNodeId}
          className="glass-card"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          style={{ padding: '1.5rem', border: `1px solid ${activeNode.color}40` }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }} className="arch-inspector-grid">
            
            {/* Left: Node Specs & Architecture Context */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{
                  fontSize: '0.62rem', fontFamily: 'var(--font-mono)', color: activeNode.color,
                  background: `${activeNode.color}18`, padding: '2px 8px', borderRadius: '4px',
                  border: `1px solid ${activeNode.color}35`, fontWeight: 700,
                }}>{activeNode.domain}</span>
                <span style={{ fontSize: '0.62rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                  Protocol: {activeNode.protocol}
                </span>
              </div>

              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>
                {activeNode.name}
              </h3>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                {activeNode.desc}
              </p>

              {/* Specs Metric Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
                <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'var(--surface-dark)', border: '1px solid var(--border-dim)' }}>
                  <div style={{ fontSize: '0.6rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Architecture Focus</div>
                  <div style={{ fontSize: '0.85rem', fontFamily: 'var(--font-mono)', color: activeNode.color, fontWeight: 700, marginTop: '2px' }}>{activeNode.throughput}</div>
                </div>
                <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'var(--surface-dark)', border: '1px solid var(--border-dim)' }}>
                  <div style={{ fontSize: '0.6rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Implementation Detail</div>
                  <div style={{ fontSize: '0.85rem', fontFamily: 'var(--font-mono)', color: '#fff', fontWeight: 700, marginTop: '2px' }}>{activeNode.latency}</div>
                </div>
              </div>
            </div>

            {/* Right: Illustrative Code Blueprint */}
            <div style={{ background: 'var(--surface-dark)', borderRadius: '12px', border: '1px solid var(--border-dim)', overflow: 'hidden' }}>
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '8px 14px', background: 'rgba(5,7,13,0.8)', borderBottom: '1px solid var(--border-subtle)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="terminal-dot red" style={{ width: '8px', height: '8px' }} />
                  <span className="terminal-dot yellow" style={{ width: '8px', height: '8px' }} />
                  <span className="terminal-dot green" style={{ width: '8px', height: '8px' }} />
                  <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginLeft: '4px' }}>
                    illustrative-architecture-snippet.java
                  </span>
                </div>
                <button
                  onClick={handleCopyCode}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    padding: '4px 10px', borderRadius: '5px', fontSize: '0.65rem',
                    fontFamily: 'var(--font-mono)', background: 'var(--surface-card)',
                    border: '1px solid var(--border-dim)', color: copied ? 'var(--accent-emerald)' : 'var(--text-muted)',
                    cursor: 'pointer', transition: 'all 0.2s ease',
                  }}
                >
                  <i className={copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'} />
                  <span>{copied ? 'COPIED!' : 'COPY CODE'}</span>
                </button>
              </div>
              <pre style={{
                padding: '14px', margin: 0, fontSize: '0.72rem', fontFamily: 'var(--font-mono)',
                color: 'var(--text-secondary)', lineHeight: 1.65, overflowX: 'auto', maxHeight: '240px',
              }}>
                <code>{activeNode.codeSnippet}</code>
              </pre>
            </div>

          </div>
        </motion.div>

      </div>

      <style>{`
        .arch-inspector-grid > * { min-width: 0; }
        @media (min-width: 1024px) {
          .arch-inspector-grid { grid-template-columns: 1fr 1.3fr !important; }
        }
      `}</style>
    </section>
  );
}
