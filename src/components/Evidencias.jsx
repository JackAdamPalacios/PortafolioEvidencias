import React from 'react'
import { unidades } from '../data/evidencias'
import EvidenceCard from './EvidenceCard'
import Reveal from './Reveal'

export default function Evidencias() {
  return (
    <section id="evidencias" className="section section--alt">
      <Reveal>
        <p className="section__eyebrow">03</p>
        <h2 className="section__title">Evidencias de Aprendizaje</h2>
        <p className="section__lead">
          Actividades organizadas por unidad. Cada tarjeta incluye descripción,
          resultados y una reflexión personal — da clic en "Ver resultados y
          reflexión" para desplegar el detalle.
        </p>
      </Reveal>

      {unidades.map((unidad) => (
        <div className="unidad" key={unidad.id} id={unidad.id}>
          <Reveal>
            <div className="unidad__header">
              <span className="unidad__number">Unidad {unidad.numero}</span>
              <h3 className="unidad__title">{unidad.nombre}</h3>
            </div>
          </Reveal>

          {unidad.evidencias.length > 0 && (
            <Reveal delay={60}>
              <ul className="unidad__index">
                {unidad.evidencias.map((ev, i) => (
                  <li key={ev.id}>
                    <a href={`#${ev.id}`}>
                      <span>{String(i + 1).padStart(2, '0')}</span>
                      {ev.title}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <div className="evidence-grid">
            {unidad.evidencias.map((ev, i) => (
              <EvidenceCard evidencia={ev} index={i} key={ev.id} />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
