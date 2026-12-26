import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Activity, ArrowDown, Database, Layers3, Pause, Play, Radio, ScanLine, Waypoints } from 'lucide-react'

const LabScene = lazy(() => import('./LabScene'))
const stages = [
  { title: 'Data intake', icon: Database, color: '#70a7ff', description: 'A proposed intake layer gathers observations and reports into a consistent format for later analysis.' },
  { title: 'Risk analysis', icon: Activity, color: '#51d9df', description: 'An analysis layer would explore patterns and estimate risk, with human review of uncertain results.' },
  { title: 'Geospatial view', icon: ScanLine, color: '#a78bfa', description: 'A map layer would place risk indicators in geographic context so users can explore affected areas.' },
  { title: 'Response view', icon: Radio, color: '#d297ff', description: 'A shared view would organize relevant information to support coordination and decision-making.' },
]

function StackArtwork({ selected }: { selected: number }) {
  return (
    <svg className="stack-art" viewBox="0 0 420 330" aria-hidden="true">
      <defs>
        <linearGradient id="stack-face" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#382758" /><stop offset="1" stopColor="#151329" /></linearGradient>
      </defs>
      <g className="stack-art-body">
        <path d="M88 94v150 M210 139v150 M332 94v150" fill="none" stroke="#74629e" strokeDasharray="3 5" opacity=".55" />
        {[0, 1, 2, 3].map(i => <g key={i} transform={`translate(0 ${i * 49})`} opacity={selected === 3 - i ? 1 : 0.63}>
          <path d="M88 94 210 139 332 94 332 102 210 148 88 102Z" fill="#211839" stroke={stages[3 - i].color} strokeWidth="1.2" />
          <path d="M88 94 210 49 332 94 210 139Z" fill="url(#stack-face)" stroke={stages[3 - i].color} strokeWidth={selected === 3 - i ? 2 : 1} />
          <path d="M119 94 210 61 300 94 210 127Z M145 94 210 70 275 94 210 118Z M174 94 210 81 246 94 210 107Z" fill="none" stroke={stages[3 - i].color} strokeWidth="1" opacity=".7" />
          <circle cx="210" cy="94" r="3" fill={stages[3 - i].color} />
        </g>)}
      </g>
    </svg>
  )
}

class LabBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

export function SystemLab() {
  const reduced = useReducedMotion()
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [selected, setSelected] = useState(0)
  const [near, setNear] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const visual = useRef<HTMLDivElement>(null)
  const fail = useCallback(() => setUnavailable(true), [])
  useEffect(() => {
    if (reduced) setPlaying(false)
  }, [reduced])
  useEffect(() => {
    if (!visual.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); observer.disconnect() }
    }, { rootMargin: '180px' })
    observer.observe(visual.current)
    return () => observer.disconnect()
  }, [])
  const artwork = <StackArtwork selected={selected} />
  return (
    <article className="system-lab" aria-labelledby="system-lab-title" data-reveal>
      <div className="lab-intro">
        <div><span className="lab-eyebrow"><Waypoints size={15} /> SYSTEM DESIGN / 01</span>
          <h3 id="system-lab-title">Inside the concept</h3></div>
        <p>Explore a proposed architecture for DisasterLens AI.</p>
      </div>
      <div className="lab-grid">
        <div className={`lab-visual ${playing ? 'is-playing' : ''}`} ref={visual}>
          <div className="lab-visual-top"><span><Layers3 size={15} /> Layer view</span><span>FIG 02</span></div>
          <div className="lab-artwork">
            {near && !unavailable ? <LabBoundary fallback={artwork}><Suspense fallback={artwork}>
              <LabScene selected={selected} playing={playing} onUnavailable={fail} />
            </Suspense></LabBoundary> : artwork}
          </div>
          <div className="lab-visual-bottom"><span><i style={{ background: stages[selected].color }} /> Layer 0{selected + 1} / 04</span>
            <button type="button" onClick={() => setPlaying(!playing)} aria-pressed={playing}>
              {playing ? <Pause size={14} /> : <Play size={14} />}{playing ? 'Pause motion' : 'Play motion'}
            </button>
          </div>
        </div>
        <div className="lab-flow">
          <div className="flow-label">Information flow <span>SELECT A STAGE</span></div>
          <div className="flow-stages" role="group" aria-label="System architecture stages">
            {stages.map(({ title, icon: Icon, color }, i) => <div className="flow-step" key={title}>
              <button type="button" className={selected === i ? 'active' : ''} style={{ '--stage-color': color } as CSSProperties}
                aria-pressed={selected === i} onClick={() => setSelected(i)}>
                <span className="flow-icon"><Icon size={18} /></span><strong>{title}</strong><small>0{i + 1}</small>
              </button>
              {i < stages.length - 1 && <span className="flow-arrow" aria-hidden="true"><ArrowDown size={13} /></span>}
            </div>)}
          </div>
          <div className="flow-detail" aria-live="polite" aria-atomic="true">
            <motion.p key={selected} initial={reduced ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}>{stages[selected].description}</motion.p>
          </div>
        </div>
      </div>
    </article>
  )
}
