import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode, type PointerEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { HeroAtmosphere, OrbitArtwork } from './components/Atmosphere'
import { About, Contact, Footer, Journey, Projects, Skills } from './components/PortfolioSections'
import './experience.css'
import './lab.css'

const GalaxyScene = lazy(() => import('./components/GalaxyScene'))
const navigation = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'],
  ['Projects', 'projects'], ['Journey', 'journey'], ['Contact', 'contact'],
]

function magnet(event: PointerEvent<HTMLAnchorElement>) {
  if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mag-x', `${(event.clientX - rect.left - rect.width / 2) * 0.09}px`)
  event.currentTarget.style.setProperty('--mag-y', `${(event.clientY - rect.top - rect.height / 2) * 0.12}px`)
}
function releaseMagnet(event: PointerEvent<HTMLAnchorElement>) {
  event.currentTarget.style.removeProperty('--mag-x')
  event.currentTarget.style.removeProperty('--mag-y')
}

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

function Brand() {
  return <><span className="brand-icon"><svg viewBox="0 0 44 44" aria-hidden="true"><path d="M5 10h8l9 22 9-22h8L25 37h-6L5 10Z" fill="#B49AFF" /><path d="M24 10h15l-3 6H21l3-6Z" fill="#7144F5" /></svg></span><span>Vishesh<span className="brand-last"> Gitte</span></span></>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const reduced = useReducedMotion()
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
    }, { rootMargin: '-25% 0px -60% 0px' })
    navigation.forEach(([, id]) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])
  const links = navigation.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
    className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a>)
  return (
    <header className="floating-header">
      <div className="floating-inner">
        <a className="brand" href="#home" aria-label="Vishesh Gitte, home" onClick={() => setOpen(false)}><Brand /></a>
        <nav className="desktop-nav" aria-label="Main navigation">{links}</nav>
        <a className="header-cta" href="#contact">Let’s Talk <ArrowUpRight size={16} /></a>
        <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}
          aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      <AnimatePresence>
        {open && <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation"
          initial={reduced ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>{links}</motion.nav>}
      </AnimatePresence>
    </header>
  )
}

function Hero() {
  const [fallback, setFallback] = useState(false)
  const [animate, setAnimate] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => setAnimate(!preference.matches)
    preference.addEventListener('change', change)
    return () => preference.removeEventListener('change', change)
  }, [])
  const unavailable = useCallback(() => setFallback(true), [])
  return (
    <section className="hero cinematic-hero" id="home" aria-labelledby="hero-title">
      <div className="hero-light" aria-hidden="true" />
      {fallback ? <><HeroAtmosphere /><div className="fallback-orbit"><OrbitArtwork /></div></> :
        <SceneBoundary fallback={<><HeroAtmosphere /><div className="fallback-orbit"><OrbitArtwork /></div></>}>
          <Suspense fallback={<div className="scene-loading" aria-hidden="true" />}>
            <GalaxyScene onUnavailable={unavailable} animate={animate} />
          </Suspense>
        </SceneBoundary>}
      <div className="shell cinematic-content">
        <div className="hero-copy">
          <div className="hero-kicker reveal"><span className="kicker-line" /> PORTFOLIO <span className="kicker-year">/ 2026</span></div>
          <p className="hello reveal delay-1">Hello, I’m</p>
          <h1 id="hero-title" className="reveal delay-2">Vishesh <span className="name-accent">Gitte</span><span className="name-dot">.</span></h1>
          <p className="professional-title reveal delay-3">BCA Student <span>|</span> Aspiring Software Engineer <span>|</span> AI Innovator</p>
          <p className="tagline reveal delay-3">Building Skills Today. Creating the Future Tomorrow.</p>
          <div className="hero-actions reveal delay-4">
            <a className="button button-primary magnetic" href="#projects" onPointerMove={magnet} onPointerLeave={releaseMagnet}>Explore My Work <ArrowRight size={18} /></a>
            <a className="button button-secondary magnetic" href="#contact" onPointerMove={magnet} onPointerLeave={releaseMagnet}>Let’s Connect <ArrowUpRight size={18} /></a>
          </div>
        </div>
      </div>
      <div className="shell cinematic-bottom">
        <a href="#about" className="scroll-cue"><span><ArrowDown size={15} /></span> SCROLL TO EXPLORE</a>
        {!fallback && <button className="galaxy-toggle" type="button" aria-pressed={animate} onClick={() => setAnimate(!animate)}>{animate ? 'Pause galaxy' : 'Animate galaxy'}</button>}
        <span className="hero-index">FIG 01 <span>/</span> ENERGY FIELD</span>
      </div>
    </section>
  )
}

function MotionSystem() {
  const progress = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    let alive = true
    let cleanup = () => {}
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
    }
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('resize', scroll)
    update()
    if (!reduced) {
      void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
        if (!alive) return
        gsap.registerPlugin(ScrollTrigger)
        const context = gsap.context(() => {
          document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => {
            gsap.fromTo(el, { y: 20, opacity: 0.3 }, {
              y: 0, opacity: 1, duration: 0.7, ease: 'power2.out',
              scrollTrigger: { trigger: el, start: 'top 92%', once: true },
            })
          })
        })
        cleanup = () => context.revert()
      }).catch(() => { /* Content remains visible without motion. */ })
    }
    return () => {
      alive = false
      cleanup()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', scroll)
    }
  }, [reduced])
  return <div className="scroll-progress" aria-hidden="true"><div ref={progress} /></div>
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <MotionSystem /><Header />
      <main id="main-content"><Hero /><About /><Skills /><Projects /><Journey /><Contact /></main>
      <Footer />
    </>
  )
}
