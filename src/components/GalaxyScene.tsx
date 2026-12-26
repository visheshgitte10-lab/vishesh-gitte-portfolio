import { useEffect, useRef } from 'react'
import * as THREE from 'three'

type Props = { onUnavailable: () => void; animate: boolean }

const starVertex = `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  uniform vec2 uExtent;
  attribute float aSize;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    vec2 cursor = uPointer * uExtent;
    vec2 delta = p.xy - cursor;
    float d = length(delta);
    p.xy += delta / max(d, 0.001) * (exp(-d * 1.6) * 0.45 - exp(-abs(d - 1.1) * 4.0) * 0.06);
    p.x += sin(uTime * 0.22 + position.y * 0.8) * 0.045;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uPixelRatio * (12.0 / -mv.z), 1.0, 10.0);
    vColor = color;
    vAlpha = 0.72 + 0.22 * sin(uTime * 0.7 + position.x * 2.0);
  }
`
const starFragment = `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float glow = exp(-d * d * 4.5) * (1.0 - smoothstep(0.7, 1.0, d));
    gl_FragColor = vec4(vColor, glow * vAlpha);
  }
`

function seededRandom() {
  let seed = 24681357
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

function glowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const context = canvas.getContext('2d')!
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.12, 'rgba(255,255,255,.8)')
  gradient.addColorStop(0.32, 'rgba(255,255,255,.28)')
  gradient.addColorStop(0.65, 'rgba(255,255,255,.06)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(canvas)
}

function cloudTexture() {
  const width = 192
  const height = 128
  const data = new Uint8Array(width * height * 4)
  const hash = (x: number, y: number) => {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
    return n - Math.floor(n)
  }
  const noise = (x: number, y: number) => {
    const ix = Math.floor(x), iy = Math.floor(y)
    const fx = x - ix, fy = y - iy
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy)
    return (hash(ix, iy) * (1 - u) + hash(ix + 1, iy) * u) * (1 - v)
      + (hash(ix, iy + 1) * (1 - u) + hash(ix + 1, iy + 1) * u) * v
  }
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    let value = 0
    for (let octave = 0; octave < 4; octave++) {
      const frequency = 2 ** octave
      value += noise(x / width * 5 * frequency, y / height * 4 * frequency) / (2 ** octave)
    }
    const index = (y * width + x) * 4
    data.fill(Math.min(255, Math.round(value / 1.875 * 255)), index, index + 3)
    data[index + 3] = 255
  }
  const texture = new THREE.DataTexture(data, width, height)
  texture.magFilter = THREE.LinearFilter
  texture.minFilter = THREE.LinearFilter
  texture.needsUpdate = true
  return texture
}

export default function GalaxyScene({ onUnavailable, animate }: Props) {
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = host.current
    if (!element) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' })
    } catch {
      onUnavailable()
      return
    }
    const reduced = { matches: !animate }
    const finePointer = window.matchMedia('(pointer: fine)')
    let compact = window.matchMedia('(max-width: 767px)').matches
    const ratio = Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.5)
    const gl = renderer.getContext()
    const rendererInfo = gl.getExtension('WEBGL_debug_renderer_info')
    const gpuName = rendererInfo ? String(gl.getParameter(rendererInfo.UNMASKED_RENDERER_WEBGL)) : ''
    const software = /swiftshader|llvmpipe|software|softpipe/i.test(gpuName)
    let renderRatio = software ? Math.min(ratio, 0.65) : ratio
    renderer.setPixelRatio(renderRatio)
    renderer.setClearColor(0x000000, 0)
    element.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60)
    camera.position.z = 12
    const clouds = cloudTexture()
    const cloudGeometry = new THREE.PlaneGeometry(1, 1)
    const cloudMaterial = new THREE.ShaderMaterial({
      uniforms: { uCloud: { value: clouds }, uTime: { value: 0 } },
      vertexShader: `varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform sampler2D uCloud; uniform float uTime; varying vec2 vUv;
        void main() {
          float n = texture2D(uCloud, clamp(vUv * 0.92 + vec2(sin(uTime * 0.025) * 0.025, 0.02), 0.0, 1.0)).r;
          float distanceToBand = (vUv.y - 0.5 - sin(vUv.x * 8.0) * 0.13) * 4.2;
          float band = exp(-distanceToBand * distanceToBand);
          float right = smoothstep(0.28, 0.78, vUv.x);
          float alpha = smoothstep(0.28, 0.72, n) * band * right * 0.24;
          vec3 tint = mix(vec3(0.20, 0.08, 0.65), vec3(0.10, 0.24, 0.70), vUv.y);
          gl_FragColor = vec4(tint, alpha);
        }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    })
    const cloudPlane = new THREE.Mesh(cloudGeometry, cloudMaterial)
    cloudPlane.position.z = -12
    cloudPlane.visible = !software
    scene.add(cloudPlane)
    const random = seededRandom()
    const color = new THREE.Color()
    const count = software ? 3000 : compact ? 3200 : 9500
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const palette = ['#a27aff', '#685dff', '#a6a6ff', '#e5d9ff', '#446fff']
    for (let i = 0; i < count; i++) {
      const arm = i % 3
      const radius = Math.pow(random(), 0.65) * 13
      const angle = radius * 0.43 + arm * Math.PI * 2 / 3
      const spread = (random() - 0.5) * (0.45 + radius * 0.2)
      const spiral = i % 4 !== 0
      positions[i * 3] = spiral ? 3.1 + Math.cos(angle) * radius + spread : (random() - 0.5) * 34
      positions[i * 3 + 1] = spiral ? Math.sin(angle) * radius * 0.45 + spread * 0.55 : (random() - 0.5) * 16
      positions[i * 3 + 2] = spiral ? -4 + (random() - 0.5) * 3 : -3 - random() * 14
      color.set(palette[Math.floor(random() * palette.length)])
      const brightness = 0.4 + random() * 0.6
      colors.set([color.r * brightness, color.g * brightness, color.b * brightness], i * 3)
      sizes[i] = 1.1 + Math.pow(random(), 5) * 4.5
    }
    const starGeometry = new THREE.BufferGeometry()
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    starGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    starGeometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1))
    const starMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 }, uPixelRatio: { value: ratio },
        uPointer: { value: new THREE.Vector2(20, 20) }, uExtent: { value: new THREE.Vector2(8, 5) },
      },
      vertexShader: starVertex, fragmentShader: starFragment,
      vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    })
    const stars = new THREE.Points(starGeometry, starMaterial)
    scene.add(stars)

    const texture = glowTexture()
    const glowMaterials: THREE.SpriteMaterial[] = []
    const addGlow = (parent: THREE.Object3D, tint: string, size: number, opacity: number) => {
      const material = new THREE.SpriteMaterial({ map: texture, color: tint, opacity, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
      glowMaterials.push(material)
      const sprite = new THREE.Sprite(material)
      sprite.scale.set(size, size, 1)
      parent.add(sprite)
      return sprite
    }
    const core = new THREE.Group()
    scene.add(core)
    addGlow(core, '#7538ff', 7, 0.42)
    addGlow(core, '#a271ff', 3.4, 0.7)
    const sphereGeometry = new THREE.IcosahedronGeometry(1.08, 3)
    const sphereMaterial = new THREE.MeshBasicMaterial({ color: '#9871ff', wireframe: true, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false })
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
    core.add(sphere)
    const innerGeometry = new THREE.IcosahedronGeometry(0.36, 2)
    const innerMaterial = new THREE.MeshBasicMaterial({ color: '#cbb8ff', wireframe: true, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending })
    const inner = new THREE.Mesh(innerGeometry, innerMaterial)
    core.add(inner)
    const shellGeometry = new THREE.SphereGeometry(0.22, 24, 16)
    const shellMaterial = new THREE.MeshBasicMaterial({ color: '#dbcaff' })
    core.add(new THREE.Mesh(shellGeometry, shellMaterial))
    addGlow(core, '#c5a0ff', 1.5, 0.9)

    const ringMaterial = new THREE.LineBasicMaterial({ color: '#9d7cff', transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false })
    const ringGeometries: THREE.BufferGeometry[] = []
    const orbitGroups: THREE.Group[] = []
    const beadGeometry = new THREE.BufferGeometry()
    const beadPositions = new Float32Array(180 * 3)
    for (let i = 0; i < 180; i++) {
      const angle = i / 180 * Math.PI * 2
      const radius = 1.72 + (random() - 0.5) * 0.12
      beadPositions.set([Math.cos(angle) * radius, Math.sin(angle) * radius, (random() - 0.5) * 0.05], i * 3)
    }
    beadGeometry.setAttribute('position', new THREE.BufferAttribute(beadPositions, 3))
    const beadMaterial = new THREE.PointsMaterial({ color: '#c6acff', size: 0.025, map: texture, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
    for (let j = 0; j < 3; j++) {
      const group = new THREE.Group()
      group.rotation.set(0.5 + j * 0.65, -0.35 + j * 0.45, -0.3 + j * 0.3)
      const points = Array.from({ length: 161 }, (_, i) => {
        const a = i / 160 * Math.PI * 2
        return new THREE.Vector3(Math.cos(a) * (1.72 + j * 0.2), Math.sin(a) * (1.72 + j * 0.2), 0)
      })
      const geometry = new THREE.BufferGeometry().setFromPoints(points)
      ringGeometries.push(geometry)
      group.add(new THREE.Line(geometry, ringMaterial))
      const beads = new THREE.Points(beadGeometry, beadMaterial)
      beads.scale.setScalar((1.72 + j * 0.2) / 1.72)
      group.add(beads)
      core.add(group)
      orbitGroups.push(group)
    }
    const crystalGeometry = new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.19))
    const crystalMaterial = new THREE.LineBasicMaterial({ color: '#907aff', transparent: true, opacity: 0.6 })
    const crystals = Array.from({ length: 4 }, (_, i) => {
      const crystal = new THREE.LineSegments(crystalGeometry, crystalMaterial)
      crystal.position.set(3 + Math.cos(i * 2.1) * 3.2, Math.sin(i * 2.1) * 2.4, -1.8)
      scene.add(crystal)
      return crystal
    })

    const waveMaterial = new THREE.LineBasicMaterial({ color: '#6651e4', transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false })
    const waveGeometries: THREE.BufferGeometry[] = []
    const waveLines: THREE.Line[] = []
    const waveSteps = software ? 55 : 90
    for (let row = 0; row < (software ? 8 : 15); row++) {
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(waveSteps * 3), 3))
      waveGeometries.push(geometry)
      const line = new THREE.Line(geometry, waveMaterial)
      line.frustumCulled = false
      waveLines.push(line)
      scene.add(line)
    }
    const target = new THREE.Vector2()
    const pointer = new THREE.Vector2()
    const velocity = new THREE.Vector2()
    let extentX = 8
    let extentY = 5
    let width = 0
    let height = 0
    let visible = true
    let frame = 0
    let elapsed = 0
    let previous = 0
    let lastDraw = 0
    let profileStart = 0
    let profileFrames = 0
    let profileCpu = 0
    let qualityStart = 0
    let qualityFrames = 0
    const profiler = import.meta.env.DEV && new URLSearchParams(window.location.search).has('profile')
      ? document.createElement('output') : null
    if (profiler) {
      profiler.className = 'scene-profiler'
      element.appendChild(profiler)
    }
    let disposed = false
    const resize = () => {
      width = element.clientWidth
      height = element.clientHeight
      if (!width || !height) return
      compact = window.innerWidth < 768
      starGeometry.setDrawRange(0, compact ? Math.min(count, 3200) : count)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      extentY = Math.tan(THREE.MathUtils.degToRad(21)) * 12
      extentX = extentY * camera.aspect
      cloudPlane.scale.set(extentX * 4, extentY * 4, 1)
      starMaterial.uniforms.uExtent.value.set(extentX, extentY)
      core.position.set(compact ? 0 : extentX * 0.53, 0, 0)
      core.scale.setScalar(compact ? 1.05 : Math.min(1.35, camera.aspect / 1.65))
      renderer.setSize(width, height)
      if (reduced.matches) render(0)
    }
    const move = (event: PointerEvent) => {
      if (!finePointer.matches || reduced.matches) return
      const rect = element.getBoundingClientRect()
      if (event.clientY < rect.top || event.clientY > rect.bottom) return
      target.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1)
      element.parentElement?.style.setProperty('--cursor-x', `${(target.x + 1) * 50}%`)
      element.parentElement?.style.setProperty('--cursor-y', `${(1 - target.y) * 50}%`)
    }
    const leave = () => {
      target.set(0, 0)
      element.parentElement?.style.removeProperty('--cursor-x')
      element.parentElement?.style.removeProperty('--cursor-y')
    }
    function render(dt: number) {
      const step = Math.min(dt, 0.05)
      velocity.addScaledVector(target.clone().sub(pointer), 18 * step)
      velocity.multiplyScalar(Math.exp(-7 * step))
      pointer.addScaledVector(velocity, step)
      starMaterial.uniforms.uTime.value = elapsed
      cloudMaterial.uniforms.uTime.value = elapsed
      starMaterial.uniforms.uPointer.value.copy(finePointer.matches && !reduced.matches ? pointer : new THREE.Vector2(20, 20))
      sphere.rotation.set(0.3 + elapsed * 0.11, elapsed * 0.16 + pointer.x * 0.4, 0.2)
      inner.rotation.set(elapsed * 0.3, elapsed * 0.23, 0)
      core.rotation.set(pointer.y * 0.22, pointer.x * 0.28, Math.sin(elapsed * 0.14) * 0.08)
      orbitGroups.forEach((group, i) => { group.rotation.z = -0.3 + i * 0.3 + elapsed * (i % 2 ? -0.08 : 0.07) })
      crystals.forEach((crystal, i) => {
        crystal.rotation.set(elapsed * 0.12 + i, elapsed * 0.16, 0)
      })
      for (let row = 0; row < waveLines.length; row++) {
        const attribute = waveGeometries[row].getAttribute('position') as THREE.BufferAttribute
        for (let i = 0; i < waveSteps; i++) {
          const x = (i / (waveSteps - 1) * 2 - 1) * extentX * 1.25
          const distance = Math.abs(x / Math.max(extentX, 1) - pointer.x)
          const ripple = Math.sin(distance * 9 - elapsed * 0.7) * Math.exp(-distance * 3) * Math.abs(pointer.y) * 0.13
          const y = -extentY * 0.87 + row * 0.085 + Math.sin(x * 0.42 + row * 0.13 + elapsed * 0.22) * 0.27 + ripple
          attribute.setXYZ(i, x, y, -1.8 - row * 0.13)
        }
        attribute.needsUpdate = true
      }
      renderer.render(scene, camera)
    }
    const tick = (now: number) => {
      frame = 0
      if (!visible || document.hidden || reduced.matches || disposed) return
      if (!lastDraw || now - lastDraw >= (compact ? 33 : 22)) {
        const dt = previous ? Math.min((now - previous) / 1000, 0.05) : 0
        previous = now
        lastDraw = now
        elapsed += dt
        const start = profiler ? performance.now() : 0
        render(dt)
        if (!qualityStart) qualityStart = now
        qualityFrames++
        if (now - qualityStart > 3000) {
          const fps = qualityFrames * 1000 / (now - qualityStart)
          if (fps < 20 && renderRatio > 0.5) {
            renderRatio = Math.max(0.5, renderRatio * 0.8)
            renderer.setPixelRatio(renderRatio)
            renderer.setSize(width, height)
            cloudPlane.visible = false
          }
          qualityStart = now
          qualityFrames = 0
        }
        if (profiler) {
          if (!profileStart) profileStart = now
          profileFrames++
          profileCpu += performance.now() - start
          if (now - profileStart >= 2000) {
            profiler.textContent = `${Math.round(profileFrames * 1000 / (now - profileStart))} fps · ${(profileCpu / profileFrames).toFixed(1)} ms CPU/frame`
            profileStart = now; profileFrames = 0; profileCpu = 0
          }
        }
      }
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      previous = 0
      lastDraw = 0
      qualityStart = 0
      qualityFrames = 0
      if (visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(tick)
      else if (!disposed) render(0)
    }
    const resizeObserver = new ResizeObserver(resize)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    resizeObserver.observe(element)
    visibilityObserver.observe(element)
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    document.addEventListener('visibilitychange', sync)
    const contextLost = (event: Event) => { event.preventDefault(); disposed = true; cancelAnimationFrame(frame); onUnavailable() }
    renderer.domElement.addEventListener('webglcontextlost', contextLost)
    resize()
    sync()
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      document.removeEventListener('visibilitychange', sync)
      renderer.domElement.removeEventListener('webglcontextlost', contextLost)
      for (const geometry of [cloudGeometry, starGeometry, sphereGeometry, innerGeometry, shellGeometry, beadGeometry, crystalGeometry, ...ringGeometries, ...waveGeometries]) geometry.dispose()
      for (const material of [cloudMaterial, starMaterial, sphereMaterial, innerMaterial, shellMaterial, beadMaterial, ringMaterial, crystalMaterial, waveMaterial, ...glowMaterials]) material.dispose()
      clouds.dispose()
      texture.dispose()
      profiler?.remove()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [onUnavailable, animate])
  return <div ref={host} className="galaxy-canvas" aria-hidden="true" />
}
