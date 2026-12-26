import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, BrainCircuit, Check, ChevronDown, Copy,
  Code2, Compass, Container, Database, Github, GitBranch,
  Layers3, Lightbulb, Linkedin, Mail, ShieldCheck, Sparkles, Target, Users,
  type LucideIcon,
} from 'lucide-react'

export const social = {
  github: 'https://github.com/visheshgitte10-lab',
  linkedin: 'https://www.linkedin.com/in/vishesh-gitte-51bb63381',
}
export const email = 'visheshgitte10@gmail.com'

export function Heading({ number, label, title, description }: {
  number: string; label: string; title: string; description?: string
}) {
  return (
    <div className="section-heading" data-reveal>
      <div className="section-label"><span>{number}</span><i />{label}</div>
      <h2>{title}<span className="accent">.</span></h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="shell about-grid">
        <div data-reveal>
          <Heading number="01" label="ABOUT ME" title="A builder in the making" />
          <div className="about-text">
            <p>I am a Bachelor of Computer Applications student passionate about software development, artificial intelligence, emerging technologies, and innovation.</p>
            <p>I enjoy exploring how technology can solve real-world problems and building solutions that combine creativity with engineering.</p>
            <p>My journey is driven by discipline, curiosity, continuous learning, and the ambition to create meaningful technology.</p>
            <p>I aspire to become a skilled software engineer, explore AI-driven innovation, pursue advanced education internationally, and eventually build technology-driven businesses.</p>
          </div>
        </div>
        <aside className="philosophy-panel" data-reveal>
          <div className="panel-top"><span className="icon-box"><Compass size={23} /></span><span className="panel-tag">PERSONAL PHILOSOPHY</span></div>
          <img className="philosophy-art" src={`${import.meta.env.BASE_URL}art/prism.svg`} alt="" loading="lazy" />
          <p>Dream Big.<br />Learn Relentlessly.<br /><em>Build Fearlessly.</em></p>
        </aside>
      </div>
    </section>
  )
}

type Skill = { name: string; category: string; icon?: LucideIcon; symbol?: string }
const categories = ['All', 'Programming', 'Web', 'Databases', 'Tools', 'Emerging', 'Strengths']
const skills: Skill[] = [
  ...['Python', 'C', 'C++', 'Java', 'JavaScript'].map((name, i) => ({ name, category: 'Programming', symbol: ['Py', 'C', 'C++', 'Ja', 'JS'][i] })),
  { name: 'HTML', category: 'Web', icon: Code2 }, { name: 'CSS', category: 'Web', icon: Layers3 },
  { name: 'React', category: 'Web', icon: Sparkles }, { name: 'MySQL', category: 'Databases', icon: Database },
  { name: 'Git', category: 'Tools', icon: GitBranch }, { name: 'GitHub', category: 'Tools', icon: Github },
  { name: 'Docker', category: 'Tools', icon: Container }, { name: 'Artificial Intelligence', category: 'Emerging', icon: BrainCircuit },
  { name: 'Machine Learning', category: 'Emerging', icon: Sparkles },
  { name: 'Problem Solving', category: 'Strengths', icon: Target }, { name: 'Discipline', category: 'Strengths', icon: ShieldCheck },
  { name: 'Leadership', category: 'Strengths', icon: Compass }, { name: 'Teamwork', category: 'Strengths', icon: Users },
  { name: 'Creativity', category: 'Strengths', icon: Lightbulb }, { name: 'Continuous Learning', category: 'Strengths', icon: BookOpen },
]

export function Skills() {
  const [filter, setFilter] = useState('All')
  const reduced = useReducedMotion()
  return (
    <section id="skills" className="section skills-section">
      <div className="shell">
        <div className="illustrated-heading">
          <Heading number="02" label="SKILLS" title="Skills & strengths" description="A growing toolkit and the personal strengths behind my learning." />
          <img className="heading-art" src={`${import.meta.env.BASE_URL}art/circuits.svg`} alt="" loading="lazy" />
        </div>
        <div className="filter-list" aria-label="Filter skills">
          {categories.map(category => <button key={category} type="button" aria-pressed={filter === category}
            className={filter === category ? 'selected' : ''} onClick={() => setFilter(category)}>{category}</button>)}
        </div>
        <div className="skill-showcase">
          <AnimatePresence mode="popLayout" initial={false}>
            {skills.filter(skill => filter === 'All' || skill.category === filter).map(({ name, category, icon: Icon, symbol }) => (
              <motion.div key={name} className="showcase-skill" layout={!reduced}
                initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
                whileHover={reduced ? undefined : { y: -3, rotateX: 3, rotateY: -3, rotate: -0.5 }}>
                <span className="skill-icon">{Icon ? <Icon size={21} /> : <b>{symbol}</b>}</span>
                <span><strong>{name}</strong><small>{category}{category === 'Strengths' ? '' : ' · Learning'}</small></span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function MapVisual() {
  return (
    <div className="map-visual" aria-hidden="true">
      <svg viewBox="0 0 480 310" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="map-grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#6b59a2" strokeOpacity=".22" /></pattern>
          <radialGradient id="map-light"><stop stopColor="#693be7" stopOpacity=".35" /><stop offset="1" stopColor="#100d21" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="480" height="310" fill="#100e20" /><rect width="480" height="310" fill="url(#map-grid)" />
        <ellipse cx="260" cy="155" rx="220" ry="150" fill="url(#map-light)" />
        {Array.from({ length: 23 }, (_, i) => {
          const points = Array.from({ length: 121 }, (_, j) => {
            const a = j / 120 * Math.PI * 2
            const r = 24 + i * 7
            const ripple = 1 + .16 * Math.sin(a * 3 + i * .08) + .1 * Math.cos(a * 5 - .5)
            return [250 + Math.cos(a) * r * ripple * 1.45, 154 + Math.sin(a) * r * ripple * .72]
          })
          return <path key={i} d={points.map(([x, y], j) => `${j ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z'} fill="none" stroke={i % 4 ? '#7956d5' : '#ae8cff'} strokeOpacity={.3 + (23 - i) / 65} strokeWidth=".9" />
        })}
        <g className="map-pulse" fill="none" stroke="#c2a3ff"><circle cx="265" cy="145" r="17" /><circle cx="265" cy="145" r="7" /></g>
        <circle cx="265" cy="145" r="3" fill="#e6d5ff" />
      </svg>
      <span className="map-label">GEOSPATIAL STUDY / 01</span>
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="shell">
        <Heading number="03" label="PROJECTS" title="Project spotlight" description="An exploration of technology for real-world challenges." />
        <article className="project-card" data-reveal>
          <MapVisual />
          <div className="project-copy">
            <span className="status-pill"><i /> Concept</span>
            <h3>DisasterLens AI</h3>
            <p className="project-subtitle">AI-powered disaster intelligence, risk analysis & emergency response coordination</p>
            <p>A technology-driven platform exploring the use of artificial intelligence, data analysis, geospatial visualization, and intelligent information systems to support disaster monitoring and emergency response.</p>
            <div className="tag-list">{['AI', 'Data analysis', 'Geospatial visualization', 'Risk analysis'].map(tag => <span key={tag}>{tag}</span>)}</div>
            <a className="button button-secondary" href={social.github} target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub profile <ArrowUpRight size={16} /></a>
            <details className="project-details">
              <summary>Project details <ChevronDown size={16} /></summary>
              <p>The concept brings risk analysis, geospatial monitoring and emergency response coordination into a shared view. Implementation and a live demo are still to be confirmed.</p>
            </details>
          </div>
        </article>
      </div>
    </section>
  )
}

const milestones = [
  ['Bachelor of Computer Applications', 'Studying computer applications and developing a foundation in computing.'],
  ['Software Development Learning', 'Building programming and web development skills through practice.'],
  ['AI and Emerging Technologies', 'Exploring how intelligent systems can address practical problems.'],
  ['Building Practical Projects', 'Applying new skills to meaningful software ideas.'],
  ['International Higher Education', 'Aspiring to pursue advanced education internationally.'],
  ['Technology Entrepreneurship', 'A long-term ambition to build a technology-driven business.'],
]

export function Journey() {
  const [open, setOpen] = useState<number | null>(0)
  const reduced = useReducedMotion()
  return (
    <section id="journey" className="section journey-section">
      <div className="shell">
        <div className="illustrated-heading">
          <Heading number="04" label="JOURNEY" title="Learning & ambition" description="A direction for my journey, from current studies to future aspirations." />
          <img className="heading-art" src={`${import.meta.env.BASE_URL}art/journey.svg`} alt="" loading="lazy" />
        </div>
        <div className="timeline">
          {milestones.map(([title, description], i) => (
            <div className="timeline-item" key={title} data-reveal>
              <span className="timeline-dot" />
              <button type="button" aria-expanded={open === i} aria-controls={`milestone-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                <span><small>{i < 3 ? 'Learning' : 'Aspiration'} / 0{i + 1}</small><strong>{title}</strong></span>
                <ChevronDown className={open === i ? 'rotated' : ''} size={20} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && <motion.div id={`milestone-${i}`} initial={reduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="timeline-detail"><p>{description}</p></motion.div>}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const [copyStatus, setCopyStatus] = useState('')
  const [draftReady, setDraftReady] = useState(false)
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('Email copied.')
    } catch {
      setCopyStatus('Please select and copy the email address above.')
    }
  }
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio message from ${String(data.get('name')).trim()}`)
    const body = encodeURIComponent(`Name: ${String(data.get('name')).trim()}\nEmail: ${String(data.get('email')).trim()}\n\n${String(data.get('message')).trim()}`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
    setDraftReady(true)
  }
  return (
    <section id="contact" className="section contact-section">
      <div className="shell contact-grid">
        <div>
          <Heading number="05" label="CONTACT" title="Let’s build something extraordinary" />
          <p className="contact-description">I’m always interested in learning, exploring new technologies, collaborating on meaningful projects, and connecting with people who share a passion for innovation.</p>
          <div className="social-links">
            <a className="social-link" href={social.github} target="_blank" rel="noopener noreferrer"><Github size={19} /> GitHub profile <ArrowUpRight size={16} /></a>
            <a className="social-link" href={social.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={19} /> LinkedIn profile <ArrowUpRight size={16} /></a>
          </div>
          <div className="email-actions">
            <a className="email-link" href={`mailto:${email}`}><Mail size={18} /> {email}</a>
            <button type="button" className="copy-email" onClick={copyEmail} aria-label="Copy email address"><Copy size={16} /> Copy</button>
          </div>
          <p className="form-note" role="status">{copyStatus}</p>
        </div>
        <form className="contact-form" onSubmit={prepare} onChange={() => setDraftReady(false)}>
          <h3>Send a message</h3>
          <label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" required maxLength={100} placeholder="Your name" />
          <label htmlFor="contact-email">Your email</label><input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
          <label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" required maxLength={3000} rows={4} placeholder="Write your message..." />
          <button className="button button-primary" type="submit">Open email draft <ArrowRight size={18} /></button>
          <p className="form-note" role="status">{draftReady ? <><Check size={15} /> Review and send the draft in your email app.</> : 'Opens your email app with your message prepared.'}</p>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-line" />
      <div className="shell footer-inner">
        <div><p>Designed with passion. Built with ambition.</p><small>© 2026 Vishesh Gitte</small></div>
        <div className="footer-socials">
          <a href={social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={19} /></a>
          <a href={social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
          <a href="#home" aria-label="Back to top"><ArrowDown className="up-arrow" size={19} /></a>
        </div>
      </div>
    </footer>
  )
}
