import { motion } from 'framer-motion'
import { Download, Mail } from 'lucide-react'
import portrait from '../assets/images/portrait.webp'
import { site } from '../data/site'

export default function Hero() {
  return (
    <section id="top" className="hero container">
      <motion.div className="hero-text" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className="hero-role">{site.role}</p>
        <h1>{site.headline}</h1>
        <p className="hero-sub">Hi, I'm {site.name}. I keep networks, access and applications secure for a telecom serving millions of users.</p>
        <div className="actions">
          <a className="btn primary" href="#contact"><Mail size={18} /> Get in touch</a>
          <a className="btn" href={site.cv} download><Download size={18} /> Download CV</a>
        </div>
      </motion.div>
      <motion.figure className="hero-photo" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.15 }}>
        <img src={portrait} alt={`Portrait of ${site.name}`} width="550" height="550" />
      </motion.figure>
    </section>
  )
}
