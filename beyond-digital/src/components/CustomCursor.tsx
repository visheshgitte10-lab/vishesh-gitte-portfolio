import { useEffect, useRef, useState } from 'react';
import { useIsTouchDevice } from '../hooks/useIsTouchDevice';
import { useReducedMotion } from '../hooks/useReducedMotion';

export function CustomCursor() {
  const isTouch = useIsTouchDevice();
  const reducedMotion = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [mode, setMode] = useState<'default' | 'hover' | 'project' | 'cta'>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isTouch || reducedMotion) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest(
        '[data-cursor], a, button, [role="button"]'
      ) as HTMLElement | null;

      if (target) {
        const customText = target.getAttribute('data-cursor');
        if (customText) {
          setLabel(customText);
          setMode('project');
        } else if (target.tagName === 'BUTTON' || target.classList.contains('cta-magnetic')) {
          setLabel('');
          setMode('cta');
        } else {
          setLabel('');
          setMode('hover');
        }
      } else {
        setLabel('');
        setMode('default');
      }
    };

    const onLeave = () => setVisible(false);

    const animate = () => {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }

      raf = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [isTouch, reducedMotion]);

  if (isTouch || reducedMotion) return null;

  const ringSize =
    mode === 'project' ? 84 : mode === 'cta' ? 54 : mode === 'hover' ? 46 : 32;

  return (
    <div
      className="fixed inset-0 z-[100] pointer-events-none transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Central luminous dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 rounded-full transition-[width,height,background-color,opacity] duration-200"
        style={{
          width: mode === 'project' ? 6 : 7,
          height: mode === 'project' ? 6 : 7,
          backgroundColor: mode === 'cta' ? '#38BDF8' : '#F5F5F7',
          boxShadow:
            mode === 'cta'
              ? '0 0 16px rgba(56,189,248,0.9)'
              : '0 0 12px rgba(168,85,247,0.9)',
          opacity: label ? 0 : 1,
        }}
      />

      {/* Trailing magnetic ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full flex items-center justify-center transition-[width,height,border-color,background-color] duration-300 ease-out"
        style={{
          width: ringSize,
          height: ringSize,
          border:
            mode === 'project'
              ? '1px solid rgba(56, 189, 248, 0.85)'
              : mode === 'cta'
                ? '1px solid rgba(168, 85, 247, 0.85)'
                : '1px solid rgba(245, 245, 247, 0.38)',
          backgroundColor:
            mode === 'project'
              ? 'rgba(139, 92, 246, 0.22)'
              : mode === 'cta'
                ? 'rgba(56, 189, 248, 0.08)'
                : 'transparent',
          backdropFilter: mode === 'project' ? 'blur(8px)' : 'none',
        }}
      >
        {label && (
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#F5F5F7] font-medium">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
