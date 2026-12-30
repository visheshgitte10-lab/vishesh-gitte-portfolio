import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ErrorBoundary } from '../components/ErrorBoundary';

const plasmaVert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const plasmaFrag = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 uv = (vUv - 0.5) * 2.0;
    float d = length(uv);
    float ring = exp(-pow((d - 0.52) * 5.2, 2.0));
    float angle = atan(uv.y, uv.x);
    float wave = 0.5 + 0.5 * sin(angle * 3.0 + uTime * 0.9 + sin(d * 6.0 - uTime * 0.7));
    float wave2 = 0.5 + 0.5 * cos(angle * 2.0 - uTime * 0.65);

    vec3 c1 = vec3(0.55, 0.36, 0.96);
    vec3 c2 = vec3(0.22, 0.74, 0.97);
    vec3 c3 = vec3(0.66, 0.33, 0.97);

    vec3 col = mix(c1, c2, wave);
    col = mix(col, c3, wave2 * 0.55);

    float core = exp(-d * d * 3.8) * 0.28;
    float alpha = clamp((ring * 0.58 + core) * smoothstep(1.05, 0.35, d), 0.0, 0.85);

    gl_FragColor = vec4(col, alpha);
  }
`;

function PlasmaPlane({ reducedMotion }: { reducedMotion: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((_, delta) => {
    uniforms.uTime.value += Math.min(delta, 0.05) * (reducedMotion ? 0.1 : 1.0);
    if (meshRef.current) {
      meshRef.current.rotation.z += Math.min(delta, 0.05) * (reducedMotion ? 0.01 : 0.08);
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[6.4, 6.4]} />
      <shaderMaterial
        vertexShader={plasmaVert}
        fragmentShader={plasmaFrag}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

export function FooterOrbCanvas({ reducedMotion }: { reducedMotion: boolean }) {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      setSupported(!!(c.getContext('webgl2') || c.getContext('webgl')));
    } catch {
      setSupported(false);
    }
  }, []);

  if (!supported) {
    return (
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-[#8B5CF6]/25 via-[#A855F7]/15 to-[#38BDF8]/25 blur-[90px]" />
      </div>
    );
  }

  return (
    <ErrorBoundary
      fallback={
        <div className="w-full h-full bg-gradient-to-t from-[#8B5CF6]/20 to-transparent blur-3xl" />
      }
    >
      <div className="absolute inset-0 pointer-events-none opacity-80">
        <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
          <PlasmaPlane reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </ErrorBoundary>
  );
}
