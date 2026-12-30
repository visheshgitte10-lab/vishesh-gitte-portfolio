import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const particleVertexShader = /* glsl */ `
  attribute float aScale;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.45 + pos.x * 0.8 + pos.z * 0.6) * 0.18;
    pos.x += cos(uTime * 0.35 + pos.z * 0.5) * 0.12;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = aScale * uPixelRatio * (52.0 / max(-mvPos.z, 1.5));
    vColor = aColor;
    vAlpha = smoothstep(16.0, 4.0, -mvPos.z) * (0.45 + 0.35 * sin(uTime * 1.2 + aScale * 10.0));
  }
`;

const particleFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float glow = pow(1.0 - d * 2.0, 2.2);
    gl_FragColor = vec4(vColor, glow * vAlpha);
  }
`;

interface ParticleUniverseProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

export function ParticleUniverse({ isMobile, reducedMotion }: ParticleUniverseProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const shardsRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const count = isMobile ? 220 : 520;

  const { geometry, uniforms } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#F5F5F7'),
      new THREE.Color('#8B5CF6'),
      new THREE.Color('#A855F7'),
      new THREE.Color('#38BDF8'),
    ];

    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 9.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta) * 1.45;
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.72 + 0.55;
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 1.5;

      scales[i] = 0.55 + Math.random() * 1.65;

      const col = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    const uni = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    };

    return { geometry: geo, uniforms: uni };
  }, [count]);

  const shards = useMemo(
    () => [
      { pos: [-3.4, 2.2, -2.2] as [number, number, number], scale: 0.14, color: '#a855f7' },
      { pos: [3.6, 1.85, -1.8] as [number, number, number], scale: 0.16, color: '#38bdf8' },
      { pos: [-2.6, -0.35, -1.2] as [number, number, number], scale: 0.09, color: '#8b5cf6' },
      { pos: [2.85, -0.4, -0.9] as [number, number, number], scale: 0.11, color: '#e2e8f0' },
      { pos: [0.2, 3.1, -3.5] as [number, number, number], scale: 0.12, color: '#38bdf8' },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;

    if (pointsRef.current) {
      pointsRef.current.rotation.y += dt * (reducedMotion ? 0.005 : 0.025);
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        pointer.y * 0.08,
        0.04
      );
      pointsRef.current.rotation.z = THREE.MathUtils.lerp(
        pointsRef.current.rotation.z,
        -pointer.x * 0.05,
        0.04
      );
    }

    if (shardsRef.current) {
      shardsRef.current.children.forEach((child, idx) => {
        if (!reducedMotion) {
          child.rotation.x += dt * (0.25 + idx * 0.07);
          child.rotation.y += dt * (0.3 + idx * 0.06);
          child.position.y = shards[idx].pos[1] + Math.sin(state.clock.elapsedTime * 0.9 + idx * 1.4) * 0.18;
        }
      });
    }
  });

  return (
    <group>
      <points ref={pointsRef} geometry={geometry}>
        <shaderMaterial
          vertexShader={particleVertexShader}
          fragmentShader={particleFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {!isMobile && (
        <group ref={shardsRef}>
          {shards.map((s, i) => (
            <mesh key={i} position={s.pos} scale={s.scale}>
              <octahedronGeometry args={[1, 0]} />
              <meshBasicMaterial
                color={s.color}
                wireframe
                transparent
                opacity={0.42}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}
