import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SplitTextReveal } from '../components/SplitTextReveal';

interface SocialCardProps {
  title: string;
  handle: string;
  description: string;
  href: string;
  accent: string;
  icon: typeof Github;
}

function SocialCard({
  title,
  handle,
  description,
  href,
  accent,
  icon: Icon,
}: SocialCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative glow-border rounded-3xl overflow-hidden glass-panel p-8 flex flex-col justify-between min-h-[260px]"
    >
      <div
        className="pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full blur-[70px] opacity-20 group-hover:opacity-45 transition-opacity duration-500"
        style={{ backgroundColor: accent }}
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center border border-white/15 bg-[#050507]/80"
          style={{ color: accent }}
        >
          <Icon size={26} />
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${title} URL`}
          className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] px-3 py-1.5 rounded-full border border-white/12 bg-[#050507]/70 text-[#9494A8] hover:text-white hover:border-white/30 transition-colors"
        >
          {copied ? (
            <>
              <Check size={12} className="text-[#38BDF8]" />
              Copied
            </>
          ) : (
            <>
              <Copy size={12} />
              Copy Link
            </>
          )}
        </button>
      </div>

      <div className="relative z-10 mt-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: accent }}>
          {handle}
        </p>
        <h3 className="mt-2 font-display uppercase text-3xl sm:text-4xl tracking-[0.03em] text-[#F5F5F7]">
          {title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#9494A8] max-w-md">{description}</p>

        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          data-cursor="OPEN"
          className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5F5F7] group-hover:text-[#38BDF8] transition-colors"
        >
          <span>Connect on {title}</span>
          <ArrowUpRight
            size={15}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </motion.div>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-28 sm:py-36 px-5 sm:px-8 lg:px-12 overflow-hidden bg-[#050507]"
    >
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[720px] h-[340px] rounded-full bg-gradient-to-t from-[#8B5CF6]/20 via-[#A855F7]/10 to-transparent blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-5 mb-14">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9494A8]">
              05 — Contact
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#F5F5F7]/50 hidden sm:inline">
            Verified Profiles Only
          </span>
        </div>

        <div className="max-w-3xl mb-14">
          <h2 className="leading-[0.94]">
            <span className="block font-serif italic text-[clamp(2.4rem,4.8vw,4.2rem)] text-[#c4b5fd]">
              <SplitTextReveal text="Let's build something" />
            </span>
            <span className="block font-display uppercase text-[clamp(2.9rem,5.8vw,5.2rem)] text-[#F5F5F7] tracking-[0.015em]">
              <SplitTextReveal text="INTELLIGENT TOGETHER." delay={0.14} />
            </span>
          </h2>
          <p className="mt-5 text-base text-[#9494A8] max-w-xl leading-relaxed">
            Whether you want to talk about software engineering, AI exploration, collaborations, or
            learning opportunities, reach out directly through my verified profiles below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SocialCard
            title="GitHub"
            handle="@visheshgitte10-lab"
            description="Follow my code experiments, learning milestones, and upcoming software repositories."
            href={PROFILE.socials.github}
            accent="#38BDF8"
            icon={Github}
          />
          <SocialCard
            title="LinkedIn"
            handle="in/vishesh-gitte-51bb63381"
            description="Connect professionally for internships, AI discussions, project updates, and networking."
            href={PROFILE.socials.linkedin}
            accent="#A855F7"
            icon={Linkedin}
          />
        </div>
      </div>
    </section>
  );
}
