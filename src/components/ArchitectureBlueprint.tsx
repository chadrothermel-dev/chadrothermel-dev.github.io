import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Cloud,
  Cpu,
  Activity,
  ShieldCheck,
  Server,
  CheckCircle2,
  MousePointerClick,
} from 'lucide-react';
import {
  ARCHITECTURE_NODES,
  ARCHITECTURE_EDGES,
  type ArchitectureNode,
} from '../data/resumeData';
import { trackEvent } from '../utils/analytics';

const NODE_ICONS: Record<string, typeof Cloud> = {
  'hybrid-cloud': Cloud,
  'ai-automation': Cpu,
  observability: Activity,
  'security-dr': ShieldCheck,
  'virtualization-core': Server,
};

const NODE_COLORS: Record<string, { stroke: string; badge: string; glow: string }> = {
  'hybrid-cloud': {
    stroke: '#38bdf8',
    badge: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
    glow: 'shadow-sky-500/20',
  },
  'ai-automation': {
    stroke: '#34d399',
    badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    glow: 'shadow-emerald-500/20',
  },
  observability: {
    stroke: '#a78bfa',
    badge: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30',
    glow: 'shadow-violet-500/20',
  },
  'security-dr': {
    stroke: '#f59e0b',
    badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    glow: 'shadow-amber-500/20',
  },
  'virtualization-core': {
    stroke: '#22d3ee',
    badge: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
    glow: 'shadow-cyan-500/20',
  },
};

export function ArchitectureBlueprint() {
  const [activeId, setActiveId] = useState<string>('virtualization-core');
  const handleSelectNode = (id: string) => {
    setActiveId(id);
    trackEvent('architecture_node', `/architecture/${id}`);
  };
  const activeNode: ArchitectureNode =
    ARCHITECTURE_NODES.find((n) => n.id === activeId) ?? ARCHITECTURE_NODES[0];
  const ActiveIcon = NODE_ICONS[activeNode.id] ?? Server;

  const getNodeById = (id: string) => ARCHITECTURE_NODES.find((n) => n.id === id);

  return (
    <section id="architecture" className="no-print py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-sky-600 dark:text-sky-400">
              <MousePointerClick className="w-3.5 h-3.5" />
              Interactive System Blueprint
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Enterprise Hybrid Architecture Topology
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              Click any architectural domain below to inspect real production metrics, toolchains,
              and verified outcomes across 2,000+ servers and regulated environments.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ARCHITECTURE_NODES.map((node) => {
              const selected = node.id === activeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelectNode(node.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border ${
                    selected
                      ? 'bg-sky-600 text-white border-sky-500 shadow-sm'
                      : 'bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-sky-500/50'
                  }`}
                >
                  {node.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Blueprint Canvas + Inspector Panel */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Interactive SVG Topology */}
          <div className="lg:col-span-7 rounded-2xl bg-slate-950/95 border border-slate-800 p-4 sm:p-6 relative overflow-hidden shadow-xl flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-3">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                HYBRID-ESTATE-TOPOLOGY // LIVE-INSPECTOR
              </span>
              <span>2,000+ NODES · ZERO-TRUST</span>
            </div>

            <div className="relative w-full aspect-[16/9] min-h-[270px]">
              <svg
                viewBox="0 0 720 350"
                className="w-full h-full select-none"
                role="img"
                aria-label="Interactive Enterprise Hybrid Architecture Diagram"
              >
                <defs>
                  <pattern id="svgGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path
                      d="M 30 0 L 0 0 0 30"
                      fill="none"
                      stroke="rgba(56,189,248,0.08)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>

                <rect width="720" height="350" rx="12" fill="url(#svgGrid)" />

                {/* Edges */}
                {ARCHITECTURE_EDGES.map((edge) => {
                  const from = getNodeById(edge.from);
                  const to = getNodeById(edge.to);
                  if (!from || !to) return null;
                  const isConnected = edge.from === activeId || edge.to === activeId;
                  const midX = (from.x + to.x) / 2;
                  const midY = (from.y + to.y) / 2;

                  return (
                    <g key={`${edge.from}-${edge.to}`}>
                      <line
                        x1={from.x}
                        y1={from.y}
                        x2={to.x}
                        y2={to.y}
                        stroke={isConnected ? '#38bdf8' : '#334155'}
                        strokeWidth={isConnected ? 2.2 : 1.3}
                        strokeOpacity={isConnected ? 0.9 : 0.65}
                        className={isConnected ? 'animate-flow' : ''}
                      />
                      {isConnected && (
                        <g transform={`translate(${midX}, ${midY})`}>
                          <rect
                            x="-52"
                            y="-10"
                            width="104"
                            height="20"
                            rx="6"
                            fill="#0f172a"
                            stroke="#38bdf8"
                            strokeOpacity="0.45"
                            strokeWidth="1"
                          />
                          <text
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill="#bae6fd"
                            fontSize="9.5"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {edge.label}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Interactive Nodes */}
                {ARCHITECTURE_NODES.map((node) => {
                  const isActive = node.id === activeId;
                  const palette = NODE_COLORS[node.id] ?? NODE_COLORS['hybrid-cloud'];
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => handleSelectNode(node.id)}
                      className="cursor-pointer group"
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${node.title}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectNode(node.id);
                        }
                      }}
                    >
                      {isActive && (
                        <rect
                          x="-86"
                          y="-34"
                          width="172"
                          height="68"
                          rx="16"
                          fill={palette.stroke}
                          fillOpacity="0.14"
                        />
                      )}
                      <rect
                        x="-80"
                        y="-28"
                        width="160"
                        height="56"
                        rx="12"
                        fill={isActive ? '#0f172a' : '#0b1324'}
                        stroke={isActive ? palette.stroke : '#334155'}
                        strokeWidth={isActive ? 2.2 : 1.4}
                      />
                      <circle
                        cx="-64"
                        cy="-12"
                        r="4"
                        fill={isActive ? palette.stroke : '#64748b'}
                      />
                      <text
                        x="-54"
                        y="-9"
                        fill={isActive ? '#ffffff' : '#e2e8f0'}
                        fontSize="11.5"
                        fontWeight="700"
                        fontFamily="Space Grotesk, sans-serif"
                      >
                        {node.shortTitle}
                      </text>
                      <text
                        x="-68"
                        y="12"
                        fill={isActive ? '#94a3b8' : '#64748b'}
                        fontSize="9"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {node.metrics[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
              <span>Tip: Click any node to trace dependencies &amp; production proof points</span>
              <span className="text-sky-400">Active: {activeNode.id}</span>
            </div>
          </div>

          {/* Right: Live Detail Inspector */}
          <div className="lg:col-span-5 rounded-2xl bg-white/90 dark:bg-slate-900/75 backdrop-blur-md border border-slate-200 dark:border-slate-800 p-6 shadow-lg flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col h-full"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {activeNode.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                      {activeNode.subtitle}
                    </p>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeNode.metrics.map((m) => (
                    <span
                      key={m}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium border ${
                        NODE_COLORS[activeNode.id]?.badge ?? ''
                      }`}
                    >
                      {m}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeNode.summary}
                </p>

                {/* Proof Points */}
                <div className="mt-4 space-y-2.5 flex-1">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Verified Production Impact
                  </h4>
                  {activeNode.proofPoints.map((point) => (
                    <div key={point} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-snug">{point}</span>
                    </div>
                  ))}
                </div>

                {/* Stack Pills */}
                <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5">
                    {activeNode.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
