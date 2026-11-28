import { useState } from 'react'
import { profile } from '../data/siteData.js'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  // useState remembers whether the mobile menu is open.
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a
          href="#top"
          className="navbar__logo"
          aria-label={`${profile.fullName} - back to top`}
          onClick={() => setOpen(false)}
        >
          <img src={profile.logo} alt="" height="48" />
        </a>

        <button
          className="navbar__toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="nav-links"
          className={`navbar__links ${open ? 'is-open' : ''}`}
          aria-label="Main"
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
