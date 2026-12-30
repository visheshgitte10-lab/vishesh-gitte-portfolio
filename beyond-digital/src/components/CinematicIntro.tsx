import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

interface CinematicIntroProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

export function CinematicIntro({ onComplete, reducedMotion }: CinematicIntroProps) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (leaving) document.documentElement.dataset.opening = 'revealing';
  }, [leaving]);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    let raf = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const sceneReady = document.documentElement.dataset.sceneReady === 'true';
      const current = Math.min(sceneReady ? 100 : 88, Math.round(elapsed / 2300 * 100));
      setProgress(current);
      if (current >= 100 || elapsed > 5000) {
        setProgress(100);
        setLeaving(true);
        return;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
    };
  }, [onComplete, reducedMotion]);

  const handleSkip = () => {
    setLeaving(true);
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!leaving && (
        <motion.div
          key="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
          className="cinematic-curtain fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#050507] overflow-hidden"
        >
          <div className="intro-orbit intro-orbit-one" aria-hidden="true" />
          <div className="intro-orbit intro-orbit-two" aria-hidden="true" />
          <div className="intro-caption" aria-hidden="true">VG / Beyond Digital</div>
          {/* Materializing subtle digital grid */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(139,92,246,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.14) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
              maskImage: 'radial-gradient(circle at center, black 10%, transparent 72%)',
              WebkitMaskImage: 'radial-gradient(circle at center, black 10%, transparent 72%)',
            }}
          />

          {/* Sweeping diagonal light beam */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#8B5CF6]/18 to-transparent animate-sweep blur-xl" />
          </div>

          {/* Ambient glowing halo behind emblem */}
          <motion.div
            animate={{ scale: [0.9, 1.08, 1], opacity: [0.3, 0.65, 0.45] }}
            transition={{ duration: 2.2, ease: 'easeInOut' }}
            className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-[#8B5CF6]/35 via-[#A855F7]/20 to-[#38BDF8]/30 blur-[85px] pointer-events-none"
          />

          {/* Animated geometric VG emblem */}
          <div className="relative z-10 flex flex-col items-center gap-7">
            <svg width="92" height="92" viewBox="0 0 92 92" fill="none" className="drop-shadow-[0_0_24px_rgba(139,92,246,0.55)]">
              <defs>
                <linearGradient id="introGrad" x1="12" y1="12" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="50%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#F5F5F7" />
                </linearGradient>
              </defs>
              <motion.circle
                cx="46"
                cy="46"
                r="40"
                pathLength="1"
                strokeDasharray="1"
                stroke="url(#introGrad)"
                strokeWidth="1.2"
                strokeOpacity="0.45"
                initial={{ strokeDashoffset: 1, rotate: -90 }}
                animate={{ strokeDashoffset: 0, rotate: 0 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '46px 46px' }}
              />
              <motion.path
                d="M27 31L40.5 61L54 31"
                pathLength="1"
                strokeDasharray="1"
                stroke="url(#introGrad)"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ strokeDashoffset: 1 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.15, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M64 41.5C62.8 35.5 57.5 31 51.5 31C43.5 31 38 37.5 38 46C38 54.5 43.5 61 51.5 61C58.5 61 63.5 56 64 48.5H52.5"
                pathLength="1"
                strokeDasharray="1"
                stroke="#F5F5F7"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ strokeDashoffset: 1 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.95, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>

            {/* Name reveal */}
            <div className="overflow-hidden text-center">
              <motion.h1
                initial={{ y: '110%', filter: 'blur(8px)', opacity: 0 }}
                animate={{ y: '0%', filter: 'blur(0px)', opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-3xl sm:text-5xl tracking-[0.14em] text-[#F5F5F7]"
              >
                {PROFILE.brand}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.62 }}
                className="mt-2 font-serif italic text-xl sm:text-2xl text-[#d8b4fe]/90 tracking-wide"
              >
                {PROFILE.tagline}
              </motion.p>
            </div>

            {/* Real asset progress indicator */}
            <div className="w-56 sm:w-64 flex flex-col gap-2">
              <div className="h-[1px] w-full bg-white/15 overflow-hidden relative">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#38BDF8]"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: 'linear', duration: 0.1 }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#9494A8]">
                <span>Opening Sequence</span>
                <span className="text-[#F5F5F7]">{progress.toString().padStart(2, '0')}%</span>
              </div>
            </div>
          </div>

          {/* Skip button */}
          <button
            onClick={handleSkip}
            className="absolute bottom-8 right-8 font-mono text-[11px] uppercase tracking-[0.22em] text-[#9494A8] hover:text-[#F5F5F7] border border-white/15 hover:border-[#8B5CF6]/70 px-4 py-2 rounded-full backdrop-blur-md transition-all duration-300"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
