import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { skills } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" className="container">
      <SectionHeading title="Skills" intro="Platforms and areas I work with every day." />
      <div className="skills-grid">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.05} className="card">
            <h3>{g.group}</h3>
            <div className="chips">{g.items.map((s) => <span key={s} className="chip">{s}</span>)}</div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
