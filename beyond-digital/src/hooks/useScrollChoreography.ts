import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollChoreography(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const media = gsap.matchMedia();
    media.add('all', () => {
      const ctx = gsap.context(() => {
        const hero = document.querySelector<HTMLElement>('#hero');
        if (hero && window.matchMedia('(min-width: 768px)').matches) {
          const scene = hero.querySelector('.hero-scene');
          const copy = hero.querySelector('.hero-editorial');
          const timeline = gsap.timeline({
            scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.8 },
          });
          if (scene) timeline.to(scene, { yPercent: 12, scale: 1.06, ease: 'none' }, 0);
          if (copy) timeline.to(copy, { y: -32, opacity: 0.72, ease: 'none' }, 0);
        }
        gsap.utils.toArray<HTMLElement>('main section:not(#hero)').forEach(section => {
          ScrollTrigger.create({
            trigger: section, start: 'top 85%', end: 'bottom 20%',
            onUpdate: self => section.style.setProperty('--section-progress', String(self.progress)),
          });
          const heading = section.querySelector('h2');
          if (heading) {
            const lines = Array.from(heading.children);
            gsap.fromTo(lines.length ? lines : heading,
              { y: 28, clipPath: 'inset(0 0 18% 0)' },
              { y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.95, stagger: 0.12,
                ease: 'power3.out', clearProps: 'transform,clipPath',
                scrollTrigger: { trigger: heading, start: 'top 92%', once: true } });
          }
          const cards = section.querySelectorAll<HTMLElement>('[data-motion-card]');
          cards.forEach(card => {
            gsap.fromTo(card,
              { y: 22, opacity: 0.72 },
              { y: 0, opacity: 1, duration: 0.8,
                ease: 'power2.out', clearProps: 'transform,opacity',
                scrollTrigger: { trigger: card, start: 'top 90%', once: true } });
          });
        });
        gsap.utils.toArray<HTMLElement>('section .animate-morph').forEach((blob, i) => {
          gsap.to(blob, {
            y: i % 2 ? 55 : -55, ease: 'none',
            scrollTrigger: { trigger: blob.parentElement, start: 'top bottom',
              end: 'bottom top', scrub: 1.4 },
          });
        });
      });
      const moveLight = (event: PointerEvent) => {
        const card = (event.target as Element | null)?.closest<HTMLElement>('[data-motion-card]');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--light-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--light-y', `${event.clientY - rect.top}px`);
      };
      window.addEventListener('pointermove', moveLight, { passive: true });
      return () => {
        window.removeEventListener('pointermove', moveLight);
        ctx.revert();
      };
    });
    return () => media.revert();
  }, [enabled]);
}
