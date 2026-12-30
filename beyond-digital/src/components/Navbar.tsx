import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#050507]/72 backdrop-blur-xl border-b border-white/[0.06] py-3.5'
            : 'bg-transparent py-5 md:py-6'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-2 lg:grid-cols-4 items-start gap-4">
          {/* Column 1: Stacked Brand Identity (inspired by reference) */}
          <button
            onClick={() => handleLink('hero')}
            className="text-left group flex flex-col leading-[1.05] w-fit"
            aria-label="Go to top"
          >
            <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#F5F5F7] group-hover:text-[#38BDF8] transition-colors">
              VISHESH
            </span>
            <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#9494A8] group-hover:text-[#A855F7] transition-colors">
              GITTE
            </span>
          </button>

          {/* Column 2: Status & Verified Profiles (desktop editorial HUD) */}
          <div className="hidden lg:flex flex-col font-mono text-[10px] leading-[1.55] tracking-[0.06em]">
            <span className="text-[#9494A8]">Beyond Digital:</span>
            <span className="text-[#F5F5F7]/90">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#38BDF8] mr-1.5 align-middle shadow-[0_0_8px_#38BDF8]" />
              {PROFILE.availability}
            </span>
          </div>

          {/* Column 3: Core Focus Summary (desktop editorial HUD) */}
          <div className="hidden lg:flex flex-col font-mono text-[10px] leading-[1.5] tracking-[0.05em] text-[#9494A8]">
            <span className="text-[#F5F5F7]/90">AI · Creative Web · Software</span>
            <span>Python, Java, JS, C/C++, MySQL</span>
            <span>Docker, Git, Three.js, GSAP</span>
          </div>

          {/* Column 4: Right-aligned editorial nav with active glow dot */}
          <div className="flex items-start justify-end">
            <nav className="hidden md:flex items-center gap-5 lg:gap-4 lg:flex-col lg:items-end font-mono text-[10px] tracking-[0.14em] uppercase">
              <div className="flex items-center gap-5">
                {NAV_ITEMS.slice(0, 4).map((item) => {
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleLink(item.id)}
                      className={`relative py-0.5 transition-colors flex items-center gap-1.5 ${
                        active ? 'text-[#F5F5F7]' : 'text-[#9494A8] hover:text-[#F5F5F7]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-active-dot"
                          className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] shadow-[0_0_10px_#A855F7]"
                        />
                      )}
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center gap-5">
                {NAV_ITEMS.slice(4).map((item) => {
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleLink(item.id)}
                      className={`relative py-0.5 transition-colors flex items-center gap-1.5 ${
                        active ? 'text-[#F5F5F7]' : 'text-[#9494A8] hover:text-[#F5F5F7]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-active-dot"
                          className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] shadow-[0_0_10px_#A855F7]"
                        />
                      )}
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden w-10 h-10 rounded-full glass-panel flex items-center justify-center text-[#F5F5F7]"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#050507]/95 backdrop-blur-2xl flex flex-col justify-between p-8 pt-28 md:hidden"
          >
            <nav className="flex flex-col gap-5">
              {NAV_ITEMS.map((item, idx) => {
                const active = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx }}
                    onClick={() => handleLink(item.id)}
                    className="flex items-baseline gap-4 text-left border-b border-white/[0.08] pb-4"
                  >
                    <span className="font-mono text-xs text-[#8B5CF6]">0{idx + 1}</span>
                    <span
                      className={`font-display text-4xl tracking-wider uppercase ${
                        active ? 'text-iridescent' : 'text-[#F5F5F7]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </motion.button>
                );
              })}
            </nav>

            <div className="flex flex-col gap-3 font-mono text-xs text-[#9494A8]">
              <p>{PROFILE.identityLine}</p>
              <div className="flex gap-5 text-[#F5F5F7]">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#38BDF8]"
                >
                  GitHub ↗
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#A855F7]"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
