import { useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const sphereVertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;

  varying vec3 vNormalWorld;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;

  // Compact smooth 3D hash noise for subtle liquid breathing
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    vec3 p = position;
    float wave = noise(normal * 2.2 + vec3(uTime * 0.28, -uTime * 0.22, uTime * 0.18));
    float pointerPull = dot(normalize(normal.xy + 0.0001), uPointer) * 0.035;
    float disp = (wave - 0.5) * 0.045 + pointerPull * 0.35;

    vec3 displaced = p + normal * disp;
    vLocalPos = normalize(position);

    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);

    vec4 mvPos = viewMatrix * worldPosition;
    vViewPos = -mvPos.xyz;

    gl_Position = projectionMatrix * mvPos;
  }
`;

const sphereFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;

  varying vec3 vNormalWorld;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;

  // 3D value noise + fBM for silky iridescent liquid ribbons
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.52;
    mat3 rot = mat3(
      0.80, -0.60, 0.00,
      0.60,  0.80, 0.00,
      0.00,  0.00, 1.00
    );
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec3(0.35, -0.25, 0.15);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(vViewPos);
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.35);

    // Tilted diagonal coordinate flow matching the sculptural ribbon sweep
    vec3 p = vLocalPos;
    float c = cos(0.58);
    float s = sin(0.58);
    p.xy = mat2(c, -s, s, c) * p.xy;

    float t = uTime * 0.32;
    vec3 flow = p * 2.15 + vec3(uPointer.x * 0.35, uPointer.y * 0.25, t);
    float warp1 = fbm(flow + vec3(0.0, t * 0.65, -t * 0.4));
    float warp2 = fbm(flow + vec3(warp1 * 2.15, -t * 0.5, warp1 * 1.4));

    // Silky diagonal harmonic ribbons inside the pearl sphere
    float stripeCoord = p.y * 8.5 + p.x * 4.8
      + 4.2 * sin(p.x * 2.6 + p.z * 1.4 + t * 0.55)
      + 1.8 * sin(p.x * 4.2 - p.z * 2.0 - t * 0.7)
      + warp2 * 2.0;
    float ribbonMagenta = smoothstep(0.15, 0.92, sin(stripeCoord) * 0.5 + 0.5);
    float ribbonCyan = smoothstep(0.25, 0.94, sin(stripeCoord * 1.12 + 2.15) * 0.5 + 0.5);
    float ribbonViolet = smoothstep(0.30, 0.95, cos(stripeCoord * 0.85 - 1.1) * 0.5 + 0.5);
    float ribbonWhite = smoothstep(0.62, 0.98, sin(stripeCoord * 1.6 - 0.8) * 0.5 + 0.5);

    // Pearlescent porcelain base inspired by the reference sphere
    vec3 pearlBase = vec3(0.89, 0.91, 0.94);
    vec3 coolPearl = vec3(0.67, 0.72, 0.82);
    vec3 electricViolet = vec3(0.56, 0.30, 0.98);
    vec3 neonMagenta = vec3(0.84, 0.27, 0.94);
    vec3 cyberCyan = vec3(0.22, 0.79, 0.84);
    vec3 softWhite = vec3(0.98, 0.99, 1.0);

    // Base shading from studio top-left key light
    vec3 lightDir = normalize(vec3(-0.35, 0.85, 0.65));
    float diff = clamp(dot(N, lightDir) * 0.5 + 0.5, 0.0, 1.0);
    vec3 baseCol = mix(coolPearl, pearlBase, smoothstep(0.15, 0.92, diff));

    // Blend ribbons cleanly over the pearlescent base
    float ribbonMask = smoothstep(-0.75, 0.55, p.y + 0.15) * (0.68 + 0.32 * warp1);
    vec3 col = mix(baseCol, cyberCyan, ribbonCyan * 0.72 * ribbonMask);
    col = mix(col, electricViolet, ribbonViolet * 0.68 * (0.45 + 0.55 * ribbonMask));
    col = mix(col, neonMagenta, ribbonMagenta * 0.78 * (0.55 + 0.45 * smoothstep(-0.3, 0.8, p.y)));
    col = mix(col, softWhite, ribbonWhite * 0.55 * diff);
    float glint = pow(max(0.0, cos(stripeCoord * 1.9 + 0.6)), 24.0);
    col += softWhite * glint * 0.13 * diff;

    // Lower hemisphere soft dark ambient occlusion
    float lowerShade = smoothstep(-0.98, 0.35, N.y);
    col *= mix(0.68, 1.06, lowerShade);

    // Subtle specular pearl sheen
    vec3 H = normalize(lightDir + V);
    float spec = pow(max(dot(N, H), 0.0), 42.0);
    col += softWhite * spec * 0.48;

    // Backlight luminous rim for unmistakable atmospheric presence
    vec3 rimCol = mix(vec3(0.86, 0.92, 1.0), vec3(0.76, 0.55, 1.0), 0.35 + 0.35 * sin(stripeCoord));
    col += rimCol * fresnel * 0.78;

    gl_FragColor = vec4(clamp(col, 0.0, 1.25), 1.0);
  }
`;

const haloVertexShader = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewPos;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vec4 mv = viewMatrix * wp;
    vViewPos = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;

const haloFragmentShader = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormalWorld;
  varying vec3 vViewPos;

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(vViewPos);
    float intensity = pow(clamp(0.66 - dot(-N, V), 0.0, 1.0), 3.6);
    float shift = sin(uTime * 0.35 + N.x * 2.0) * 0.5 + 0.5;
    vec3 c1 = vec3(0.55, 0.36, 0.96);
    vec3 c2 = vec3(0.22, 0.74, 0.97);
    vec3 col = mix(c1, c2, shift);
    gl_FragColor = vec4(col, intensity * 0.46);
  }
`;

interface IridescentSphereProps {
  orbit: MutableRefObject<number>;
  scrollProgress: number;
  isMobile: boolean;
  reducedMotion: boolean;
}

export function IridescentSphere({
  orbit,
  scrollProgress,
  isMobile,
  reducedMotion,
}: IridescentSphereProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const pointerSmooth = useRef(new THREE.Vector2(0, 0));
  const orbitSmooth = useRef(0);
  const { pointer, size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
    }),
    []
  );

  const haloUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    const scrollProgress = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    const smoothing = 1 - Math.exp(-Math.min(delta, 0.25) * 4);
    const time = reducedMotion ? 0 : state.clock.elapsedTime;
    uniforms.uTime.value = time;
    haloUniforms.uTime.value = time;
    uniforms.uScroll.value = scrollProgress;

    pointerSmooth.current.lerp(pointer, smoothing);
    uniforms.uPointer.value.copy(pointerSmooth.current);

    if (groupRef.current) {
      const compact = !isMobile && size.width / size.height < 1.3;
      const centerY = compact ? 0.04 : 0.54;
      const floatY = reducedMotion
        ? centerY
        : centerY + Math.sin(state.clock.elapsedTime * 0.85) * 0.12;
      groupRef.current.position.y = floatY - scrollProgress * 0.8;
      orbitSmooth.current = THREE.MathUtils.lerp(orbitSmooth.current, orbit.current, smoothing);
      groupRef.current.rotation.y = time * 0.16 + orbitSmooth.current;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointerSmooth.current.y * 0.18 + scrollProgress * 0.35,
        0.06
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        pointerSmooth.current.x * 0.12,
        0.05
      );
      const scaleTarget = isMobile ? 0.72 : compact ? 0.78 : 1.0;
      const scrollScale = Math.max(0.68, scaleTarget * (1.0 - scrollProgress * 0.18));
      groupRef.current.scale.setScalar(scrollScale);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = time * 0.22;
      ring1Ref.current.rotation.x = 1.28 + pointerSmooth.current.y * 0.12;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = 0.25 - time * 0.15;
      ring2Ref.current.rotation.y = 0.55 + pointerSmooth.current.x * 0.15;
    }
  });

  const segments = isMobile ? 64 : 96;

  return (
    <group ref={groupRef} position={[0, 0.54, 0]}>
      {/* Main iridescent liquid-pearl sphere */}
      <mesh>
        <sphereGeometry args={[1.62, segments, segments]} />
        <shaderMaterial
          vertexShader={sphereVertexShader}
          fragmentShader={sphereFragmentShader}
          uniforms={uniforms}
        />
      </mesh>

      {/* Atmospheric outer back-face glow halo */}
      <mesh scale={1.32}>
        <sphereGeometry args={[1.62, 40, 40]} />
        <shaderMaterial
          vertexShader={haloVertexShader}
          fragmentShader={haloFragmentShader}
          uniforms={haloUniforms}
          side={THREE.BackSide}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Delicate tilted orbital rings */}
      <mesh ref={ring1Ref} rotation={[1.28, 0.18, 0]}>
        <torusGeometry args={[2.28, 0.008, 12, 128]} />
        <meshBasicMaterial
          color="#a855f7"
          transparent
          opacity={0.32}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={ring2Ref} rotation={[1.45, 0.55, 0.25]}>
        <torusGeometry args={[2.56, 0.005, 12, 128]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
