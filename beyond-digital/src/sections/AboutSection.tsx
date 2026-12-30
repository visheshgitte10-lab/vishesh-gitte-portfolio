import { motion } from 'framer-motion';
import { Code2, Cpu, Compass, Rocket } from 'lucide-react';
import { ABOUT_PILLARS, PROFILE } from '../data/portfolio';
import { SplitTextReveal } from '../components/SplitTextReveal';

const ICONS = [Code2, Cpu, Compass, Rocket];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-28 sm:py-36 px-5 sm:px-8 lg:px-12 overflow-hidden bg-[#050507]"
    >
      {/* Liquid ambient morphing background aura */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-[480px] h-[480px] bg-gradient-to-br from-[#8B5CF6]/18 via-[#A855F7]/10 to-transparent blur-[110px] animate-morph" />
      <div className="pointer-events-none absolute -bottom-24 right-0 w-[440px] h-[440px] bg-gradient-to-tl from-[#38BDF8]/16 via-[#8B5CF6]/8 to-transparent blur-[110px] animate-morph" />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Section header divider */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-5 mb-14">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] shadow-[0_0_10px_#8B5CF6]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9494A8]">
              01 — About Me
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F5F7]/50 hidden sm:inline">
            Curiosity · Engineering · AI
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial manifesto */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <h2 className="leading-[0.94]">
              <span className="block font-serif italic text-[clamp(2.5rem,5vw,4.35rem)] text-[#d8b4fe]">
                <SplitTextReveal text="Crafting software" />
              </span>
              <span className="block font-display uppercase text-[clamp(2.8rem,5.4vw,4.8rem)] text-[#F5F5F7] tracking-[0.015em] mt-1">
                <SplitTextReveal text="WITH PURPOSE &" delay={0.14} />
              </span>
              <span className="block font-display uppercase text-[clamp(2.8rem,5.4vw,4.8rem)] text-iridescent tracking-[0.015em]">
                <SplitTextReveal text="INTELLIGENCE." delay={0.28} />
              </span>
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.18 }}
              className="mt-8 text-base sm:text-lg leading-relaxed text-[#F5F5F7]/80 max-w-xl"
            >
              I&apos;m <strong className="text-white font-medium">Vishesh Gitte</strong>, a{' '}
              <span className="text-[#38BDF8]">BCA student</span> driven by curiosity for software
              development, artificial intelligence, creative technology, and entrepreneurship.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.28 }}
              className="mt-5 text-[15px] leading-relaxed text-[#9494A8] max-w-xl"
            >
              Rather than treating code as just syntax, I view it as a medium to design intelligent,
              useful systems that bridge real-world problems and unforgettable digital experiences.
              Every project is a chance to learn deeper fundamentals and ship something meaningful.
            </motion.p>

            {/* Authentic profile chips */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.36 }}
              className="mt-9 flex flex-wrap gap-2.5"
            >
              {[
                'BCA Student',
                'Aspiring Software Engineer',
                'AI Enthusiast',
                'Entrepreneurial Learner',
              ].map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] uppercase tracking-[0.16em] px-3.5 py-2 rounded-full border border-white/10 bg-[#101015]/75 text-[#F5F5F7]/85"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* Quick editorial visual anchor card */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.42 }}
              className="mt-10 glass-panel rounded-2xl p-6 max-w-md border border-white/10 relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-[#8B5CF6]/20 blur-2xl" />
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#38BDF8] mb-2">
                Core Philosophy
              </p>
              <p className="font-serif italic text-2xl leading-snug text-[#F5F5F7]">
                &ldquo;Learn the fundamentals deeply, stay curious about AI, and build interfaces
                that feel unmistakably human.&rdquo;
              </p>
              <div className="mt-4 flex items-center justify-between font-mono text-[10px] text-[#9494A8]">
                <span>{PROFILE.location}</span>
                <span>{PROFILE.brand}</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Interactive Floating Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = ICONS[idx];
              return (
                <motion.article
                  key={pillar.code}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.72,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -6 }}
                  className={`group glass-panel rounded-2xl p-7 flex flex-col justify-between min-h-[245px] relative overflow-hidden transition-colors duration-300 hover:border-white/20 ${
                    idx % 2 === 1 ? 'sm:mt-8' : ''
                  }`}
                >
                  {/* Hover glow blob */}
                  <div
                    className="pointer-events-none absolute -top-14 -right-14 w-36 h-36 rounded-full opacity-0 group-hover:opacity-30 blur-3xl transition-opacity duration-500"
                    style={{ backgroundColor: pillar.accent }}
                  />

                  <div className="flex items-start justify-between">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/10 bg-[#050507]/70"
                      style={{ color: pillar.accent }}
                    >
                      <Icon size={20} />
                    </div>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-[#9494A8]">
                      {pillar.code}
                    </span>
                  </div>

                  <div className="mt-8">
                    <h3 className="font-sans text-xl font-semibold text-[#F5F5F7] group-hover:text-white transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9494A8]">
                      {pillar.description}
                    </p>
                  </div>

                  <div
                    className="mt-6 h-[1px] w-12 group-hover:w-full transition-all duration-500 opacity-65"
                    style={{
                      background: `linear-gradient(90deg, ${pillar.accent}, transparent)`,
                    }}
                  />
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
