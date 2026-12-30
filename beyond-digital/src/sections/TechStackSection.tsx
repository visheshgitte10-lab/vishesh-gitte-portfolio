import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TECH_STACK, TechSkill } from '../data/portfolio';
import { SplitTextReveal } from '../components/SplitTextReveal';

type CategoryFilter = 'All' | TechSkill['category'];
const CATEGORIES: CategoryFilter[] = ['All', 'Languages', 'Web & Data', 'Tools', 'AI / ML'];

export function TechStackSection() {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (filter === 'All') return TECH_STACK;
    return TECH_STACK.filter((s) => s.category === filter);
  }, [filter]);

  return (
    <section
      id="stack"
      className="relative py-28 sm:py-36 px-5 sm:px-8 lg:px-12 overflow-hidden bg-gradient-to-b from-[#050507] via-[#0a0a12] to-[#050507]"
    >
      {/* Subtle center radial nebula */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] rounded-full bg-gradient-to-r from-[#8B5CF6]/12 via-[#A855F7]/8 to-[#38BDF8]/12 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Section header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-5 mb-14">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9494A8]">
              02 — My Tech Stack
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F5F7]/50 hidden sm:inline">
            Foundations & Modern Tooling
          </span>
        </div>

        {/* Heading + interactive filter tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <h2 className="leading-[0.94]">
              <span className="block font-serif italic text-[clamp(2.3rem,4.4vw,3.9rem)] text-[#c4b5fd]">
                <SplitTextReveal text="Constellation of" />
              </span>
              <span className="block font-display uppercase text-[clamp(2.8rem,5.4vw,4.9rem)] text-[#F5F5F7] tracking-[0.015em]">
                <SplitTextReveal text="TECHNOLOGIES." delay={0.14} />
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-[#9494A8] max-w-xl">
              Languages, web technologies, databases, developer tools, and AI/ML fundamentals I am
              actively studying and building with — kept grounded and honest.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors border ${
                    active
                      ? 'text-white border-[#8B5CF6]/70 bg-[#8B5CF6]/20'
                      : 'text-[#9494A8] border-white/10 hover:border-white/25 hover:text-[#F5F5F7]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="stack-filter-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#8B5CF6]/25 to-[#38BDF8]/25"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Animated Orbital SVG Constellation */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
              <svg viewBox="0 0 420 420" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="orbitStroke" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#A855F7" stopOpacity="0.4" />
                  </linearGradient>
                  <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.55" />
                    <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#050507" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Core atmospheric glow */}
                <circle cx="210" cy="210" r="110" fill="url(#coreGlow)" />

                {/* Concentric orbital rings */}
                {[78, 132, 184].map((r, i) => (
                  <motion.circle
                    key={r}
                    cx="210"
                    cy="210"
                    r={r}
                    fill="none"
                    stroke="url(#orbitStroke)"
                    strokeWidth="1"
                    strokeDasharray={i === 1 ? '4 6' : i === 2 ? '2 8' : undefined}
                    animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                    transition={{
                      duration: 38 + i * 14,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    style={{ transformOrigin: '210px 210px' }}
                  />
                ))}
                {/* Light travels around each orbit to show the diagram in motion. */}
                {[78, 132, 184].map((r, i) => (
                  <circle
                    key={`signal-${r}`}
                    cx="210" cy="210" r={r}
                    fill="none" stroke={i === 1 ? '#38BDF8' : '#C4B5FD'}
                    strokeWidth="2.5" strokeLinecap="round"
                    pathLength="100" strokeDasharray="2 98"
                    className="orbit-signal"
                    style={{ animationDuration: `${12 + i * 5}s`, animationDirection: i === 1 ? 'reverse' : 'normal' }}
                  />
                ))}

                {/* Connecting neural lines from center to hovered/active nodes */}
                {TECH_STACK.map((skill) => {
                  const r = skill.orbitRing === 1 ? 78 : skill.orbitRing === 2 ? 132 : 184;
                  const rad = (skill.orbitAngle * Math.PI) / 180;
                  const x = 210 + Math.cos(rad) * r;
                  const y = 210 + Math.sin(rad) * r;
                  const matches = filter === 'All' || skill.category === filter;
                  const isHovered = hoveredSkill === skill.name;

                  return (
                    <g key={skill.name}>
                      <line
                        x1="210"
                        y1="210"
                        x2={x}
                        y2={y}
                        stroke={isHovered ? skill.accent : '#8B5CF6'}
                        strokeOpacity={isHovered ? 0.85 : matches ? 0.16 : 0.04}
                        strokeWidth={isHovered ? 1.6 : 0.8}
                      />
                      <motion.g
                        onMouseEnter={() => setHoveredSkill(skill.name)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        animate={{
                          scale: isHovered ? 1.25 : 1,
                          opacity: matches ? 1 : 0.2,
                        }}
                        transition={{ duration: 0.25 }}
                        style={{ transformOrigin: `${x}px ${y}px`, cursor: 'pointer' }}
                      >
                        <circle
                          cx={x}
                          cy={y}
                          r={isHovered ? 20 : 16}
                          fill="#101015"
                          stroke={isHovered ? skill.accent : 'rgba(255,255,255,0.18)'}
                          strokeWidth={isHovered ? 1.8 : 1}
                        />
                        <text
                          x={x}
                          y={y + 3.5}
                          textAnchor="middle"
                          fill={isHovered ? '#FFFFFF' : '#F5F5F7'}
                          fontSize="8.5"
                          fontFamily="JetBrains Mono, monospace"
                          letterSpacing="0.06em"
                        >
                          {skill.shortTag}
                        </text>
                      </motion.g>
                    </g>
                  );
                })}

                {/* Central core label */}
                <circle
                  cx="210"
                  cy="210"
                  r="34"
                  fill="#0a0a12"
                  stroke="url(#orbitStroke)"
                  strokeWidth="1.5"
                />
                <text
                  x="210"
                  y="207"
                  textAnchor="middle"
                  fill="#F5F5F7"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="0.18em"
                >
                  STACK
                </text>
                <text
                  x="210"
                  y="222"
                  textAnchor="middle"
                  fill="#38BDF8"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {filtered.length} NODES
                </text>
              </svg>
            </div>
          </div>

          {/* Right: Interactive Glass Skill Cards */}
          <div className="lg:col-span-7">
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              <AnimatePresence mode="popLayout">
                {filtered.map((skill) => {
                  const isActive = hoveredSkill === skill.name;
                  return (
                    <motion.div
                      key={skill.name}
                      layout
                      initial={{ opacity: 0, scale: 0.92, y: 16 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      whileHover={{ y: -5 }}
                      className={`group glass-panel rounded-xl p-5 relative overflow-hidden transition-all duration-300 ${
                        isActive ? 'border-[#8B5CF6]/60 bg-[#141422]/85' : 'hover:border-white/20'
                      }`}
                    >
                      <div
                        className="pointer-events-none absolute -top-10 -right-10 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-35 transition-opacity duration-500"
                        style={{ backgroundColor: skill.accent }}
                      />

                      <div className="flex items-center justify-between mb-3.5">
                        <span
                          className="font-mono text-[10px] font-medium px-2.5 py-1 rounded-md border border-white/10 bg-[#050507]/80"
                          style={{ color: skill.accent }}
                        >
                          {skill.shortTag}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#9494A8]">
                          {skill.category}
                        </span>
                      </div>

                      <h3 className="font-sans text-[17px] font-semibold text-[#F5F5F7]">
                        {skill.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#9494A8]">
                        {skill.focus}
                      </p>

                      <div
                        className="mt-4 h-[1px] w-8 group-hover:w-full transition-all duration-500"
                        style={{
                          background: `linear-gradient(90deg, ${skill.accent}, transparent)`,
                        }}
                      />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
