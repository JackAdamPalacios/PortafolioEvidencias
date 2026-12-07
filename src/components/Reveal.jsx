import React from 'react'
import { useReveal } from '../hooks/useReveal'

// Envoltura reutilizable: hace que cualquier bloque aparezca con
// una animación suave al entrar en pantalla.
export default function Reveal({ children, delay = 0, className = '' }) {
  const [ref, visible] = useReveal()

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'reveal--visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
