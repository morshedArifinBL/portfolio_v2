import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { site } from '../data/site'

export default function About() {
  return (
    <section id="about" className="container">
      <SectionHeading title="About me" />
      <div className="about-grid">
        <Reveal className="about-text">{site.about.map((p) => <p key={p}>{p}</p>)}</Reveal>
        <Reveal className="stats" delay={0.1}>
          {site.stats.map((s) => (
            <div key={s.label} className="stat"><strong>{s.value}</strong><span>{s.label}</span></div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
