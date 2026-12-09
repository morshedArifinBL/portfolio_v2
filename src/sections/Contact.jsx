import { Mail, Phone, MapPin, ExternalLink, Download } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { site } from '../data/site'

const items = [
  { icon: Mail, label: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: site.phone, href: `tel:${site.phone}` },
  { icon: ExternalLink, label: 'LinkedIn profile', href: site.linkedin },
  { icon: MapPin, label: site.location },
]

export default function Contact() {
  return (
    <section id="contact" className="container">
      <SectionHeading title="Contact" intro="Open to conversations about network security, operations and infrastructure." />
      <Reveal className="contact-grid">
        {items.map(({ icon: Icon, label, href }) => {
          const Tag = href ? 'a' : 'div'
          return (
            <Tag key={label} className="card contact-item" {...(href ? { href, target: href.startsWith('http') ? '_blank' : undefined, rel: 'noreferrer' } : {})}>
              <Icon size={20} /> <span>{label}</span>
            </Tag>
          )
        })}
      </Reveal>
      <a className="btn primary" href={site.cv} download><Download size={18} /> Download CV</a>
    </section>
  )
}
