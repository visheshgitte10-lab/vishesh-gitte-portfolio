import { useEffect, useRef } from 'react';
import { useIsTouchDevice } from '../hooks/useIsTouchDevice';

export function AmbientGrid() {
  const glowRef = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouchDevice();

  useEffect(() => {
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.style.setProperty('--mx', `${e.clientX}px`);
        glowRef.current.style.setProperty('--my', `${e.clientY}px`);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [isTouch]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {/* Ultra-subtle organic grain */}
      <div className="absolute inset-0 film-grain opacity-[0.032]" />

      {/* Mouse-reactive glowing grid reveal */}
      {!isTouch && (
        <div
          ref={glowRef}
          className="absolute inset-0 opacity-35 transition-opacity duration-500"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(139,92,246,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.12) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage:
              'radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), black 0%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), black 0%, transparent 100%)',
          }}
        />
      )}
    </div>
  );
}
