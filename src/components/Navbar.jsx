import React, { useEffect, useState } from 'react'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { config } from '../data/config'

const LINKS = [
  { id: 'portada', label: 'Portada' },
  { id: 'indice', label: 'Índice' },
  { id: 'introduccion', label: 'Introducción' },
  { id: 'objetivos', label: 'Objetivos' },
  { id: 'evidencias', label: 'Evidencias' },
  { id: 'reflexion', label: 'Reflexión Final' },
  { id: 'conclusion', label: 'Conclusión' },
  { id: 'anexos', label: 'Anexos' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const activeId = useScrollSpy(LINKS.map((l) => l.id))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => setOpen(false)

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#portada" className="navbar__brand">
          <span className="navbar__brand-icon" aria-hidden="true">☁️</span>
          <span>{config.portfolioTitle}</span>
        </a>

        <nav className={`navbar__links ${open ? 'navbar__links--open' : ''}`}>
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={handleLinkClick}
              className={activeId === link.id ? 'navbar__link navbar__link--active' : 'navbar__link'}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          className="navbar__toggle"
          aria-label="Abrir menú"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
