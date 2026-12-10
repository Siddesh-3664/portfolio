import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import useInView from '../hooks/useInView';
import { TATA_ELXSI_YEARS_LABEL } from '../utils/experienceCalculator';

const SIM_LABS = {
  iot: {
    id: 'iot',
    name: 'Connected Vehicle FOTA & MQTT Lab',
    domain: `Automotive IoT (Tata Elxsi - ${TATA_ELXSI_YEARS_LABEL})`,
    badge: 'AUTOMOTIVE IOT CLOUD',
    badgeColor: 'var(--accent-cyan)',
    desc: 'Illustrative simulation of vehicle telemetry ingestion via MQTT, Redis state caching, and remote Firmware Over-The-Air (FOTA) trigger orchestration.',
    steps: [
      { id: 1, label: '01. MQTT INGEST', name: 'Vehicle Telemetry Pipe' },
      { id: 2, label: '02. REDIS CACHE', name: 'Low-Latency State Sync' },
      { id: 3, label: '03. FOTA TRIGGER', name: 'Firmware Update API' },
      { id: 4, label: '04. KAFKA DISPATCH', name: 'ECU Event Topic' },
      { id: 5, label: '05. VEHICLE ACK', name: 'Firmware Verified' },
    ],
    presets: [
      { id: 'TESLA_ECU_OTA', name: 'Powertrain ECU Firmware v4.8 Over-The-Air', target: 'VIN-KA-04-EV-9821' },
      { id: 'ADAS_CAMERA_PATCH', name: 'ADAS Vision & Radar Telemetry Stream', target: 'VIN-KA-01-EV-4412' },
      { id: 'BATTERY_TELEMETRY_BURST', name: 'High-Frequency BMS Telemetry Stream (100 Hz)', target: 'FLEET-BATTERY-100' },
    ],
    topic: 'iot.automotive.telemetry.v2',
  },
  telecom: {
    id: 'telecom',
    name: 'Telecom SOM & Kafka Event Lab',
    domain: 'Telecom OSS/BSS Core (6D Tech)',
    badge: 'TELECOM SOM ORCHESTRATION',
    badgeColor: 'var(--accent-emerald)',
    desc: 'Simulate high-throughput Telecom Service Order Management (SOM) lifecycle decomposition, Kafka event streaming, and OSS/BSS service fulfillment.',
    steps: [
      { id: 1, label: '01. INGRESS', name: 'REST Order Gateway' },
      { id: 2, label: '02. VALIDATE', name: 'SOM Rule Validator' },
      { id: 3, label: '03. DECOMPOSE', name: 'Kafka Partition Broker' },
      { id: 4, label: '04. PROVISION', name: 'OSS/BSS Workers' },
      { id: 5, label: '05. FULFILL', name: 'State Sync & ACK' },
    ],
    presets: [
      { id: '5G_ENTERPRISE_SLICE', name: '5G Ultra-Low-Latency Network Slice (URLLC)', target: 'TELCO-CORP-9842' },
      { id: 'FTTH_GIGABIT_BROADBAND', name: 'FTTH Gigabit Fiber Service Activation', target: 'ONT-GPON-904128' },
      { id: 'IOT_SIM_FLEET', name: 'Bulk IoT SIM Fleet Onboarding (10,000 Nodes)', target: 'BATCH-2025-SIM-771' },
    ],
    topic: 'telecom.som.order.events.v1',
  },
  smartgrid: {
    id: 'smartgrid',
    name: 'Smart Meter & DB Migration Lab',
    domain: 'Smart Grid & Cloud (Intelliswift / Bosch)',
    badge: 'SMART GRID & DATABASE MIGRATION',
    badgeColor: 'var(--accent-amber)',
    desc: 'Simulate smart energy meter telemetry ingestion, cron job aggregation batch processing, and live data pipeline routing from MySQL to PostgreSQL.',
    steps: [
      { id: 1, label: '01. API INGRESS', name: 'AWS API Gateway' },
      { id: 2, label: '02. CRON SINK', name: 'Scheduled Batch Engine' },
      { id: 3, label: '03. SCHEMA MAP', name: 'MySQL ➔ Postgres Transform' },
      { id: 4, label: '04. DB PERSIST', name: 'PostgreSQL Optimized Sink' },
      { id: 5, label: '05. AUDIT COMMIT', name: 'Controlled Rollout Verified' },
    ],
    presets: [
      { id: 'SMART_METER_HOURLY', name: 'Grid Substation Hourly Consumption Batch (50,000 Meters)', target: 'GRID-ZONE-BENGALURU-EAST' },
      { id: 'DYNAMIC_TARIFF_SYNC', name: 'Peak Load Dynamic Tariff Rate Distribution', target: 'BOSCH-SMART-GRID-SYS' },
      { id: 'DB_SCHEMA_MIGRATE', name: 'Simulated Schema & Index Migration (MySQL ➔ PostgreSQL)', target: 'MIGRATION-BATCH-108' },
    ],
    topic: 'smartgrid.meter.ingestion.v3',
  },
};

export default function Simulator() {
  const [ref] = useInView({ threshold: 0.05 });
  const [activeLabKey, setActiveLabKey] = useState('iot');
  const [selectedPreset, setSelectedPreset] = useState(SIM_LABS.iot.presets[0].id);
  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [logs, setLogs] = useState([]);
  const [payload, setPayload] = useState('// Standing by. Select a simulator tab and trigger the event stream.');
  const [statusText, setStatusText] = useState('IDLE / READY');
  const [statusColor, setStatusColor] = useState('var(--accent-emerald)');
  const logRef = useRef(null);

  const currentLab = SIM_LABS[activeLabKey];

  const handleTabChange = (key) => {
    if (isRunning) return;
    setActiveLabKey(key);
    setSelectedPreset(SIM_LABS[key].presets[0].id);
    setActiveStep(0);
    setCompletedSteps([]);
    setLogs([]);
    setPayload(JSON.stringify({
      lab: SIM_LABS[key].name,
      domain: SIM_LABS[key].domain,
      status: 'STANDBY',
      activeTopic: SIM_LABS[key].topic,
      preset: SIM_LABS[key].presets[0].name
    }, null, 2));
    setStatusText('IDLE / READY');
    setStatusColor('var(--accent-emerald)');
  };

  const addLog = (msg, type = 'info') => {
    const ts = new Date().toISOString().substring(11, 23);
    const prefixMap = { info: 'INFO', success: 'OK', event: 'STREAM', warn: 'WARN', redis: 'CACHE', mqtt: 'MQTT', kafka: 'KAFKA', db: 'DATABASE' };
    const colorMap = {
      info: 'var(--text-secondary)',
      success: 'var(--accent-emerald)',
      event: 'var(--accent-cyan)',
      warn: 'var(--accent-amber)',
      redis: 'var(--accent-rose)',
      mqtt: 'var(--accent-cyan)',
      kafka: 'var(--accent-purple)',
      db: 'var(--accent-amber)',
    };
    setLogs(prev => [...prev, { ts, prefix: prefixMap[type] || 'INFO', color: colorMap[type] || '#fff', msg }]);
    setTimeout(() => { if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight; }, 40);
  };

  const runSimulation = () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs([]);
    setCompletedSteps([]);
    setActiveStep(0);

    const presetObj = currentLab.presets.find(p => p.id === selectedPreset) || currentLab.presets[0];
    const txnId = `TXN-${Math.floor(100000 + Math.random() * 900000)}`;
    const traceId = `trace-${Math.random().toString(36).substring(2, 10)}`;

    setStatusText('PIPELINE STREAMING...');
    setStatusColor('var(--accent-cyan)');

    if (activeLabKey === 'iot') {
      // Step 1: MQTT Ingest
      setActiveStep(1);
      addLog(`[MQTT Broker] Received simulated vehicle packet on topic '/vehicle/telemetry/${presetObj.target}'`, 'mqtt');
      addLog(`[Payload Ingestion] Speed: 84 km/h | Battery: 91.4% | ECU State: NOMINAL | TxnId: ${txnId}`, 'info');
      setPayload(JSON.stringify({ txnId, traceId, domain: 'CONNECTED_VEHICLE_IOT', target: presetObj.target, telemetry: { speedKmh: 84.2, batteryPct: 91.4, tempC: 28.5, bmsState: 'OPTIMAL' }, timestamp: new Date().toISOString() }, null, 2));

      // Step 2: Redis State Sync
      setTimeout(() => {
        setCompletedSteps(p => [...p, 1]); setActiveStep(2);
        addLog(`[Redis L2 Cache] Cached simulated vehicle telemetry state in Redis cluster (Key: 'vehicle:${presetObj.target}:live', TTL: 60s, simulated low-latency write)`, 'redis');
        setPayload(JSON.stringify({ txnId, state: 'CACHED_IN_REDIS', cacheKey: `vehicle:${presetObj.target}:live`, cacheMode: 'simulated_low_latency', cacheHitRatio: 'simulated' }, null, 2));
      }, 700);

      // Step 3: FOTA Trigger
      setTimeout(() => {
        setCompletedSteps(p => [...p, 2]); setActiveStep(3);
        addLog(`[FOTA Trigger API] Initiating firmware payload distribution [Target ECU: Powertrain-v4.8, Checksum: SHA-256 Valid]`, 'event');
        addLog(`[Northbound API] Cloud orchestration bridge confirmed signed firmware package.`, 'info');
        setPayload(JSON.stringify({ txnId, state: 'FOTA_INITIATED', firmwareVersion: 'v4.8.2-PROD', checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', targetVehicle: presetObj.target }, null, 2));
      }, 1500);

      // Step 4: Kafka Topic Dispatch
      setTimeout(() => {
        setCompletedSteps(p => [...p, 3]); setActiveStep(4);
        addLog(`[Kafka Producer] Published event to 'iot.fota.dispatch.queue' [Partition: 3, Offset: 94821]`, 'kafka');
        addLog(`[Microservice Bus] Downstream telemetry workers verified delivery to vehicle gateway.`, 'info');
        setPayload(JSON.stringify({ txnId, state: 'KAFKA_DISPATCHED', kafkaTopic: 'iot.fota.dispatch.queue', partition: 3, offset: 94821, compression: 'snappy' }, null, 2));
      }, 2300);

      // Step 5: Vehicle ACK & Complete
      setTimeout(() => {
        setCompletedSteps(p => [...p, 4]); setActiveStep(5);
        addLog(`[MQTT Bidirectional ACK] Vehicle ${presetObj.target} flashed new firmware & sent 200 OK ACK!`, 'success');
        addLog(`[Tata Elxsi Connected Vehicle Platform] FOTA deployment transaction ${txnId} SUCCESS!`, 'success');
        setStatusText('FOTA DEPLOYED & VERIFIED (OK)');
        setStatusColor('var(--accent-emerald)');
        setPayload(JSON.stringify({ txnId, finalState: 'FOTA_SUCCESS', vehicleAck: true, latencyTotalMs: 112, target: presetObj.target, platform: 'Tata Elxsi Connected Vehicle IoT' }, null, 2));
        setTimeout(() => { setCompletedSteps(p => [...p, 5]); setIsRunning(false); }, 300);
      }, 3100);

    } else if (activeLabKey === 'telecom') {
      // Step 1: Ingress
      setActiveStep(1);
      addLog(`[REST Order Ingress] POST /api/v1/som/orders received for ${presetObj.name}`, 'info');
      setPayload(JSON.stringify({ txnId, traceId, domain: 'TELECOM_OSS_BSS_SOM', orderType: selectedPreset, timestamp: new Date().toISOString(), tenant: presetObj.target }, null, 2));

      // Step 2: Validate
      setTimeout(() => {
        setCompletedSteps(p => [...p, 1]); setActiveStep(2);
        addLog(`[SOM Rule Validator] Validating credit check, SLA feasibility & inventory availability...`, 'info');
        addLog(`[Redis Lock] Acquired distributed lock for ${txnId} (TTL: 30s).`, 'redis');
        setPayload(JSON.stringify({ txnId, state: 'SOM_VALIDATED', inventory: 'AVAILABLE', slaProfile: 'URLLC_0_LOSS' }, null, 2));
      }, 700);

      // Step 3: Decompose
      setTimeout(() => {
        setCompletedSteps(p => [...p, 2]); setActiveStep(3);
        addLog(`[Kafka Stream] Published decomposed sub-tasks to 'telecom.som.order.decomposed' [Partition 2]`, 'kafka');
        addLog(`[Spring Boot Workers] Microservice consumer group acknowledged order graph.`, 'info');
        setPayload(JSON.stringify({ txnId, state: 'DECOMPOSED', subTasks: ['ALLOCATE_RAN_SLICE', 'CONFIGURE_UPF', 'SYNC_BILLING_BSS'] }, null, 2));
      }, 1500);

      // Step 4: Provision
      setTimeout(() => {
        setCompletedSteps(p => [...p, 3]); setActiveStep(4);
        addLog(`[Fulfillment Gateway] Provisioning Northbound BSS & Core Telecom network slice...`, 'info');
        addLog(`[Audit Log] Persisting state transitions to PostgreSQL & Apache Cassandra.`, 'db');
        setPayload(JSON.stringify({ txnId, state: 'PROVISIONING', ranCore: 'PROVISIONED', bssSync: 'COMPLETE' }, null, 2));
      }, 2300);

      // Step 5: Fulfill
      setTimeout(() => {
        setCompletedSteps(p => [...p, 4]); setActiveStep(5);
        addLog(`[Kafka Event] Emitted 'telecom.som.order.completed' with latency 142ms.`, 'success');
        addLog(`[6D Tech SOM Engine] Order ${txnId} successfully fulfilled and active!`, 'success');
        setStatusText('SOM ORDER FULFILLED (OK)');
        setStatusColor('var(--accent-emerald)');
        setPayload(JSON.stringify({ txnId, finalState: 'FULFILLED', executionTimeMs: 142, slaMet: true, engine: 'Spring Boot 3.x / Apache Kafka SOM Core' }, null, 2));
        setTimeout(() => { setCompletedSteps(p => [...p, 5]); setIsRunning(false); }, 300);
      }, 3100);

    } else {
      // Smart Grid Lab
      setActiveStep(1);
      addLog(`[AWS API Gateway] Ingesting smart grid batch payload from ${presetObj.target}`, 'info');
      setPayload(JSON.stringify({ txnId, traceId, domain: 'SMART_GRID_UTILITIES', batchTarget: presetObj.target, meterCount: 50000, timestamp: new Date().toISOString() }, null, 2));

      setTimeout(() => {
        setCompletedSteps(p => [...p, 1]); setActiveStep(2);
        addLog(`[Cron Job Scheduler] Automated cron aggregator triggered hourly rollup job at 00:00:00 IST`, 'event');
        addLog(`[Aggregation Worker] Batched 50,000 smart meter records into streaming partition chunks.`, 'info');
        setPayload(JSON.stringify({ txnId, state: 'CRON_BATCH_AGGREGATED', recordsAggregated: 50000, timeWindow: '60_MINUTES' }, null, 2));
      }, 700);

      setTimeout(() => {
        setCompletedSteps(p => [...p, 2]); setActiveStep(3);
        addLog(`[Schema Transformation] Converting legacy MySQL relational records to optimized PostgreSQL schema`, 'db');
        addLog(`[Query Optimizer] Applying batch indexing & partitioning for time-series smart meter sink.`, 'info');
        setPayload(JSON.stringify({ txnId, state: 'SCHEMA_MAPPED', source: 'MySQL_Legacy', target: 'PostgreSQL_16_Optimized', consistencyCheck: '100%_PASS' }, null, 2));
      }, 1500);

      setTimeout(() => {
        setCompletedSteps(p => [...p, 3]); setActiveStep(4);
        addLog(`[PostgreSQL Cluster] Bulk inserted the simulated meter metrics batch without simulated query contention.`, 'db');
        addLog(`[Cassandra Audit] Replicated immutable consumption audit trail.`, 'db');
        setPayload(JSON.stringify({ txnId, state: 'DB_PERSISTED', writeLatencyMs: 24.6, database: 'PostgreSQL', auditDatabase: 'Apache Cassandra' }, null, 2));
      }, 2300);

      setTimeout(() => {
        setCompletedSteps(p => [...p, 4]); setActiveStep(5);
        addLog(`[Migration & Sync Engine] Batch ${txnId} committed through the controlled-rollout migration path!`, 'success');
        addLog(`[Intelliswift / Bosch Smart Grid Platform] Data pipeline cycle completed successfully!`, 'success');
        setStatusText('GRID BATCH COMMITTED (OK)');
        setStatusColor('var(--accent-emerald)');
        setPayload(JSON.stringify({ txnId, finalState: 'MIGRATION_COMMITTED', controlledRollout: true, executionTimeMs: 188, platform: 'Intelliswift / Bosch Smart Meter IoT' }, null, 2));
        setTimeout(() => { setCompletedSteps(p => [...p, 5]); setIsRunning(false); }, 300);
      }, 3100);
    }
  };

  const getStepClass = (id) => {
    if (activeStep === id) return 'state-step active';
    if (completedSteps.includes(id)) return 'state-step completed';
    return 'state-step';
  };

  return (
    <section id="simulators" className="section" style={{ borderTop: '1px solid var(--border-subtle)', background: 'rgba(9, 13, 22, 0.6)' }}>
      <div className="container" ref={ref}>
        
        {/* Section Header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <span className="section-label">
              <i className="fa-solid fa-flask text-emerald" />
              04. Interactive Distributed Systems Simulation Lab
            </span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginTop: '6px' }}>
              Multi-Domain Interactive Simulator
            </h2>
          </div>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px',
            borderRadius: '9999px', background: `${currentLab.badgeColor}15`, color: currentLab.badgeColor,
            border: `1px solid ${currentLab.badgeColor}35`, fontSize: '0.72rem', fontFamily: 'var(--font-mono)', fontWeight: 700,
          }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: currentLab.badgeColor }} className="animate-pulse-dot" />
            {currentLab.badge}
          </span>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: '780px', marginBottom: '1.75rem', lineHeight: 1.7 }}>
          Choose any of the 3 major engineering domains below to run an illustrative simulation. Transaction IDs, timings, volumes, and payloads are generated locally for demonstration and are not production measurements.
        </p>

        {/* 3-Domain Selector Tabs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px', marginBottom: '1.5rem' }}>
          <button
            onClick={() => handleTabChange('iot')}
            className={`sim-tab-btn ${activeLabKey === 'iot' ? 'active' : ''}`}
            aria-pressed={activeLabKey === 'iot'}
            style={activeLabKey === 'iot' ? { borderColor: 'var(--accent-cyan)', background: 'rgba(6, 182, 212, 0.12)' } : {}}
          >
            <i className="fa-solid fa-car-side" style={{ color: 'var(--accent-cyan)', fontSize: '1rem' }} />
            <div style={{ textAlign: 'left' }}>
              <div style={{ color: activeLabKey === 'iot' ? '#fff' : 'var(--text-secondary)', fontWeight: 700 }}>🚗 Connected Vehicle IoT</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>FOTA APIs • MQTT • Redis • Tata Elxsi</div>
            </div>
          </button>

          <button
            onClick={() => handleTabChange('telecom')}
            className={`sim-tab-btn ${activeLabKey === 'telecom' ? 'active' : ''}`}
            aria-pressed={activeLabKey === 'telecom'}
            style={activeLabKey === 'telecom' ? { borderColor: 'var(--accent-emerald)', background: 'rgba(16, 185, 129, 0.12)' } : {}}
          >
            <i className="fa-solid fa-tower-cell" style={{ color: 'var(--accent-emerald)', fontSize: '1rem' }} />
            <div style={{ textAlign: 'left' }}>
              <div style={{ color: activeLabKey === 'telecom' ? '#fff' : 'var(--text-secondary)', fontWeight: 700 }}>📡 Telecom SOM Core</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Kafka Streams • OSS/BSS • 6D Tech</div>
            </div>
          </button>

          <button
            onClick={() => handleTabChange('smartgrid')}
            className={`sim-tab-btn ${activeLabKey === 'smartgrid' ? 'active' : ''}`}
            aria-pressed={activeLabKey === 'smartgrid'}
            style={activeLabKey === 'smartgrid' ? { borderColor: 'var(--accent-amber)', background: 'rgba(245, 158, 11, 0.12)' } : {}}
          >
            <i className="fa-solid fa-gauge-high" style={{ color: 'var(--accent-amber)', fontSize: '1rem' }} />
            <div style={{ textAlign: 'left' }}>
              <div style={{ color: activeLabKey === 'smartgrid' ? '#fff' : 'var(--text-secondary)', fontWeight: 700 }}>⚡ Smart Grid IoT & DB</div>
              <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>MySQL ➔ Postgres • Cron • Bosch</div>
            </div>
          </button>
        </div>

        {/* Simulator Dashboard Container */}
        <motion.div
          key={activeLabKey}
          className="glass-card"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ padding: '1.75rem', border: `1px solid ${currentLab.badgeColor}35` }}
        >
          {/* Controls Bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', paddingBottom: '1.25rem', borderBottom: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
              <label htmlFor="simulation-scenario" style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Select Test Scenario:</label>
              <select
                id="simulation-scenario"
                value={selectedPreset}
                onChange={(e) => setSelectedPreset(e.target.value)}
                disabled={isRunning}
                style={{
                  background: 'var(--surface-dark)', border: '1px solid var(--border-dim)', color: '#fff',
                  fontSize: '0.75rem', fontFamily: 'var(--font-mono)', borderRadius: '8px', padding: '8px 14px',
                  cursor: isRunning ? 'not-allowed' : 'pointer', outline: 'none', maxWidth: '100%', minWidth: 0,
                }}
              >
                {currentLab.presets.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>

              <button
                onClick={runSimulation}
                className="btn-primary"
                disabled={isRunning}
                style={{
                  fontSize: '0.75rem', padding: '9px 18px', minHeight: 'auto',
                  background: activeLabKey === 'iot' ? 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)' : (activeLabKey === 'smartgrid' ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' : undefined),
                  borderColor: currentLab.badgeColor,
                  opacity: isRunning ? 0.6 : 1, cursor: isRunning ? 'not-allowed' : 'pointer',
                }}
              >
                <i className="fa-solid fa-bolt" style={{ fontSize: '0.65rem' }} />
                <span>RUN SIMULATION</span>
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              Status:
              <span style={{
                padding: '4px 14px', borderRadius: '6px', fontWeight: 700,
                background: `${statusColor}18`, color: statusColor, border: `1px solid ${statusColor}35`,
              }}>{statusText}</span>
            </div>
          </div>

          {/* 5-Step Visual State Machine Flow */}
          <div style={{ marginTop: '1.25rem' }}>
            <div style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 600 }}>
              Simulated State Machine Pipeline:
            </div>
            <div className="state-grid">
              {currentLab.steps.map((s) => (
                <div key={s.id} className={getStepClass(s.id)}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: 'var(--text-muted)' }}>{s.label}</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.75rem', color: '#fff', marginTop: '4px' }}>{s.name}</div>
                  <div className="state-bar" />
                </div>
              ))}
            </div>
          </div>

          {/* Simulated Logs & JSON Payload Stream */}
          <div className="sim-output" style={{ marginTop: '1.25rem' }}>
            
            {/* Simulated Terminal Log Stream */}
            <div style={{ background: 'var(--surface-dark)', padding: '1.25rem', borderRadius: '14px', border: '1px solid var(--border-dim)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid var(--border-subtle)', fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '10px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff' }}>
                  <i className="fa-solid fa-list-check" style={{ color: currentLab.badgeColor }} />
                  <span>Simulated Stream Log</span>
                </span>
                <span style={{ fontSize: '0.62rem', color: currentLab.badgeColor }}>● {currentLab.topic}</span>
              </div>
              <div ref={logRef} style={{ height: '190px', overflowY: 'auto', fontSize: '0.68rem', fontFamily: 'var(--font-mono)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {logs.length === 0 && (
                  <div style={{ color: 'var(--text-muted)' }}>
                    {'// System standing by for '}{currentLab.name}{". Click 'RUN SIMULATION' above."}
                  </div>
                )}
                {logs.map((l, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: l.color }}>
                    <span style={{ color: 'var(--text-muted)', flexShrink: 0 }}>[{l.ts}]</span>
                    <span style={{ fontSize: '0.58rem', padding: '1px 6px', borderRadius: '4px', background: 'var(--surface-card)', border: '1px solid var(--border-dim)', color: 'var(--text-muted)', flexShrink: 0, fontWeight: 700 }}>{l.prefix}</span>
                    <span style={{ wordBreak: 'break-all' }}>{l.msg}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Active JSON Payload Inspector */}
            <div style={{ background: 'var(--surface-dark)', padding: '1.25rem', borderRadius: '14px', border: '1px solid var(--border-dim)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid var(--border-subtle)', fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginBottom: '10px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff' }}>
                  <i className="fa-solid fa-code" style={{ color: 'var(--accent-cyan)' }} />
                  <span>Active JSON Event Payload</span>
                </span>
                <span style={{ fontSize: '0.62rem', color: 'var(--text-dim)' }}>protocol: distributed.event.v2</span>
              </div>
              <pre style={{
                height: '190px', overflowY: 'auto', fontSize: '0.68rem', fontFamily: 'var(--font-mono)',
                color: 'var(--accent-emerald)', padding: '10px', background: 'var(--bg-carbon)',
                borderRadius: '8px', border: '1px solid var(--border-subtle)', lineHeight: 1.6, margin: 0,
              }}>{payload}</pre>
            </div>

          </div>
        </motion.div>

      </div>

      <style>{`
        .state-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
        .sim-output { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; }
        .sim-output > * { min-width: 0; }
        @media (min-width: 640px) {
          .state-grid { grid-template-columns: repeat(5, 1fr); }
        }
        @media (min-width: 1024px) {
          .sim-output { grid-template-columns: 7fr 5fr; }
        }
      `}</style>
    </section>
  );
}
