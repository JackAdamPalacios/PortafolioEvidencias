import React from 'react'
import { config } from '../data/config'

export default function Footer() {
  const { github, linkedin, email } = config.socials

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <p className="footer__title">{config.studentName}</p>
          <p className="footer__subtitle">
            {config.career} — {config.institution}
          </p>
        </div>

        {(github || linkedin || email) && (
          <div className="footer__links">
            {github && <a href={github} target="_blank" rel="noreferrer">GitHub</a>}
            {linkedin && <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {email && <a href={`mailto:${email}`}>{email}</a>}
          </div>
        )}
      </div>
      <p className="footer__copy">
        {config.courseName} · {config.date}
      </p>
    </footer>
  )
}
