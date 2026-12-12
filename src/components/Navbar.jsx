import { useState } from 'react'

const ENLACES = [
  { id: 'inicio', texto: 'Inicio' },
  { id: 'proyectos', texto: 'Proyectos' },
  { id: 'contacto', texto: 'Contacto' },
  { id: 'newsletter', texto: 'Newsletter' },
]

export default function Navbar({ paginaActual, onNavegar }) {
  // useState: menú abierto o cerrado en móvil.
  const [menuAbierto, setMenuAbierto] = useState(false)

  function irA(id) {
    onNavegar(id)
    setMenuAbierto(false)
  }

  return (
    <header className="navbar">
      <button type="button" className="logo" onClick={() => irA('inicio')}>
        <span className="prompt">hugo@portafoli</span>:~$
      </button>

      <button
        type="button"
        className="boton-menu"
        aria-label="Abrir menú"
        aria-expanded={menuAbierto}
        onClick={() => setMenuAbierto(!menuAbierto)}
      >
        ☰
      </button>

      <nav className={menuAbierto ? 'menu abierto' : 'menu'}>
        <ul>
          {ENLACES.map((enlace) => (
            <li key={enlace.id}>
              <button
                type="button"
                className={paginaActual === enlace.id ? 'enlace activo' : 'enlace'}
                onClick={() => irA(enlace.id)}
              >
                {enlace.texto}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
