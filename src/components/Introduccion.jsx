import React from 'react'
import { config } from '../data/config'
import Reveal from './Reveal'

export default function Introduccion() {
  return (
    <section id="introduccion" className="section section--alt">
      <Reveal>
        <p className="section__eyebrow">01</p>
        <h2 className="section__title">Introducción</h2>
      </Reveal>

      <Reveal delay={80}>
        <div className="prose">
          <p>
            Este portafolio de evidencias documenta el trabajo, los proyectos y los
            aprendizajes obtenidos a lo largo del curso de <strong>{config.courseName}</strong>,
            impartido en {config.institution}. Reúne actividades, investigaciones y
            proyectos aplicados que muestran el proceso de comprensión de los
            fundamentos del cómputo en la nube, así como su aplicación práctica en
            productos reales.
          </p>
          <p>
            A lo largo del curso se documentan tanto ejercicios y prácticas
            individuales como proyectos integradores desarrollados en equipo,
            desplegados en plataformas de hosting en la nube y conectados a
            servicios reales de backend.
          </p>
          <p>
            El enfoque de este portafolio es principalmente práctico: cada evidencia
            incluye una breve descripción, los resultados obtenidos y una reflexión
            personal sobre cómo esa actividad contribuyó al desarrollo de
            competencias en el diseño, desarrollo y despliegue de aplicaciones en la
            nube.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
