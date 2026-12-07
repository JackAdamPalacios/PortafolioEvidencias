import React from 'react'
import { config } from '../data/config'
import Reveal from './Reveal'

export default function Conclusion() {
  return (
    <section id="conclusion" className="section section--alt">
      <Reveal>
        <p className="section__eyebrow">05</p>
        <h2 className="section__title">Conclusión</h2>
      </Reveal>

      <Reveal delay={80}>
        <div className="prose prose--center">
          {/* ✏️ EDITA: escribe tu declaración final sobre la importancia del portafolio */}
          <p>
            Construir este portafolio de evidencias a lo largo del curso de{' '}
            {config.courseName} me permitió organizar y dar sentido a cada
            actividad realizada, no solo como una tarea aislada, sino como parte de
            un proceso continuo de aprendizaje. Documentar resultados y reflexionar
            sobre ellos reforzó los conocimientos adquiridos y me dio una visión más
            clara de cómo aplicar el cómputo en la nube en proyectos reales.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
