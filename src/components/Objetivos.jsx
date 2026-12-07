import React from 'react'
import Reveal from './Reveal'

const ESPECIFICOS = [
  'Identificar los modelos de servicio en la nube (IaaS, PaaS, SaaS) y los principales proveedores del mercado.',
  'Conocer diferentes plataformas de nube y sus servicios, evaluando sus características y casos de uso.',
  'Crear Maquinas Virtuales y contenedores en plataformas de nube, aplicando buenas prácticas de configuración y seguridad.',
  'Desplegar aplicaciones web en plataformas de hosting en la nube, aplicando buenas prácticas de despliegue continuo.',
  'Entender la arquitectura de aplicaciones en la nube y cómo diseñar soluciones escalables y resilientes.',
]

export default function Objetivos() {
  return (
    <section id="objetivos" className="section">
      <Reveal>
        <p className="section__eyebrow">02</p>
        <h2 className="section__title">Objetivos</h2>
      </Reveal>

      <div className="objetivos-grid">
        <Reveal delay={60}>
          <div className="objetivo-card objetivo-card--general">
            <h3>Objetivo general</h3>
            <p>
              Comprender los fundamentos, modelos de servicio y herramientas del
              cómputo en la nube, aplicando este conocimiento para diseñar,
              desarrollar, desplegar y administrar aplicaciones web modernas en
              plataformas de nube.
            </p>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="objetivo-card">
            <h3>Objetivos específicos</h3>
            <ul className="objetivo-list">
              {ESPECIFICOS.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
