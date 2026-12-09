import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import useActiveSection from '../hooks/useActiveSection'
import { navLinks } from '../utils/nav'
import { site } from '../data/site'

const ids = navLinks.map((l) => l.id)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)
  return (
    <nav className="navbar">
      <a href="#top" className="brand">{site.name}</a>
      <button className="menu-btn" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <ul className={open ? 'open' : ''}>
        {navLinks.map((l) => (
          <li key={l.id}>
            <a href={`#${l.id}`} className={active === l.id ? 'active' : ''} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
