import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const floorVertexShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const floorFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  float hash2(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash2(i);
    float b = hash2(i + vec2(1.0, 0.0));
    float c = hash2(i + vec2(0.0, 1.0));
    float d = hash2(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm2(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise2(p);
      p = rot * p * 2.1 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  float rockHeight(vec2 p) {
    float n1 = fbm2(p * 0.55);
    float n2 = fbm2(p * 1.45 + 4.1);
    float ridges = 1.0 - abs(n1 * 2.0 - 1.0);
    return ridges * 0.68 + n2 * 0.32;
  }

  void main() {
    vec2 p = vWorldPos.xz;
    float distCenter = length(p * vec2(0.82, 1.0));

    // Create dark obsidian rock slabs separated by wet mirror water channels
    float h = rockHeight(p + vec2(0.3, -0.4));
    // Clear reflection pool directly beneath the floating sphere
    float centerPool = 1.0 - smoothstep(1.3, 4.4, length(p - vec2(0.0, 0.15)));
    float waterMask = smoothstep(0.60, 0.44, h - centerPool * 0.28);

    // Subtle rock fracture normal via finite difference
    float eps = 0.08;
    float hx = rockHeight(p + vec2(eps, 0.0) + vec2(0.3, -0.4));
    float hz = rockHeight(p + vec2(0.0, eps) + vec2(0.3, -0.4));
    vec3 rockN = normalize(vec3(-(hx - h) * 6.5, 1.0, -(hz - h) * 6.5));

    // Subtle liquid ripples on mirror pools
    float ripple1 = sin(length(p - vec2(0.0, 0.2)) * 4.5 - uTime * 1.35) * 0.012;
    float ripple2 = sin(p.x * 5.2 + uTime * 0.9) * cos(p.y * 4.6 - uTime * 0.7) * 0.01;
    vec2 distort = vec2(ripple1 + ripple2, ripple1 - ripple2) * (1.2 + length(uPointer) * 0.5);

    // Analytical mirrored reflection of the swirling iridescent sphere
    vec2 refUV = (p + distort * 2.2) / 1.85;
    float refR = length(refUV * vec2(1.0, 0.85));
    float orbMirrorMask = smoothstep(1.06, 0.72, refR);

    // Match the diagonal silk iridescent bands of the floating sphere
    float c = cos(-0.55);
    float s = sin(-0.55);
    vec2 rp = mat2(c, -s, s, c) * refUV;
    float wave = fbm2(rp * 2.3 + vec2(uTime * 0.12, -uTime * 0.09));
    float bandCoord = rp.y * 4.8 + rp.x * 1.2 + wave * 3.8;

    float rMag = smoothstep(0.2, 0.92, sin(bandCoord) * 0.5 + 0.5);
    float rCyan = smoothstep(0.25, 0.95, sin(bandCoord * 1.1 + 2.2) * 0.5 + 0.5);
    float rVio = smoothstep(0.3, 0.96, cos(bandCoord * 0.85 - 1.0) * 0.5 + 0.5);

    vec3 orbRef = vec3(0.76, 0.80, 0.88);
    orbRef = mix(orbRef, vec3(0.22, 0.78, 0.84), rCyan * 0.68);
    orbRef = mix(orbRef, vec3(0.54, 0.32, 0.94), rVio * 0.62);
    orbRef = mix(orbRef, vec3(0.84, 0.28, 0.92), rMag * 0.72);

    // Soft outer ambient water glow around the reflection
    float poolGlow = exp(-distCenter * distCenter * 0.11);
    vec3 ambientGlow = mix(vec3(0.10, 0.16, 0.24), vec3(0.22, 0.15, 0.36), 0.5 + 0.5 * sin(uTime * 0.25 + p.x * 0.4));

    // Matte fractured slate rock shading lit by the overhead orb
    vec3 toOrb = normalize(vec3(0.0, 2.5, 0.0) - vWorldPos);
    float rockDiff = max(dot(rockN, toOrb), 0.0);
    float rockRim = pow(1.0 - max(dot(rockN, vec3(0.0, 1.0, 0.0)), 0.0), 2.0);
    vec3 rockCol = vec3(0.03, 0.045, 0.065) * (0.4 + 1.8 * rockDiff);
    rockCol += vec3(0.24, 0.39, 0.48) * rockDiff * poolGlow * 0.75;
    rockCol += vec3(0.55, 0.42, 0.88) * rockRim * poolGlow * 0.32;

    // Slight crystalline wet edge highlight around rock-water boundaries
    float edgeHighlight = smoothstep(0.08, 0.0, abs(waterMask - 0.5));
    rockCol += vec3(0.32, 0.52, 0.62) * edgeHighlight * poolGlow * 0.35;

    // Mirror water composite
    vec3 waterCol = vec3(0.012, 0.014, 0.022) + ambientGlow * poolGlow * 0.65;
    waterCol += orbRef * orbMirrorMask * 0.78;
    waterCol += vec3(0.38, 0.72, 0.96) * ripple1 * 4.5 * poolGlow;

    vec3 finalCol = mix(rockCol, waterCol, waterMask);

    // Smooth radial fade into pure void #050507
    float fade = 1.0 - smoothstep(4.2, 11.5, distCenter);
    float backFade = smoothstep(-7.5, -1.0, p.y);
    finalCol = mix(vec3(0.0196, 0.0196, 0.0274), finalCol, fade * (0.35 + 0.65 * backFade));

    gl_FragColor = vec4(finalCol, fade);
  }
`;

interface ObsidianFloorProps {
  reducedMotion: boolean;
}

export function ObsidianFloor({ reducedMotion }: ObsidianFloorProps) {
  const pointerSmooth = useRef(new THREE.Vector2(0, 0));
  const { pointer } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  useFrame((state) => {
    uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    pointerSmooth.current.lerp(pointer, 0.05);
    uniforms.uPointer.value.copy(pointerSmooth.current);
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.68, 0]}>
      <planeGeometry args={[28, 28, 1, 1]} />
      <shaderMaterial
        vertexShader={floorVertexShader}
        fragmentShader={floorFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
