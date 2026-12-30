import { ReactNode, useRef } from 'react';
import { useIsTouchDevice } from '../hooks/useIsTouchDevice';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: 'primary' | 'secondary';
  className?: string;
  dataCursor?: string;
}

export function MagneticButton({
  children,
  onClick,
  href,
  target,
  rel,
  variant = 'primary',
  className = '',
  dataCursor,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouchDevice();
  const reducedMotion = useReducedMotion();

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch || reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.12;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  const baseStyles =
    variant === 'primary'
      ? 'glow-border bg-gradient-to-r from-[#8B5CF6]/25 via-[#A855F7]/20 to-[#38BDF8]/25 hover:from-[#8B5CF6]/45 hover:to-[#38BDF8]/40 text-[#F5F5F7] shadow-[0_0_32px_rgba(139,92,246,0.28)] hover:shadow-[0_0_45px_rgba(56,189,248,0.42)]'
      : 'border border-white/15 hover:border-[#8B5CF6]/65 bg-[#101015]/55 hover:bg-[#101015]/85 text-[#F5F5F7]';

  const inner = (
    <span
      className={`cta-magnetic group relative inline-flex items-center justify-center gap-3 rounded-full px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] backdrop-blur-xl transition-all duration-300 overflow-hidden ${baseStyles} ${className}`}
    >
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
    </span>
  );

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      data-cursor={dataCursor}
      className="inline-block transition-transform duration-300 ease-out"
    >
      {href ? (
        <a href={href} target={target} rel={rel} onClick={onClick}>
          {inner}
        </a>
      ) : (
        <button type="button" onClick={onClick}>
          {inner}
        </button>
      )}
    </div>
  );
}
