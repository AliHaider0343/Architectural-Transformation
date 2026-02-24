import { useState } from "react";

const colors = {
  bg: "#0a0f1a",
  cardBg: "#111827",
  cardBorder: "#1e293b",
  accent: "#3b82f6",
  accentDim: "#1e40af",
  danger: "#ef4444",
  dangerDim: "#7f1d1d",
  warning: "#f59e0b",
  warningDim: "#78350f",
  success: "#10b981",
  successDim: "#064e3b",
  purple: "#8b5cf6",
  purpleDim: "#4c1d95",
  text: "#e2e8f0",
  textDim: "#94a3b8",
  textMuted: "#64748b",
  white: "#ffffff",
};

const Box = ({ x, y, w, h, fill, stroke, label, sublabel, icon, opacity = 1, dashed = false, glow = false, badge = null, badgeColor = colors.danger }) => (
  <g opacity={opacity}>
    {glow && (
      <rect x={x - 2} y={y - 2} width={w + 4} height={h + 4} rx="10" fill="none" stroke={stroke} strokeWidth="1" opacity="0.3">
        <animate attributeName="opacity" values="0.1;0.4;0.1" dur="2s" repeatCount="indefinite" />
      </rect>
    )}
    <rect
      x={x} y={y} width={w} height={h} rx="8"
      fill={fill} stroke={stroke} strokeWidth="1.5"
      strokeDasharray={dashed ? "6,4" : "none"}
    />
    {icon && (
      <text x={x + w / 2} y={y + (sublabel ? h / 2 - 8 : h / 2 - 2)} textAnchor="middle" fontSize="18" fill={colors.white}>
        {icon}
      </text>
    )}
    <text x={x + w / 2} y={y + (sublabel ? h / 2 + 10 : h / 2 + (icon ? 14 : 5))} textAnchor="middle" fontSize="11" fontWeight="600" fill={colors.text} fontFamily="'JetBrains Mono', monospace">
      {label}
    </text>
    {sublabel && (
      <text x={x + w / 2} y={y + h / 2 + 24} textAnchor="middle" fontSize="9" fill={colors.textMuted} fontFamily="'JetBrains Mono', monospace">
        {sublabel}
      </text>
    )}
    {badge && (
      <g>
        <rect x={x + w - 8} y={y - 8} width={badge.length * 6 + 12} height="16" rx="8" fill={badgeColor} />
        <text x={x + w - 8 + (badge.length * 6 + 12) / 2} y={y + 3} textAnchor="middle" fontSize="8" fontWeight="700" fill={colors.white} fontFamily="'JetBrains Mono', monospace">
          {badge}
        </text>
      </g>
    )}
  </g>
);

const Arrow = ({ x1, y1, x2, y2, color = colors.textMuted, dashed = false, label = "", animated = false, thick = false }) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);
  const ux = dx / len;
  const uy = dy / len;
  const ax2 = x2 - ux * 6;
  const ay2 = y2 - uy * 6;

  return (
    <g>
      <line
        x1={x1} y1={y1} x2={ax2} y2={ay2}
        stroke={color} strokeWidth={thick ? 2 : 1.2}
        strokeDasharray={dashed ? "4,3" : "none"}
        markerEnd={`url(#arrow-${color.replace('#', '')})`}
      />
      {animated && (
        <circle r="2.5" fill={color} opacity="0.8">
          <animateMotion dur="2s" repeatCount="indefinite" path={`M${x1},${y1} L${ax2},${ay2}`} />
        </circle>
      )}
      {label && (
        <text x={(x1 + x2) / 2 + 8} y={(y1 + y2) / 2 - 6} fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace" textAnchor="middle">
          {label}
        </text>
      )}
    </g>
  );
};

const CurvedArrow = ({ x1, y1, x2, y2, cx, cy, color = colors.textMuted, label = "" }) => (
  <g>
    <path
      d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`}
      fill="none" stroke={color} strokeWidth="1.2"
      markerEnd={`url(#arrow-${color.replace('#', '')})`}
    />
    {label && (
      <text x={cx} y={cy - 8} fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace" textAnchor="middle">
        {label}
      </text>
    )}
  </g>
);

const XMark = ({ x, y }) => (
  <g>
    <circle cx={x} cy={y} r="10" fill={colors.dangerDim} stroke={colors.danger} strokeWidth="1.5" />
    <line x1={x - 4} y1={y - 4} x2={x + 4} y2={y + 4} stroke={colors.danger} strokeWidth="2" />
    <line x1={x + 4} y1={y - 4} x2={x - 4} y2={y + 4} stroke={colors.danger} strokeWidth="2" />
  </g>
);

const SectionLabel = ({ x, y, label, color = colors.textMuted }) => (
  <text x={x} y={y} fontSize="9" fontWeight="700" fill={color} fontFamily="'JetBrains Mono', monospace" letterSpacing="2" textTransform="uppercase">
    {label}
  </text>
);

const InitialArchitecture = () => (
  <svg viewBox="0 0 880 560" style={{ width: "100%", height: "auto" }}>
    <defs>
      <marker id={`arrow-${colors.textMuted.replace('#', '')}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill={colors.textMuted} />
      </marker>
      <marker id={`arrow-${colors.danger.replace('#', '')}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill={colors.danger} />
      </marker>
      <marker id={`arrow-${colors.accent.replace('#', '')}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill={colors.accent} />
      </marker>
      <marker id={`arrow-${colors.warning.replace('#', '')}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill={colors.warning} />
      </marker>
    </defs>
    <rect width="880" height="560" fill={colors.bg} rx="12" />

    <text x="440" y="36" textAnchor="middle" fontSize="18" fontWeight="800" fill={colors.danger} fontFamily="'JetBrains Mono', monospace" letterSpacing="1">
      VERITAS — INITIAL ARCHITECTURE
    </text>
    <text x="440" y="52" textAnchor="middle" fontSize="10" fill={colors.textMuted} fontFamily="'JetBrains Mono', monospace">
      Monolithic · $900+/mo fixed costs · Max 3-4 concurrent cases · Frequent OOM crashes
    </text>

    {/* Users */}
    <Box x={370} y={70} w={140} h={50} fill={colors.cardBg} stroke={colors.cardBorder} label="Frontend / Users" icon="👤" />

    {/* Monolithic ECS */}
    <rect x={100} y={160} width={680} height={200} rx="10" fill="none" stroke={colors.danger} strokeWidth="1.5" strokeDasharray="8,4" opacity="0.6" />
    <text x={120} y={180} fontSize="10" fontWeight="700" fill={colors.danger} fontFamily="'JetBrains Mono', monospace" letterSpacing="1">
      MONOLITHIC ECS CLUSTER — ALWAYS ON
    </text>

    {/* Worker 1 */}
    <Box x={130} y={200} w={190} h={70} fill={colors.dangerDim} stroke={colors.danger} label="Worker Process 1" sublabel="16 vCPU / 32 GB RAM" icon="⚙️" badge="ALWAYS ON" badgeColor={colors.danger} />

    {/* Worker 2 */}
    <Box x={360} y={200} w={190} h={70} fill={colors.dangerDim} stroke={colors.danger} label="Worker Process 2" sublabel="16 vCPU / 32 GB RAM" icon="⚙️" badge="ALWAYS ON" badgeColor={colors.danger} />

    {/* Backend */}
    <Box x={590} y={200} w={160} h={70} fill={colors.cardBg} stroke={colors.cardBorder} label="Backend API" sublabel="Tightly coupled" icon="🔗" />

    {/* Memory problem callout */}
    <rect x={130} y={290} width={420} height={50} rx="6" fill="rgba(239,68,68,0.08)" stroke={colors.danger} strokeWidth="1" strokeDasharray="4,3" />
    <text x={340} y={312} textAnchor="middle" fontSize="10" fontWeight="600" fill={colors.danger} fontFamily="'JetBrains Mono', monospace">
      ⚠ Full document sets loaded into memory → OOM kills
    </text>
    <text x={340} y={326} textAnchor="middle" fontSize="9" fill={colors.textMuted} fontFamily="'JetBrains Mono', monospace">
      50K+ pages in RAM simultaneously · No streaming · No batch windows
    </text>

    {/* Sidecar PgBouncers */}
    <SectionLabel x={120} y={385} label="FRAGMENTED CONNECTION POOLS" color={colors.warning} />

    <Box x={130} y={395} w={140} h={45} fill={colors.warningDim} stroke={colors.warning} label="PgBouncer Sidecar" sublabel="Worker 1" />
    <Box x={300} y={395} w={140} h={45} fill={colors.warningDim} stroke={colors.warning} label="PgBouncer Sidecar" sublabel="Worker 2" />
    <Box x={470} y={395} w={140} h={45} fill={colors.warningDim} stroke={colors.warning} label="PgBouncer Sidecar" sublabel="Backend" />

    {/* RDS */}
    <Box x={300} y={480} w={280} h={55} fill={colors.dangerDim} stroke={colors.danger} label="PostgreSQL RDS — Large Instance" sublabel="$400/mo · ~25 conn limit · EXHAUSTED" icon="🗄️" glow={true} badge="BOTTLENECK" />

    {/* Arrows */}
    <Arrow x1={440} y1={120} x2={440} y2={200} color={colors.textMuted} />
    <Arrow x1={225} y1={270} x2={200} y2={395} color={colors.warning} label="" />
    <Arrow x1={455} y1={270} x2={370} y2={395} color={colors.warning} />
    <Arrow x1={670} y1={270} x2={540} y2={395} color={colors.warning} />

    <Arrow x1={200} y1={440} x2={350} y2={480} color={colors.danger} dashed={true} />
    <Arrow x1={370} y1={440} x2={410} y2={480} color={colors.danger} dashed={true} />
    <Arrow x1={540} y1={440} x2={500} y2={480} color={colors.danger} dashed={true} />

    {/* Failure markers */}
    <XMark x={270} y={465} />
    <XMark x={480} y={460} />

    {/* Cost callout */}
    <rect x={660} y={400} width={195} height={110} rx="8" fill="rgba(239,68,68,0.06)" stroke={colors.danger} strokeWidth="1" />
    <text x={757} y={420} textAnchor="middle" fontSize="10" fontWeight="700" fill={colors.danger} fontFamily="'JetBrains Mono', monospace">MONTHLY COST</text>
    <text x={757} y={440} textAnchor="middle" fontSize="9" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">Compute: ~$500/mo</text>
    <text x={757} y={456} textAnchor="middle" fontSize="9" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">Database: ~$400/mo</text>
    <line x1={680} y1={466} x2={834} y2={466} stroke={colors.danger} strokeWidth="0.5" />
    <text x={757} y={482} textAnchor="middle" fontSize="12" fontWeight="800" fill={colors.danger} fontFamily="'JetBrains Mono', monospace">TOTAL: ~$900/mo</text>
    <text x={757} y={498} textAnchor="middle" fontSize="9" fill={colors.textMuted} fontFamily="'JetBrains Mono', monospace">Max 3-4 cases, fixed</text>
  </svg>
);

const RedesignedArchitecture = () => (
  <svg viewBox="0 0 960 750" style={{ width: "100%", height: "auto" }}>
    <defs>
      <marker id={`arrow2-${colors.textMuted.replace('#', '')}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill={colors.textMuted} />
      </marker>
      <marker id={`arrow2-${colors.accent.replace('#', '')}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill={colors.accent} />
      </marker>
      <marker id={`arrow2-${colors.success.replace('#', '')}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill={colors.success} />
      </marker>
      <marker id={`arrow2-${colors.purple.replace('#', '')}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill={colors.purple} />
      </marker>
      <marker id={`arrow2-${colors.warning.replace('#', '')}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill={colors.warning} />
      </marker>
    </defs>
    <rect width="960" height="750" fill={colors.bg} rx="12" />

    <text x="480" y="36" textAnchor="middle" fontSize="18" fontWeight="800" fill={colors.success} fontFamily="'JetBrains Mono', monospace" letterSpacing="1">
      VERITAS — REDESIGNED ARCHITECTURE
    </text>
    <text x="480" y="52" textAnchor="middle" fontSize="10" fill={colors.textMuted} fontFamily="'JetBrains Mono', monospace">
      Event-Driven · $27/mo fixed + $0.50/case · 1000s concurrent · Zero OOM · Self-healing
    </text>

    {/* Users */}
    <Box x={400} y={70} w={160} h={50} fill={colors.cardBg} stroke={colors.cardBorder} label="Frontend / Users" icon="👤" />

    {/* Backend API */}
    <Box x={400} y={155} w={160} h={55} fill={colors.cardBg} stroke={colors.accent} label="Backend API" sublabel="Always-on · Warm pool" icon="🌐" badge="$9/mo" badgeColor={colors.accentDim} />

    {/* SQS Queue */}
    <Box x={400} y={248} w={160} h={55} fill="rgba(245,158,11,0.1)" stroke={colors.warning} label="AWS SQS Queue" sublabel="Decoupling layer" icon="📨" badge="∞ BUFFER" badgeColor={colors.warningDim} />

    {/* Dispatcher */}
    <Box x={400} y={340} w={160} h={55} fill="rgba(139,92,246,0.1)" stroke={colors.purple} label="Dispatcher Service" sublabel="0.25 vCPU · Polls 5s" icon="🎯" badge="$9/mo" badgeColor={colors.purpleDim} />

    {/* Arrows: top flow */}
    <Arrow x1={480} y1={120} x2={480} y2={155} color={colors.textMuted} />
    <Arrow x1={480} y1={210} x2={480} y2={248} color={colors.accent} label="" />
    <Arrow x1={480} y1={303} x2={480} y2={340} color={colors.warning} animated={true} />

    {/* Ephemeral Workers Zone */}
    <rect x={60} y={425} width={840} height={115} rx="10" fill="none" stroke={colors.success} strokeWidth="1.5" strokeDasharray="8,4" opacity="0.5" />
    <text x={80} y={445} fontSize="10" fontWeight="700" fill={colors.success} fontFamily="'JetBrains Mono', monospace" letterSpacing="1">
      EPHEMERAL FARGATE TASKS — ON-DEMAND · NO TIME LIMIT · SELF-DESTRUCT
    </text>

    <Box x={80} y={455} w={155} h={70} fill={colors.successDim} stroke={colors.success} label="Case Task #1" sublabel="16 vCPU / 32GB" icon="📄" />
    <Box x={260} y={455} w={155} h={70} fill={colors.successDim} stroke={colors.success} label="Case Task #2" sublabel="16 vCPU / 32GB" icon="📄" />
    <Box x={440} y={455} w={155} h={70} fill={colors.successDim} stroke={colors.success} label="Case Task #3" sublabel="16 vCPU / 32GB" icon="📄" />
    <Box x={620} y={455} w={115} h={70} fill={colors.successDim} stroke={colors.success} label="Task #N" sublabel="~$0.50/case" icon="📄" />
    <text x={775} y={490} fontSize="22" fill={colors.success} fontFamily="'JetBrains Mono', monospace">···</text>

    {/* Dispatcher to workers */}
    <Arrow x1={440} y1={395} x2={157} y2={455} color={colors.purple} />
    <Arrow x1={460} y1={395} x2={337} y2={455} color={colors.purple} />
    <Arrow x1={480} y1={395} x2={517} y2={455} color={colors.purple} />
    <Arrow x1={500} y1={395} x2={677} y2={455} color={colors.purple} />

    {/* Memory optimization callout */}
    <rect x={750} y={440} width={145} height={100} rx="8" fill="rgba(16,185,129,0.06)" stroke={colors.success} strokeWidth="1" />
    <text x={822} y={458} textAnchor="middle" fontSize="9" fontWeight="700" fill={colors.success} fontFamily="'JetBrains Mono', monospace">MEMORY MGMT</text>
    <text x={822} y={474} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">Batch streaming</text>
    <text x={822} y={487} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">Flush → S3 → GC</text>
    <text x={822} y={500} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">-70% peak RAM</text>
    <text x={822} y={520} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">3x retry/stage</text>
    <text x={822} y={533} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">Checkpoint resume</text>

    {/* S3 Buffer */}
    <Box x={100} y={580} w={170} h={55} fill="rgba(245,158,11,0.08)" stroke={colors.warning} label="S3 Write Buffer" sublabel="JSON staging · Checkpoints" icon="🪣" />

    {/* Centralized PgBouncer */}
    <Box x={370} y={580} w={220} h={55} fill="rgba(59,130,246,0.1)" stroke={colors.accent} label="Centralized PgBouncer ×2" sublabel="HA · Transaction-mode · $18/mo" icon="🔀" badge="500:1 RATIO" badgeColor={colors.accentDim} />

    {/* DLQ */}
    <Box x={700} y={580} w={150} h={55} fill="rgba(239,68,68,0.08)" stroke={colors.danger} label="Dead Letter Queue" sublabel="Failed after 3 retries" icon="⚠️" />

    {/* Workers to S3 and PgBouncer */}
    <Arrow x1={157} y1={525} x2={185} y2={580} color={colors.warning} />
    <Arrow x1={337} y1={525} x2={380} y2={580} color={colors.accent} />
    <Arrow x1={517} y1={525} x2={480} y2={580} color={colors.accent} />
    <Arrow x1={677} y1={525} x2={700} y2={580} color={colors.danger} dashed={true} />

    {/* S3 to PgBouncer (batch insert) */}
    <Arrow x1={270} y1={607} x2={370} y2={607} color={colors.warning} label="batch insert" />

    {/* RDS */}
    <Box x={370} y={675} w={220} h={55} fill="rgba(16,185,129,0.1)" stroke={colors.success} label="PostgreSQL RDS — Small" sublabel="$23/mo · 40 conns · HEADROOM" icon="🗄️" badge="96% SAVINGS" badgeColor={colors.successDim} />

    {/* PgBouncer to RDS */}
    <Arrow x1={480} y1={635} x2={480} y2={675} color={colors.accent} thick={true} label="40 conns" />

    {/* Observability */}
    <rect x={28} y={160} width={130} height={165} rx="8" fill="rgba(139,92,246,0.06)" stroke={colors.purple} strokeWidth="1" />
    <text x={93} y={180} textAnchor="middle" fontSize="9" fontWeight="700" fill={colors.purple} fontFamily="'JetBrains Mono', monospace">OBSERVABILITY</text>
    <text x={93} y={198} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">CloudWatch</text>
    <text x={93} y={213} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">dashboards</text>
    <text x={93} y={233} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">Connection pool</text>
    <text x={93} y={248} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">utilization</text>
    <text x={93} y={268} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">Task success rate</text>
    <text x={93} y={288} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">Memory metrics</text>
    <text x={93} y={308} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">Feature flags</text>

    {/* Lambda rejected callout */}
    <rect x={680} y={160} width={250} height={90} rx="8" fill="rgba(239,68,68,0.06)" stroke={colors.danger} strokeWidth="1" />
    <text x={805} y={180} textAnchor="middle" fontSize="9" fontWeight="700" fill={colors.danger} fontFamily="'JetBrains Mono', monospace">❌ LAMBDA REJECTED</text>
    <text x={805} y={198} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">Max 15 min execution</text>
    <text x={805} y={213} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">Cases run hours → days</text>
    <text x={805} y={228} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">672× beyond Lambda limit</text>
    <text x={805} y={243} textAnchor="middle" fontSize="8" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">Fargate: NO time limit ✓</text>

    {/* Cost summary */}
    <rect x={680} y={275} width={250} height={110} rx="8" fill="rgba(16,185,129,0.06)" stroke={colors.success} strokeWidth="1" />
    <text x={805} y={295} textAnchor="middle" fontSize="10" fontWeight="700" fill={colors.success} fontFamily="'JetBrains Mono', monospace">MONTHLY COST</text>
    <text x={805} y={314} textAnchor="middle" fontSize="9" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">Dispatcher: $9/mo</text>
    <text x={805} y={330} textAnchor="middle" fontSize="9" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">PgBouncer: $18/mo</text>
    <text x={805} y={346} textAnchor="middle" fontSize="9" fill={colors.textDim} fontFamily="'JetBrains Mono', monospace">RDS: $23/mo</text>
    <line x1={700} y1={354} x2={910} y2={354} stroke={colors.success} strokeWidth="0.5" />
    <text x={805} y={372} textAnchor="middle" fontSize="12" fontWeight="800" fill={colors.success} fontFamily="'JetBrains Mono', monospace">FIXED: $27/mo + $0.50/case</text>
  </svg>
);

export default function ArchitectureDiagrams() {
  const [view, setView] = useState("both");

  return (
    <div style={{
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      background: "#050810",
      minHeight: "100vh",
      padding: "24px",
      color: colors.text,
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700;800&display=swap');
      `}</style>

      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        {/* Context note */}
        <div style={{
          background: colors.cardBg,
          border: `1px solid ${colors.cardBorder}`,
          borderRadius: 8,
          padding: "12px 20px",
          marginBottom: 24,
          fontSize: 11,
          color: colors.textDim,
          fontStyle: "italic",
        }}>
          This diagram illustrates the architectural decisions described in my written response to: <span style={{ color: colors.white, fontStyle: "normal", fontWeight: 600 }}>"Describe a situation where you were accountable for solution architecture decisions that materially impacted cost, delivery timeline, technical debt, or performance."</span>
        </div>

        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <h1 style={{
            fontSize: 28, fontWeight: 800, color: colors.white, margin: 0,
            letterSpacing: 2, textTransform: "uppercase",
          }}>
            Veritas Platform — Architecture Evolution
          </h1>
          <p style={{ fontSize: 12, color: colors.textMuted, margin: "8px 0 20px" }}>
            AI Medical-Legal Case Processing System · Veritas Platform · AWS Infrastructure
          </p>

          <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
            {["both", "before", "after"].map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                style={{
                  padding: "8px 20px",
                  borderRadius: 6,
                  border: `1px solid ${view === v ? colors.accent : colors.cardBorder}`,
                  background: view === v ? colors.accentDim : colors.cardBg,
                  color: view === v ? colors.white : colors.textDim,
                  cursor: "pointer",
                  fontSize: 11,
                  fontWeight: 700,
                  fontFamily: "inherit",
                  letterSpacing: 1,
                  textTransform: "uppercase",
                }}
              >
                {v === "both" ? "Compare" : v === "before" ? "Before" : "After"}
              </button>
            ))}
          </div>
        </div>

        {(view === "both" || view === "before") && (
          <div style={{ marginBottom: 32 }}>
            <InitialArchitecture />
          </div>
        )}

        {view === "both" && (
          <div style={{
            textAlign: "center", padding: "16px 0", fontSize: 24,
            color: colors.success, fontWeight: 800, letterSpacing: 4,
          }}>
            ▼ REDESIGN ▼
          </div>
        )}

        {(view === "both" || view === "after") && (
          <div>
            <RedesignedArchitecture />
          </div>
        )}

        {/* Comparison strip */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr",
          gap: 12, marginTop: 24, padding: 16,
          background: colors.cardBg, borderRadius: 10, border: `1px solid ${colors.cardBorder}`,
        }}>
          {[
            { label: "Fixed Cost", before: "$900/mo", after: "$27/mo", delta: "-96%" },
            { label: "Max Cases", before: "3-4", after: "1000s+", delta: "∞" },
            { label: "Failure Rate", before: "Frequent OOM", after: "Zero", delta: "-100%" },
            { label: "Exec Time Limit", before: "∞ (stuck)", after: "∞ (by design)", delta: "✓" },
          ].map((m, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 9, color: colors.textMuted, marginBottom: 4, fontWeight: 700, letterSpacing: 1 }}>{m.label}</div>
              <div style={{ fontSize: 11, color: colors.danger, textDecoration: "line-through", opacity: 0.7 }}>{m.before}</div>
              <div style={{ fontSize: 14, color: colors.success, fontWeight: 800 }}>{m.after}</div>
              <div style={{ fontSize: 10, color: colors.accent, fontWeight: 700 }}>{m.delta}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
