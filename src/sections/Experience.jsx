import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="container">
      <SectionHeading title="Experience" />
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company}>
            <Reveal>
              <h3>{job.role}</h3>
              <p className="meta">{job.company} · {job.period} · {job.place}</p>
              <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
