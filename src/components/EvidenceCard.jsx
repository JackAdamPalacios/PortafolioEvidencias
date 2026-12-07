import React, { useState } from 'react'
import Reveal from './Reveal'

export default function EvidenceCard({ evidencia, index }) {
  const [expanded, setExpanded] = useState(false)
  const {
    title,
    date,
    description,
    resultados,
    reflexion,
    link,
    archivo,
    tags = [],
    isPlaceholder,
    id,
  } = evidencia

  return (
    <Reveal delay={(index % 3) * 90}>
      <article
        id={id}
        className={`evidence-card ${isPlaceholder ? 'evidence-card--placeholder' : ''}`}
      >
        <div className="evidence-card__pdf">
          <span className="evidence-card__pdf-icon" aria-hidden="true">📄</span>
          {archivo ? (
            <a
              href={archivo}
              target="_blank"
              rel="noreferrer"
              className="evidence-card__pdf-button"
            >
              Ver PDF ↗
            </a>
          ) : (
            <p className="evidence-card__pdf-empty">
              Agrega tu PDF en /public/evidencias y enlázalo en el campo "archivo"
            </p>
          )}
          {isPlaceholder && (
            <span className="evidence-card__pill">✏️ Personaliza esta evidencia</span>
          )}
        </div>

        <div className="evidence-card__body">
          <span className="evidence-card__date">{date}</span>
          <h3 className="evidence-card__title">{title}</h3>
          <p className="evidence-card__description">{description}</p>

          {tags.length > 0 && (
            <div className="evidence-card__tags">
              {tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          )}

          <button
            type="button"
            className="evidence-card__toggle"
            onClick={() => setExpanded((e) => !e)}
            aria-expanded={expanded}
          >
            {expanded ? 'Ver menos' : 'Ver resultados y reflexión'}
            <span aria-hidden="true">{expanded ? '−' : '+'}</span>
          </button>

          {expanded && (
            <div className="evidence-card__details">
              <div>
                <h4>Resultados</h4>
                <p>{resultados}</p>
              </div>
              <div>
                <h4>Reflexión personal</h4>
                <p>{reflexion}</p>
              </div>
              {link && (
                <a href={link} target="_blank" rel="noreferrer" className="evidence-card__link">
                  Ver proyecto ↗
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  )
}
