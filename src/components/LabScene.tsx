import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const colors = [0x70a7ff, 0x51d9df, 0xa78bfa, 0xd297ff]

/** A lightweight, interactive exploded view of the proposed system layers. */
export default function LabScene({ selected, playing, onUnavailable }: {
  selected: number; playing: boolean; onUnavailable: () => void
}) {
  const host = useRef<HTMLDivElement>(null)
  const state = useRef({ selected, playing })
  const invalidate = useRef<() => void>(() => {})

  useEffect(() => {
    state.current = { selected, playing }
    invalidate.current()
  }, [selected, playing])

  useEffect(() => {
    const element = host.current
    if (!element) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
    } catch {
      onUnavailable()
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setClearColor(0x000000, 0)
    element.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-3, 3, 3, -3, 0.1, 50)
    camera.position.set(6, 5.1, 7)
    camera.lookAt(0, 0, 0)
    scene.add(new THREE.AmbientLight(0xb4a6ff, 1.5))
    const light = new THREE.DirectionalLight(0xcac0ff, 2.3)
    light.position.set(2, 5, 4)
    scene.add(light)
    const blue = new THREE.PointLight(0x4baaff, 20, 12)
    blue.position.set(-3, 1, -2)
    scene.add(blue)

    const stack = new THREE.Group()
    scene.add(stack)
    const layers: THREE.Group[] = []
    const edges: THREE.LineBasicMaterial[] = []
    const surfaces: THREE.MeshStandardMaterial[] = []
    for (let i = 0; i < 4; i++) {
      const layer = new THREE.Group()
      layer.position.y = -1.2 + i * 0.8
      const slabGeometry = new THREE.BoxGeometry(2.8, 0.13, 1.9)
      const surface = new THREE.MeshStandardMaterial({ color: 0x231b3d, metalness: 0.5, roughness: 0.32, emissive: colors[i], emissiveIntensity: 0.08 })
      layer.add(new THREE.Mesh(slabGeometry, surface))
      surfaces.push(surface)
      const rim = new THREE.LineBasicMaterial({ color: colors[i], transparent: true, opacity: 0.55 })
      layer.add(new THREE.LineSegments(new THREE.EdgesGeometry(slabGeometry), rim))
      edges.push(rim)

      // Etched traces and terminals sit on each slab's upper face.
      const traceMaterial = new THREE.LineBasicMaterial({ color: colors[i], transparent: true, opacity: 0.65 })
      const points: THREE.Vector3[] = []
      for (let j = 0; j < 5; j++) {
        const z = -0.65 + j * 0.32
        points.push(new THREE.Vector3(-1.15, 0.075, z), new THREE.Vector3(-0.45 + j * 0.12, 0.075, z),
          new THREE.Vector3(-0.45 + j * 0.12, 0.075, z), new THREE.Vector3(0.05 + j * 0.12, 0.075, z - 0.12),
          new THREE.Vector3(0.05 + j * 0.12, 0.075, z - 0.12), new THREE.Vector3(1.1, 0.075, z - 0.12))
      }
      layer.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(points), traceMaterial))
      const terminalGeometry = new THREE.SphereGeometry(0.045, 8, 6)
      const terminalMaterial = new THREE.MeshBasicMaterial({ color: colors[i] })
      for (const x of [-1.15, 1.1]) {
        for (let j = 0; j < 5; j++) {
          const terminal = new THREE.Mesh(terminalGeometry, terminalMaterial)
          terminal.position.set(x, 0.09, -0.65 + j * 0.32 - (x > 0 ? 0.12 : 0))
          layer.add(terminal)
        }
      }
      stack.add(layer)
      layers.push(layer)
    }
    const guideMaterial = new THREE.LineDashedMaterial({ color: 0x8775c8, transparent: true, opacity: 0.45, dashSize: 0.07, gapSize: 0.07 })
    const guides: THREE.Vector3[] = []
    for (const x of [-1.4, 1.4]) for (const z of [-0.95, 0.95]) {
      guides.push(new THREE.Vector3(x, -1.2, z), new THREE.Vector3(x, 1.2, z))
    }
    const guide = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(guides), guideMaterial)
    guide.computeLineDistances()
    stack.add(guide)

    let visible = true, frame = 0, last = 0, time = 0
    const pointer = new THREE.Vector2()
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const rect = element.getBoundingClientRect()
      pointer.set(((event.clientX - rect.left) / rect.width - 0.5) * 0.3, ((event.clientY - rect.top) / rect.height - 0.5) * 0.2)
    }
    const leave = () => pointer.set(0, 0)
    const draw = (now: number) => {
      frame = 0
      if (!visible || document.hidden) return
      const delta = last ? Math.min(now - last, 100) : 0
      if (state.current.playing) time += delta * 0.001
      last = now
      const motion = state.current.playing
      stack.rotation.y += ((motion ? Math.sin(time * 0.35) * 0.12 + pointer.x : 0) - stack.rotation.y) * 0.12
      stack.rotation.x += ((motion ? pointer.y : 0) - stack.rotation.x) * 0.12
      layers.forEach((layer, i) => {
        const active = i === state.current.selected
        edges[i].opacity = active ? 1 : 0.45
        surfaces[i].emissiveIntensity = active ? 0.32 : 0.06
        layer.position.y = -1.2 + i * 0.8 + (active && motion ? Math.sin(time * 1.3) * 0.025 : 0)
      })
      renderer.render(scene, camera)
      if (motion) frame = requestAnimationFrame(draw)
    }
    const request = () => { if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw) }
    invalidate.current = request
    const resize = () => {
      const width = element.clientWidth, height = element.clientHeight
      if (!width || !height) return
      const aspect = width / height
      const halfHeight = Math.max(2.15, 2.6 / aspect)
      camera.left = -halfHeight * aspect
      camera.right = halfHeight * aspect
      camera.top = halfHeight
      camera.bottom = -halfHeight
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
      request()
    }
    const visibility = () => {
      if (document.hidden) { cancelAnimationFrame(frame); frame = 0; last = 0 }
      else request()
    }
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(element)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) { last = 0; request() }
      else { cancelAnimationFrame(frame); frame = 0; last = 0 }
    }, { rootMargin: '80px' })
    observer.observe(element)
    element.addEventListener('pointermove', move)
    element.addEventListener('pointerleave', leave)
    document.addEventListener('visibilitychange', visibility)
    resize()
    return () => {
      invalidate.current = () => {}
      cancelAnimationFrame(frame)
      observer.disconnect()
      resizeObserver.disconnect()
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', leave)
      document.removeEventListener('visibilitychange', visibility)
      const geometries = new Set<THREE.BufferGeometry>()
      const materials = new Set<THREE.Material>()
      scene.traverse(object => {
        if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments) {
          geometries.add(object.geometry)
          for (const material of Array.isArray(object.material) ? object.material : [object.material]) materials.add(material)
        }
      })
      geometries.forEach(geometry => geometry.dispose())
      materials.forEach(material => material.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [onUnavailable])

  return <div ref={host} className="lab-canvas" aria-hidden="true" />
}
