import { ExternalLink } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="container">
      <SectionHeading title="Projects" intro="Tools and systems I have built alongside my operations work." />
      <div className="projects-grid">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.05} className="card project">
            <h3>{p.title}{p.link && <a href={p.link} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}><ExternalLink size={16} /></a>}</h3>
            <p>{p.description}</p>
            <div className="chips">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
