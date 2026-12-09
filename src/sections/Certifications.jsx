import { ShieldCheck, GraduationCap } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { certifications, education } from '../data/certifications'

export default function Certifications() {
  return (
    <section id="certifications" className="container">
      <SectionHeading title="Certifications and education" />
      <div className="cert-grid">
        {certifications.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.04} className="card cert">
            <ShieldCheck size={22} />
            <div><h3>{c.name}</h3><p>{c.issuer}</p></div>
          </Reveal>
        ))}
        <Reveal className="card cert">
          <GraduationCap size={22} />
          <div><h3>{education.degree}</h3><p>{education.school}, {education.period}</p></div>
        </Reveal>
      </div>
    </section>
  )
}
