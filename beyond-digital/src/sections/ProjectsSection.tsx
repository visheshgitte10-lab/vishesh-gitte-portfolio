import { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Layers, Radar, ShieldAlert, Sparkles, ArrowLeft, ArrowRight } from 'lucide-react';
import { DISASTERLENS_PROJECT } from '../data/portfolio';
import { SplitTextReveal } from '../components/SplitTextReveal';
import { useIsTouchDevice } from '../hooks/useIsTouchDevice';

type TabKey = keyof typeof DISASTERLENS_PROJECT.tabs;

const TAB_META: { key: TabKey; label: string; icon: typeof Layers }[] = [
  { key: 'overview', label: 'Overview', icon: ShieldAlert },
  { key: 'architecture', label: 'Architecture', icon: Layers },
  { key: 'roadmap', label: 'Roadmap', icon: Radar },
];

export function ProjectsSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const cardRef = useRef<HTMLDivElement>(null);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 110, damping: 24 });
  const rotateY = useSpring(tiltY, { stiffness: 110, damping: 24 });
  const isTouch = useIsTouchDevice();

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-py * 6);
    tiltY.set(px * 8);
  };

  const onMouseLeave = () => { tiltX.set(0); tiltY.set(0); };

  const slide = DISASTERLENS_PROJECT.slides[activeSlide];
  const tabContent = DISASTERLENS_PROJECT.tabs[activeTab];

  const nextSlide = () =>
    setActiveSlide((s) => (s + 1) % DISASTERLENS_PROJECT.slides.length);
  const prevSlide = () =>
    setActiveSlide(
      (s) => (s - 1 + DISASTERLENS_PROJECT.slides.length) % DISASTERLENS_PROJECT.slides.length
    );

  return (
    <section
      id="projects"
      className="relative py-28 sm:py-36 px-5 sm:px-8 lg:px-12 overflow-hidden bg-[#050507]"
    >
      {/* Ambient liquid backdrop */}
      <div className="pointer-events-none absolute top-24 right-0 w-[560px] h-[560px] bg-gradient-to-bl from-[#38BDF8]/16 via-[#8B5CF6]/12 to-transparent blur-[130px] animate-morph" />
      <div className="pointer-events-none absolute bottom-10 left-0 w-[480px] h-[480px] bg-gradient-to-tr from-[#A855F7]/14 to-transparent blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Section header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-5 mb-14">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#A855F7] shadow-[0_0_10px_#A855F7]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9494A8]">
              03 — Featured Project
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#38BDF8]">
            Status · {DISASTERLENS_PROJECT.status}
          </span>
        </div>

        {/* Display Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#8B5CF6] mb-3">
              {DISASTERLENS_PROJECT.code}
            </p>
            <h2 className="leading-[0.92]">
              <span className="block font-display uppercase text-[clamp(3.2rem,7vw,6.4rem)] text-iridescent tracking-[0.01em]">
                <SplitTextReveal text={DISASTERLENS_PROJECT.name} />
              </span>
            </h2>
            <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#F5F5F7]/85 max-w-2xl">
              {DISASTERLENS_PROJECT.subtitle}
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start lg:self-end rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse shadow-[0_0_10px_#38BDF8]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F5F7]">
              Under Active Development
            </span>
          </div>
        </div>

        {/* Main 3D Showcase Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: 3D Tilt Interactive Visual Gallery */}
          <div className="lg:col-span-7 perspective-[1400px]" style={{ perspective: '1400px' }}>
            <motion.div
              ref={cardRef}
              onMouseMove={onMouseMove}
              onMouseLeave={onMouseLeave}
              data-cursor="VIEW"
              className="glow-border relative h-full min-h-[340px] sm:min-h-[460px] rounded-3xl overflow-hidden bg-[#101015] border border-white/10 shadow-[0_35px_90px_-25px_rgba(139,92,246,0.35)]"
              style={{ transformStyle: 'preserve-3d', rotateX, rotateY }}
            >
              <AnimatePresence mode="sync">
                <motion.img
                  key={slide.id}
                  src={slide.image}
                  alt={`${DISASTERLENS_PROJECT.name} — ${slide.caption}`}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Soft vignette & gradient overlay for readable caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050507]/92 via-[#050507]/20 to-transparent pointer-events-none" />

              {/* Top Concept Badge */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-3 z-10">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full bg-[#050507]/70 border border-white/15 backdrop-blur-md text-[#F5F5F7]">
                  <Sparkles size={11} className="text-[#A855F7]" />
                  Conceptual Visualization
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={prevSlide}
                    aria-label="Previous visual"
                    className="w-9 h-9 rounded-full bg-[#050507]/70 border border-white/15 hover:border-[#38BDF8] flex items-center justify-center text-[#F5F5F7] backdrop-blur-md transition-colors"
                  >
                    <ArrowLeft size={14} />
                  </button>
                  <button
                    onClick={nextSlide}
                    aria-label="Next visual"
                    className="w-9 h-9 rounded-full bg-[#050507]/70 border border-white/15 hover:border-[#38BDF8] flex items-center justify-center text-[#F5F5F7] backdrop-blur-md transition-colors"
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* Bottom Slide Switcher & Honest Caption */}
              <div className="absolute bottom-5 left-5 right-5 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#38BDF8]">
                    0{activeSlide + 1} / 0{DISASTERLENS_PROJECT.slides.length} · {slide.label}
                  </p>
                  <p className="mt-1 text-sm text-[#F5F5F7]/85">{slide.caption}</p>
                </div>

                <div className="flex items-center gap-2">
                  {DISASTERLENS_PROJECT.slides.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View ${s.label}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeSlide
                          ? 'w-10 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]'
                          : 'w-4 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Interactive Tabbed Project Dossier */}
          <div data-motion-card className="lg:col-span-5 glass-panel rounded-3xl p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-[15px] leading-relaxed text-[#F5F5F7]/82">
                {DISASTERLENS_PROJECT.description}
              </p>

              {/* Tech Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {DISASTERLENS_PROJECT.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 rounded-full border border-white/10 bg-[#050507]/60 text-[#d8b4fe]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Interactive Tabs */}
              <div className="mt-8 flex items-center gap-2 border-b border-white/10 pb-3">
                {TAB_META.map(({ key, label, icon: Icon }) => {
                  const active = activeTab === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveTab(key)}
                      className={`relative inline-flex items-center gap-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] rounded-lg transition-colors ${
                        active ? 'text-white' : 'text-[#9494A8] hover:text-[#F5F5F7]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="project-tab-bg"
                          className="absolute inset-0 rounded-lg bg-[#8B5CF6]/20 border border-[#8B5CF6]/45"
                        />
                      )}
                      <Icon size={12} className="relative z-10 text-[#38BDF8]" />
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <div className="mt-6 min-h-[185px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="font-sans text-lg font-semibold text-[#F5F5F7]">
                      {tabContent.heading}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9494A8]">
                      {tabContent.body}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {tabContent.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-[#F5F5F7]/85">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Honest Development Transparency Footer */}
            <div className="mt-8 pt-5 border-t border-white/10">
              <p className="font-mono text-[10px] leading-relaxed text-[#9494A8]">
                <span className="text-[#38BDF8] uppercase tracking-[0.14em] mr-1.5">
                  Transparency Note:
                </span>
                {DISASTERLENS_PROJECT.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
