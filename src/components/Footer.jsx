import { Link } from 'react-router'
import { CORREO, ENLACES } from '../data/perfil.js'

const ANIO = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-dentro">
        <p className="footer-cta">
          ¿Hablamos? <Link to="/contacto">Escríbeme →</Link>
        </p>
        <div className="footer-pie">
          <span>© {ANIO} Hugo Carrasco Alonso · Mallorca</span>
          <span className="footer-enlaces">
            <a href={`mailto:${CORREO}`}>{CORREO}</a>
            <a href={ENLACES.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={ENLACES.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
