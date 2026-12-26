import { useEffect, useRef } from 'react'

type Paint = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => void

function useCanvasMotion(paint: Paint) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let frame = 0
    let last = 0
    let elapsed = 0
    let visible = true
    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      paint(ctx, width, height, elapsed / 1000)
    }
    const tick = (now: number) => {
      frame = 0
      if (!visible || document.hidden || preference.matches) return
      if (!last) last = now
      if (now - last >= (window.innerWidth < 768 ? 33 : 25)) {
        elapsed += Math.min(now - last, 80)
        last = now
        draw()
      }
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      last = 0
      if (visible && !document.hidden && !preference.matches) frame = requestAnimationFrame(tick)
      else draw()
    }
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw()
    }
    const sizeObserver = new ResizeObserver(resize)
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    sizeObserver.observe(canvas)
    viewObserver.observe(canvas)
    preference.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    resize()
    sync()
    return () => {
      cancelAnimationFrame(frame)
      sizeObserver.disconnect()
      viewObserver.disconnect()
      preference.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [paint])
  return ref
}

const stars = Array.from({ length: 110 }, (_, i) => ({
  x: ((i * 73 + 19) % 997) / 997,
  y: ((i * 137 + 43) % 991) / 991,
  phase: i * 1.73,
  size: i % 13 === 0 ? 1.5 : 0.65,
}))

const paintField: Paint = (ctx, w, h, t) => {
  for (const star of stars) {
    const x = star.x * w + Math.sin(t * 0.13 + star.phase) * 7
    const y = star.y * h + Math.cos(t * 0.1 + star.phase) * 5
    const opacity = (0.12 + (star.x > 0.48 ? 0.24 : 0.06)) * (0.7 + 0.3 * Math.sin(t * 0.5 + star.phase))
    ctx.fillStyle = `rgba(174, 156, 255, ${opacity})`
    ctx.beginPath()
    ctx.arc(x, y, star.size, 0, Math.PI * 2)
    ctx.fill()
  }
  // Fine, slowly undulating lines sit below the main composition.
  for (let row = 0; row < 17; row++) {
    ctx.beginPath()
    for (let x = 0; x <= w + 12; x += 12) {
      const u = x / Math.max(w, 1)
      const y = h * (0.83 + row * 0.012) + Math.sin(u * 7 - t * 0.22 + row * 0.11) * h * 0.045
        + Math.sin(u * 12 + t * 0.13) * h * 0.015
      if (x === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.strokeStyle = `rgba(113, 74, 240, ${0.045 + row * 0.003})`
    ctx.lineWidth = 0.75
    ctx.stroke()
  }
  // A second, brighter set of contours sweeps behind the orbital form.
  for (let row = 0; row < 14; row++) {
    ctx.beginPath()
    for (let x = w * 0.43; x <= w + 10; x += 10) {
      const u = (x / Math.max(w, 1) - 0.43) / 0.57
      const y = h * (0.91 - u * 0.32 + row * 0.012)
        + Math.sin(u * 4.5 - t * 0.18 + row * 0.08) * h * 0.055
      if (x === w * 0.43) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    const gradient = ctx.createLinearGradient(w * 0.43, 0, w, 0)
    gradient.addColorStop(0, 'rgba(100, 70, 240, 0)')
    gradient.addColorStop(0.55, 'rgba(130, 82, 255, 0.12)')
    gradient.addColorStop(1, 'rgba(88, 105, 255, 0.19)')
    ctx.strokeStyle = gradient
    ctx.lineWidth = 0.7
    ctx.stroke()
  }
}

const TAU = Math.PI * 2
const U = 100
const V = 24
const surface = Array.from({ length: U }, (_, i) => Array.from({ length: V }, (_, j) => {
  const u = i / U * TAU
  const v = j / V * TAU
  const radius = 1 + 0.035 * Math.cos(3 * u)
  const tube = 0.31 + 0.035 * Math.sin(3 * u)
  return {
    x: (radius + tube * Math.cos(v)) * Math.cos(u),
    y: (radius + tube * Math.cos(v)) * Math.sin(u),
    z: tube * Math.sin(v) + 0.075 * Math.sin(2 * u),
  }
}))

const paintOrbit: Paint = (ctx, w, h, t) => {
  const scale = Math.min(w, h) * 0.325
  const cx = w * 0.5
  const cy = h * (w < 500 ? 0.45 : 0.49)
  const ax = 0.82 + Math.sin(t * 0.18) * 0.055
  const ay = -0.35 + Math.sin(t * 0.14) * 0.08
  const az = -0.48 + Math.sin(t * 0.12) * 0.06
  const [sx, cxr, sy, cyr, sz, cz] = [Math.sin(ax), Math.cos(ax), Math.sin(ay), Math.cos(ay), Math.sin(az), Math.cos(az)]
  const points = surface.map(ring => ring.map(p => {
    const y1 = p.y * cxr - p.z * sx
    const z1 = p.y * sx + p.z * cxr
    const x2 = p.x * cyr + z1 * sy
    const z2 = -p.x * sy + z1 * cyr
    const x3 = x2 * cz - y1 * sz
    const y3 = x2 * sz + y1 * cz
    const perspective = 3.8 / (3.8 - z2)
    return { x: cx + x3 * scale * perspective, y: cy + y3 * scale * perspective, z: z2 }
  }))
  // Group edges by depth and light to keep canvas drawing inexpensive.
  const paths = Array.from({ length: 8 }, () => new Path2D())
  const edge = (a: {x: number; y: number; z: number}, b: {x: number; y: number; z: number}) => {
    const light = (a.z + b.z) / 2 - (a.x - cx) / Math.max(scale, 1) * 0.18
    const bin = Math.max(0, Math.min(7, Math.floor((light + 1.25) * 3.1)))
    paths[bin].moveTo(a.x, a.y)
    paths[bin].lineTo(b.x, b.y)
  }
  for (let i = 0; i < U; i++) {
    for (let j = 0; j < V; j++) {
      edge(points[i][j], points[(i + 1) % U][j])
      if (i % 5 === 0) edge(points[i][j], points[i][(j + 1) % V])
    }
  }
  ctx.lineWidth = 0.8
  for (let i = 0; i < paths.length; i++) {
    ctx.strokeStyle = `rgba(${106 + i * 15}, ${65 + i * 12}, 255, ${0.17 + i * 0.095})`
    if (i > 4) {
      ctx.shadowColor = '#8855ff'
      ctx.shadowBlur = (i - 4) * 2
    }
    ctx.stroke(paths[i])
    ctx.shadowBlur = 0
  }
  // Twisting filaments follow the surface to give the form a woven texture.
  const strands = Array.from({ length: 4 }, () => new Path2D())
  const sample = (i: number, v: number) => {
    const n = ((v % V) + V) % V
    const a = points[i % U][Math.floor(n)]
    const b = points[i % U][(Math.floor(n) + 1) % V]
    const f = n - Math.floor(n)
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, z: a.z + (b.z - a.z) * f }
  }
  for (let strand = 0; strand < 36; strand++) {
    let a = sample(0, strand * V / 36)
    for (let i = 1; i <= U; i++) {
      const b = sample(i, strand * V / 36 + i / U * V * 2)
      const bin = Math.max(0, Math.min(3, Math.floor((a.z + b.z + 2) * 0.95)))
      strands[bin].moveTo(a.x, a.y)
      strands[bin].lineTo(b.x, b.y)
      a = b
    }
  }
  ctx.lineWidth = 0.85
  for (let i = 0; i < strands.length; i++) {
    ctx.strokeStyle = `rgba(${145 + i * 27}, ${91 + i * 25}, 255, ${0.22 + i * 0.2})`
    ctx.stroke(strands[i])
  }
}

export function HeroAtmosphere() {
  const ref = useCanvasMotion(paintField)
  return <canvas ref={ref} className="atmosphere" aria-hidden="true" />
}

export function OrbitArtwork() {
  const ref = useCanvasMotion(paintOrbit)
  return (
    <div className="orbit-art" aria-hidden="true">
      <div className="orbit-glow" />
      <div className="orbit-guide guide-one" />
      <div className="orbit-guide guide-two" />
      <span className="art-cross cross-top">+</span>
      <span className="art-cross cross-bottom">+</span>
      <canvas ref={ref} className="orbit-canvas" />
      <div className="art-caption"><span className="caption-line" /> FIG 01 <span className="caption-divider">/</span> GENERATIVE FORM</div>
    </div>
  )
}
