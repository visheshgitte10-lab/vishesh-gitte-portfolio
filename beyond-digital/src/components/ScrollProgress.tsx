import { NAV_ITEMS } from '../data/portfolio';

interface ScrollProgressProps {
  progress: number;
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function ScrollProgress({ progress, activeSection, onNavigate }: ScrollProgressProps) {
  return (
    <>
      {/* Top luminous scroll progress beam */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-white/[0.04]">
        <div
          className="h-full origin-left bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#38BDF8] shadow-[0_0_12px_rgba(139,92,246,0.8)]"
          style={{ transform: 'scaleX(var(--page-progress, 0))' }}
        />
      </div>

      {/* Side chapter progress dots on large desktop */}
      <aside
        aria-label="Section navigation"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-3.5"
      >
        {NAV_ITEMS.map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="group relative flex items-center justify-center p-1"
              aria-label={`Jump to ${item.label}`}
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? 'w-2 h-6 bg-gradient-to-b from-[#38BDF8] to-[#8B5CF6] shadow-[0_0_12px_rgba(56,189,248,0.8)]'
                    : 'w-1.5 h-1.5 bg-white/25 group-hover:bg-white/75'
                }`}
              />
              <span className="pointer-events-none absolute right-6 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F5F7] bg-[#101015]/90 border border-white/10 px-2 py-0.5 rounded">
                {item.label}
              </span>
            </button>
          );
        })}
      </aside>
    </>
  );
}
