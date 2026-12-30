import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { JOURNEY_MILESTONES } from '../data/portfolio';
import { SplitTextReveal } from '../components/SplitTextReveal';

export function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="journey"
      ref={containerRef}
      className="relative py-28 sm:py-36 px-5 sm:px-8 lg:px-12 overflow-hidden bg-gradient-to-b from-[#050507] via-[#0d0c16] to-[#050507]"
    >
      <div className="pointer-events-none absolute top-1/3 -left-24 w-[420px] h-[420px] rounded-full bg-[#8B5CF6]/14 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/4 -right-24 w-[420px] h-[420px] rounded-full bg-[#38BDF8]/12 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Section header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-5 mb-14">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#8B5CF6] shadow-[0_0_10px_#8B5CF6]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9494A8]">
              04 — My Journey
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F5F7]/50 hidden sm:inline">
            Scroll-Driven Progression
          </span>
        </div>

        <div className="mb-16 max-w-2xl">
          <h2 className="leading-[0.94]">
            <span className="block font-serif italic text-[clamp(2.3rem,4.5vw,4rem)] text-[#d8b4fe]">
              <SplitTextReveal text="From curiosity to" />
            </span>
            <span className="block font-display uppercase text-[clamp(2.8rem,5.4vw,4.9rem)] text-[#F5F5F7] tracking-[0.015em]">
              <SplitTextReveal text="CONTINUOUS EVOLUTION." delay={0.14} />
            </span>
          </h2>
        </div>

        {/* Cinematic vertical scroll-drawn timeline */}
        <div className="relative">
          {/* Base rail */}
          <div className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-white/10" />
          {/* Animated luminous progress rail */}
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: 'top' }}
            className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#8B5CF6] via-[#A855F7] to-[#38BDF8] shadow-[0_0_14px_rgba(139,92,246,0.75)]"
          />

          <div className="space-y-10 md:space-y-14">
            {JOURNEY_MILESTONES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.index}
                  initial={{ opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.28 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative grid grid-cols-1 md:grid-cols-2 items-center gap-6"
                >
                  {/* Node dot on center spine */}
                  <div
                    className="absolute left-5 md:left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#050507] border-2 z-10"
                    style={{
                      borderColor: item.accent,
                      boxShadow: `0 0 16px ${item.accent}`,
                    }}
                  />

                  <div
                    className={`pl-14 md:pl-0 ${
                      isLeft ? 'md:pr-12 md:text-right' : 'md:col-start-2 md:pl-12'
                    }`}
                  >
                    <article data-motion-card className="glass-panel rounded-2xl p-6 sm:p-7 hover:border-white/20 transition-colors duration-300 group">
                      <div
                        className={`flex items-center gap-3 mb-3 ${
                          isLeft ? 'md:justify-end' : ''
                        }`}
                      >
                        <span
                          className="font-mono text-[10px] uppercase tracking-[0.22em]"
                          style={{ color: item.accent }}
                        >
                          {item.index} · {item.phase}
                        </span>
                      </div>

                      <h3 className="font-sans text-xl sm:text-2xl font-semibold text-[#F5F5F7] group-hover:text-white transition-colors">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#9494A8]">
                        {item.summary}
                      </p>

                      <div
                        className={`mt-5 flex flex-wrap gap-2 ${
                          isLeft ? 'md:justify-end' : ''
                        }`}
                      >
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[9.5px] uppercase tracking-[0.15em] px-2.5 py-1 rounded-full border border-white/10 bg-[#050507]/65 text-[#F5F5F7]/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
