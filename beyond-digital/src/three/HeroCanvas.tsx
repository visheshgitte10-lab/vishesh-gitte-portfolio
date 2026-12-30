import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { IridescentSphere } from './IridescentSphere';
import { ObsidianFloor } from './ObsidianFloor';
import { ParticleUniverse } from './ParticleUniverse';
import { ErrorBoundary } from '../components/ErrorBoundary';

function markSceneReady() {
  document.documentElement.dataset.sceneReady = 'true';
}

function SceneReady() {
  const frames = useRef(0);
  useFrame(() => {
    if (frames.current < 2 && ++frames.current === 2) markSceneReady();
  });
  return null;
}

function CameraRig({ isMobile, reducedMotion }: { isMobile: boolean; reducedMotion: boolean }) {
  const { camera, pointer } = useThree();

  useFrame(() => {
    if (reducedMotion || isMobile) {
      camera.position.lerp(new THREE.Vector3(0, 0.12, isMobile ? 7.9 : 6.6), 0.06);
      camera.lookAt(0, -0.05, 0);
      return;
    }
    const targetX = pointer.x * 0.55;
    const targetY = 0.12 + pointer.y * 0.3;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.05);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 6.6, 0.05);
    camera.lookAt(0, -0.05, 0);
  });

  return null;
}

function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function HeroFallback() {
  useEffect(markSceneReady, []);
  return (
    <div className="hero-scene absolute inset-0 flex items-center justify-center overflow-hidden bg-[#050507] pointer-events-none" aria-hidden="true">
      <div className="relative flex items-center justify-center">
        <div className="w-[260px] h-[260px] md:w-[380px] md:h-[380px] rounded-full fallback-orb" />
        <div className="absolute -bottom-32 w-[320px] md:w-[540px] h-32 rounded-full bg-gradient-to-b from-[#8B5CF6]/25 via-[#38BDF8]/15 to-transparent blur-2xl" />
      </div>
    </div>
  );
}

interface HeroCanvasProps {
  scrollProgress: number;
  isMobile: boolean;
  reducedMotion: boolean;
}

export function HeroCanvas({ scrollProgress, isMobile, reducedMotion }: HeroCanvasProps) {
  const [webglOk, setWebglOk] = useState(true);
  const [inView, setInView] = useState(true);
  const sceneRef = useRef<HTMLDivElement>(null);
  const orbit = useRef(0);
  const drag = useRef<{ id: number; x: number } | null>(null);

  useEffect(() => {
    setWebglOk(detectWebGLSupport());
  }, []);

  useEffect(() => {
    if (!sceneRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '100px' });
    observer.observe(sceneRef.current);
    return () => observer.disconnect();
  }, [webglOk]);

  if (!webglOk) {
    return <HeroFallback />;
  }

  return (
    <ErrorBoundary fallback={<HeroFallback />}>
      <div ref={sceneRef} className="hero-scene absolute inset-0 w-full h-full"
        role="group" aria-label="Interactive liquid sculpture. Drag or use left and right arrow keys to rotate."
        tabIndex={0}
        onPointerDown={e => {
          if (e.button !== 0 || reducedMotion) return;
          drag.current = { id: e.pointerId, x: e.clientX };
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.classList.add('is-dragging');
        }}
        onPointerMove={e => {
          if (drag.current?.id !== e.pointerId) return;
          orbit.current += (e.clientX - drag.current.x) * 0.012;
          drag.current.x = e.clientX;
        }}
        onLostPointerCapture={() => {
          drag.current = null;
          sceneRef.current?.classList.remove('is-dragging');
        }}
        onKeyDown={e => {
          if (reducedMotion) return;
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            orbit.current += e.key === 'ArrowLeft' ? -0.35 : 0.35;
          }
        }}>
        <Canvas
          frameloop={reducedMotion ? 'demand' : inView ? 'always' : 'never'}
          camera={{ position: [0, 0.12, isMobile ? 7.9 : 6.6], fov: 42, near: 0.1, far: 60 }}
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setWebglOk(false);
            });
          }}
        >
          <color attach="background" args={['#050507']} />
          <fog attach="fog" args={['#050507', 8.5, 22]} />
          <SceneReady />
          <CameraRig isMobile={isMobile} reducedMotion={reducedMotion} />
          <ParticleUniverse isMobile={isMobile} reducedMotion={reducedMotion} />
          <IridescentSphere
            scrollProgress={scrollProgress}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            orbit={orbit}
          />
          <ObsidianFloor reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </ErrorBoundary>
  );
}
