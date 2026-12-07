import React from 'react'
import { config } from '../data/config'
import Reveal from './Reveal'

// ✏️ EDITA: agrega, quita o modifica los anexos según lo que tengas
// (certificados, fotografías, referencias, bibliografía, etc.)
const ANEXOS = [
  {
    icon: '📜',
    title: 'Certificados',
    description: 'Agrega aquí enlaces o menciones a certificados relacionados con el curso.',
  },
  {
    icon: '📷',
    title: 'Fotografías',
    description: 'Coloca capturas o fotografías adicionales que respalden tus evidencias.',
  },
  {
    icon: '📚',
    title: 'Referencias y bibliografía',
    description: 'Lista las fuentes, documentación o materiales consultados durante el curso.',
  },
]

export default function Anexos() {
  return (
    <section id="anexos" className="section">
      <Reveal>
        <p className="section__eyebrow">06</p>
        <h2 className="section__title">Anexos</h2>
        <p className="section__lead">Material adicional que respalda las evidencias presentadas.</p>
      </Reveal>

      <div className="anexos-grid">
        {ANEXOS.map((a, i) => (
          <Reveal delay={i * 80} key={a.title}>
            <div className="anexo-card">
              <span className="anexo-card__icon" aria-hidden="true">{a.icon}</span>
              <h3>{a.title}</h3>
              <p>{a.description}</p>
            </div>
          </Reveal>
        ))}

        {config.videoUrl && (
          <Reveal delay={ANEXOS.length * 80}>
            <a href={config.videoUrl} target="_blank" rel="noreferrer" className="anexo-card anexo-card--video">
              <span className="anexo-card__icon" aria-hidden="true">🎬</span>
              <h3>Video de presentación</h3>
              <p>Ver el video del portafolio ↗</p>
            </a>
          </Reveal>
        )}
      </div>
    </section>
  )
}
