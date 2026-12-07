import React from 'react'
import { config } from '../data/config'

export default function Hero() {
  return (
    <section id="portada" className="hero">
      <div className="hero__blobs" aria-hidden="true">
        <span className="hero__blob hero__blob--a" />
        <span className="hero__blob hero__blob--b" />
        <span className="hero__blob hero__blob--c" />
      </div>

      <div className="hero__content">
        <div className="hero__logos">
          <img
            src={config.logos.left}
            alt={config.logos.leftAlt}
            className="hero__logo"
          />
          <img
            src={config.logos.right}
            alt={config.logos.rightAlt}
            className="hero__logo"
          />
        </div>

        <div className="hero__badge">
          <span className="hero__badge-text">{config.institution}</span>
        </div>

        <h1 className="hero__title">{config.portfolioTitle}</h1>
        <p className="hero__subtitle">Curso: {config.courseName}</p>

        <div className="hero__meta">
          <div className="hero__meta-item">
            <span className="hero__meta-label">Estudiante</span>
            <span className="hero__meta-value">{config.studentName}</span>
          </div>
          <div className="hero__meta-item">
            <span className="hero__meta-label">Profesor(a)</span>
            <span className="hero__meta-value">{config.teacherName}</span>
          </div>
          <div className="hero__meta-item">
            <span className="hero__meta-label">Carrera</span>
            <span className="hero__meta-value">{config.career}</span>
          </div>
          <div className="hero__meta-item">
            <span className="hero__meta-label">Periodo</span>
            <span className="hero__meta-value">{config.period}</span>
          </div>
          <div className="hero__meta-item">
            <span className="hero__meta-label">Fecha</span>
            <span className="hero__meta-value">{config.date}</span>
          </div>
        </div>

        <a href="#indice" className="hero__cta">
          Explorar portafolio
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  )
}