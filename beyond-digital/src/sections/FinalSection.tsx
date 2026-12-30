import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';
import { FooterOrbCanvas } from '../three/FooterOrbCanvas';
import { MagneticButton } from '../components/MagneticButton';
import { SplitTextReveal } from '../components/SplitTextReveal';

interface FinalSectionProps {
  reducedMotion: boolean;
  onNavigate: (id: string) => void;
}

export function FinalSection({ reducedMotion, onNavigate }: FinalSectionProps) {
  return (
    <footer className="relative min-h-[82vh] flex flex-col justify-between overflow-hidden bg-[#050507] border-t border-white/[0.06] px-5 sm:px-8 lg:px-12 pt-24 pb-10">
      {/* Ambient WebGL plasma ring backdrop */}
      <FooterOrbCanvas reducedMotion={reducedMotion} />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] my-auto text-center flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#38BDF8] mb-6"
        >
          {PROFILE.brand} · {PROFILE.tagline}
        </motion.span>

        <h2 className="leading-[0.9] max-w-5xl">
          <span className="block font-display uppercase text-[clamp(3rem,8.5vw,7.4rem)] text-[#F5F5F7] tracking-[0.015em]">
            <SplitTextReveal text="THE FUTURE IS BUILT." />
          </span>
          <span className="block font-serif italic font-medium text-[clamp(2.8rem,7.2vw,6.4rem)] text-iridescent mt-1">
            <SplitTextReveal text="Not waited for." delay={0.2} />
          </span>
        </h2>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            variant="primary"
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            dataCursor="CONNECT"
          >
            <span>Start a Conversation</span>
          </MagneticButton>
          <MagneticButton
            variant="secondary"
            onClick={() => onNavigate('hero')}
            dataCursor="TOP"
          >
            <ArrowUp size={14} />
            <span>Back to Top</span>
          </MagneticButton>
        </div>
      </div>

      {/* Minimal Editorial Footer Bar */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] pt-16 mt-16 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#9494A8]">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5">
          <span className="text-[#F5F5F7] tracking-[0.16em] uppercase">{PROFILE.brand}</span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span>Copyright {PROFILE.year} · All rights reserved</span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
          >
            <Github size={14} />
            GitHub
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#A855F7] transition-colors"
          >
            <Linkedin size={14} />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
