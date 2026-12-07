import React from 'react'
import Reveal from './Reveal'

export default function ReflexionFinal() {
  return (
    <section id="reflexion" className="section">
      <Reveal>
        <p className="section__eyebrow">04</p>
        <h2 className="section__title">Reflexión Final</h2>
      </Reveal>

      <div className="reflexion-grid">
        <Reveal delay={60}>
          <div className="reflexion-card">
            <h3>Lo aprendido</h3>
            {/* ✏️ EDITA: resume en 1-2 párrafos lo más importante que aprendiste en el curso */}
            <p>
              A lo largo del curso comprendí cómo los distintos modelos de servicio
              en la nube (IaaS, PaaS, SaaS) resuelven problemas reales de
              infraestructura, y cómo aplicarlos al desarrollar, conectar y
              desplegar aplicaciones web completas, desde el frontend hasta la base
              de datos.
            </p>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="reflexion-card">
            <h3>Fortalezas y áreas de oportunidad</h3>
            {/* ✏️ EDITA: sé honesto/a sobre lo que se te facilitó y lo que quieres reforzar */}
            <p>
              Identifico como fortaleza la rapidez para construir interfaces con
              React y conectar servicios de backend en la nube. Como área de
              oportunidad, busco profundizar en temas de seguridad, escalabilidad y
              administración de infraestructura como código.
            </p>
          </div>
        </Reveal>

        <Reveal delay={220}>
          <div className="reflexion-card">
            <h3>Aplicación futura</h3>
            {/* ✏️ EDITA: cómo planeas usar lo aprendido más adelante */}
            <p>
              Planeo seguir aplicando estos conocimientos en proyectos personales y
              profesionales que requieran desplegar soluciones escalables en la
              nube, así como en futuras competencias o prácticas relacionadas con
              el desarrollo de software.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
