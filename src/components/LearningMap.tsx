import { BookOpen, Boxes, Code2, Database, Layers3, Sparkles, Wrench } from 'lucide-react'

const nodes = [
  { name: 'Programming', icon: Code2, x: 90, y: 35 },
  { name: 'Web', icon: Layers3, x: 300, y: 35 },
  { name: 'Databases', icon: Database, x: 510, y: 35 },
  { name: 'Tools', icon: Wrench, x: 90, y: 175 },
  { name: 'Emerging', icon: Sparkles, x: 300, y: 175 },
  { name: 'Strengths', icon: BookOpen, x: 510, y: 175 },
]

export function LearningMap({ selected, onSelect }: { selected: string; onSelect: (name: string) => void }) {
  return (
    <div className="learning-map" data-reveal>
      <div className="map-heading"><span><Boxes size={16} /> Learning map</span><small>Select an area to explore</small></div>
      <div className="learning-map-graph" role="group" aria-label="Filter skills by learning area">
        <svg className="learning-map-lines" viewBox="0 0 600 210" preserveAspectRatio="none" aria-hidden="true">
          {nodes.map(({ name, x, y }) => <path key={name} className={selected === name ? 'current' : ''}
            d={`M300 105 C${x} 105 ${x} 105 ${x} ${y}`} />)}
        </svg>
        <button type="button" className={`map-hub ${selected === 'All' ? 'selected' : ''}`} aria-pressed={selected === 'All'} onClick={() => onSelect('All')}>All skills</button>
        {nodes.map(({ name, icon: Icon, x, y }) => <button key={name} type="button"
          className={`map-node ${selected === name ? 'selected' : ''}`} style={{ left: `${x / 6}%`, top: `${y / 2.1}%` }}
          aria-pressed={selected === name} onClick={() => onSelect(name)}><Icon size={16} />{name}</button>)}
      </div>
    </div>
  )
}
