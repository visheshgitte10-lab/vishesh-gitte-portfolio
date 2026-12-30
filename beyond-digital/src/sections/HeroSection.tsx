import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { HeroCanvas } from '../three/HeroCanvas';
import { MagneticButton } from '../components/MagneticButton';
import { useLocalTime } from '../hooks/useLocalTime';
import { setReducedMotion } from '../hooks/useReducedMotion';

interface HeroSectionProps {
  introDone: boolean;
  scrollProgress: number;
  isMobile: boolean;
  reducedMotion: boolean;
  onNavigate: (id: string) => void;
}

export function HeroSection({
  introDone,
  scrollProgress,
  isMobile,
  reducedMotion,
  onNavigate,
}: HeroSectionProps) {
  const localTime = useLocalTime();

  return (
    <section
      id="hero"
      onPointerMove={e => {
        if (reducedMotion || e.pointerType !== 'mouse') return;
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--hero-light-x', `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty('--hero-light-y', `${e.clientY - rect.top}px`);
      }}
      className={`hero-stage ${introDone ? 'hero-ready' : ''} relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#050507]`}
    >
      {/* Real 3D WebGL Iridescent Sphere + Fractured Obsidian Reflection + Particle Universe */}
      <HeroCanvas
        scrollProgress={scrollProgress}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
      />
      <div className="hero-light" aria-hidden="true" />
      {!reducedMotion && <div className="scene-hint" aria-hidden="true">Drag sculpture to rotate ↔</div>}

      {/* Subtle cinematic vignette to frame typography cleanly while letting the orb shine */}
      <div
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background:
            'radial-gradient(ellipse 72% 60% at 50% 45%, transparent 25%, rgba(5,5,7,0.42) 78%, rgba(5,5,7,0.88) 100%)',
        }}
      />

      <button type="button" className="field-indicator" style={{ pointerEvents: 'auto' }}
        aria-pressed={!reducedMotion}
        onClick={() => setReducedMotion(!reducedMotion)}>
        <span className="field-wave" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => <i key={i} style={{ animationDelay: `${i * -0.14}s` }} />)}
        </span>
        <span>Motion {reducedMotion ? 'off' : 'on'}</span>
      </button>

      {/* Top spacer for fixed editorial HUD */}
      <div className="h-24 md:h-28 shrink-0" />

      {/* Center Asymmetric Editorial Composition (inspired by the reference image) */}
      <div className="hero-editorial relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 my-auto py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
          {/* Left: Monumental Sculptural Headline + Dual CTAs */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <motion.div
              initial={false}
              animate={introDone ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#101015]/55 px-3.5 py-1.5 backdrop-blur-md"
            >
              <Sparkles size={12} className="text-[#38BDF8]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F5F7]/90">
                {PROFILE.identityLine}
              </span>
            </motion.div>

            {/* Expressive Italic Serif + Towering Condensed Display */}
            <h1 className="flex flex-col leading-[0.88] select-none">
              <span className="overflow-hidden block pb-1">
                <motion.span
                  initial={false}
                  animate={introDone ? { y: '0%', opacity: 1, filter: 'blur(0px)' } : {}}
                  transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="block font-serif italic font-medium text-[clamp(3.1rem,6.4vw,5.6rem)] text-[#F5F5F7] tracking-[-0.01em] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
                >
                  {PROFILE.heroHeadlineTop}
                </motion.span>
              </span>

              <span className="overflow-hidden block">
                <motion.span
                  initial={false}
                  animate={introDone ? { y: '0%', opacity: 1, filter: 'blur(0px)' } : {}}
                  transition={{ duration: 0.9, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="block font-display uppercase text-[clamp(3.4rem,6.8vw,6.15rem)] tracking-[0.015em] text-[#F5F5F7] drop-shadow-[0_8px_36px_rgba(0,0,0,0.75)]"
                >
                  {PROFILE.heroHeadlineMain1}
                </motion.span>
              </span>

              <span className="overflow-hidden block">
                <motion.span
                  initial={false}
                  animate={introDone ? { y: '0%', opacity: 1, filter: 'blur(0px)' } : {}}
                  transition={{ duration: 0.95, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="block font-display uppercase text-[clamp(3.1rem,6.15vw,5.55rem)] tracking-[0.015em] text-iridescent drop-shadow-[0_8px_40px_rgba(139,92,246,0.3)]"
                >
                  {PROFILE.heroHeadlineMain2}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={false}
              animate={introDone ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.56, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-md text-sm sm:text-[15px] leading-relaxed text-[#F5F5F7]/78 lg:hidden"
            >
              {PROFILE.heroSupport}
            </motion.p>

            {/* Dual Magnetic CTA System */}
            <motion.div
              initial={false}
              animate={introDone ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.66, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                variant="primary"
                onClick={() => onNavigate('about')}
                dataCursor="EXPLORE"
              >
                <span>Explore My World</span>
                <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                onClick={() => onNavigate('projects')}
                dataCursor="VIEW"
              >
                <span>Discover My Projects</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Center open breathing lane for the floating 3D iridescent sphere */}
          <div className="hidden lg:block lg:col-span-4 min-h-[380px] pointer-events-none" />

          {/* Right: Editorial Micro-Bio Paragraph (echoing reference composition) */}
          <motion.div
            initial={false}
            animate={introDone ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex lg:col-span-3 flex-col items-start gap-4 self-center pl-2"
          >
            <div className="h-[1px] w-10 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]" />
            <p className="font-mono text-[11px] leading-[1.75] text-[#F5F5F7]/75 tracking-[0.02em]">
              {PROFILE.bioShort}
            </p>
            <p className="font-mono text-[11px] leading-[1.75] text-[#9494A8]">
              {PROFILE.heroSupport}
            </p>
            <div className="mt-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#38BDF8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
              <span>Interactive 3D · Move Cursor</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Minimal Editorial HUD Bar (matches reference layout) */}
      <motion.div
        initial={false}
        animate={introDone ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.75, delay: 0.8 }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-6 pt-4 flex items-end justify-between gap-6"
      >
        <div className="flex items-end gap-8 sm:gap-12 font-mono text-[10px] tracking-[0.08em]">
          <div className="flex flex-col leading-relaxed">
            <span className="text-[#9494A8]">Local time</span>
            <span className="text-[#F5F5F7]/90 uppercase">{localTime || 'IST LIVE'}</span>
          </div>

          <div className="hidden sm:flex flex-col leading-relaxed">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="text-[#9494A8] hover:text-[#38BDF8] transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-[#9494A8] hover:text-[#A855F7] transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Center subtle animated scroll cue */}
        <button
          onClick={() => onNavigate('about')}
          aria-label="Scroll to About section"
          className="hidden md:flex flex-col items-center gap-2 text-[#9494A8] hover:text-[#F5F5F7] transition-colors group"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.28em]">Scroll</span>
          <span className="w-[1px] h-9 bg-gradient-to-b from-[#8B5CF6] via-[#38BDF8] to-transparent relative overflow-hidden">
            <motion.span
              animate={{ y: [-12, 36] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="block w-full h-3 bg-white"
            />
          </span>
        </button>

        <div className="flex flex-col items-end font-mono text-[10px] leading-relaxed tracking-[0.1em] text-right">
          <span className="text-[#9494A8]">© {PROFILE.year}</span>
          <span className="text-[#F5F5F7]/90 uppercase">{PROFILE.brand}</span>
        </div>
      </motion.div>
    </section>
  );
}
