import React from 'react'
import Reveal from './Reveal'

const SECTIONS = [
  { n: '01', id: 'introduccion', label: 'Introducción' },
  { n: '02', id: 'objetivos', label: 'Objetivos' },
  { n: '03', id: 'evidencias', label: 'Evidencias de Aprendizaje' },
  { n: '04', id: 'reflexion', label: 'Reflexión Final' },
  { n: '05', id: 'conclusion', label: 'Conclusión' },
  { n: '06', id: 'anexos', label: 'Anexos' },
]

export default function Indice() {
  return (
    <section id="indice" className="section">
      <Reveal>
        <p className="section__eyebrow">Contenido</p>
        <h2 className="section__title">Índice</h2>
      </Reveal>

      <ol className="indice">
        {SECTIONS.map((s, i) => (
          <Reveal key={s.id} delay={i * 60}>
            <li>
              <a href={`#${s.id}`} className="indice__item">
                <span className="indice__number">{s.n}</span>
                <span className="indice__label">{s.label}</span>
                <span className="indice__arrow" aria-hidden="true">→</span>
              </a>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
