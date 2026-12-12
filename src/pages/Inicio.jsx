import { useState, useEffect } from 'react'

const ROLES = ['Técnico de sistemas', 'Administrador de redes', 'Futuro técnico de ciberseguridad']

const HABILIDADES = {
  sistemas: ['Windows Server', 'Linux (Ubuntu)', 'Active Directory', 'Bash y PowerShell'],
  redes: ['TCP/IP y subnetting', 'SSH y túneles', 'Apache y Tomcat', 'OpenLDAP'],
  seguridad: ['Nmap', 'Wireshark', 'Copias con Restic', 'RAID con mdadm'],
  devops: ['Docker', 'Git y GitHub', 'GitLab', 'Node.js y React'],
}

export default function Inicio({ onNavegar }) {
  // useState: texto que se va "escribiendo" y qué rol toca.
  const [texto, setTexto] = useState('')
  const [indiceRol, setIndiceRol] = useState(0)
  // useState: pestaña de habilidades seleccionada.
  const [categoria, setCategoria] = useState('sistemas')

  // useEffect: efecto de máquina de escribir. Cada 90 ms añade una letra;
  // cuando la frase está completa espera y pasa al siguiente rol.
  // El return limpia el temporizador para no dejar intervalos colgando.
  useEffect(() => {
    const rol = ROLES[indiceRol]
    if (texto === rol) {
      const pausa = setTimeout(() => {
        setTexto('')
        setIndiceRol((indiceRol + 1) % ROLES.length)
      }, 1800)
      return () => clearTimeout(pausa)
    }
    const tecla = setTimeout(() => {
      setTexto(rol.slice(0, texto.length + 1))
    }, 90)
    return () => clearTimeout(tecla)
  }, [texto, indiceRol])

  return (
    <>
      <section className="hero">
        <p className="saludo">Hola, soy</p>
        <h1>Hugo Carrasco Alonso</h1>
        <p className="maquina">
          &gt; {texto}
          <span className="cursor">_</span>
        </p>
        <p className="intro">
          Estudiante de 2º de ASIX (Administración de Sistemas Informáticos en Red) en el IES Emili
          Darder. Me gusta montar servidores, entender cómo viaja cada paquete por la red y, sobre
          todo, aprender a protegerlos. Formo parte del equipo de DigitalEvolution S.A.
        </p>
        <div className="botones">
          <button type="button" className="boton" onClick={() => onNavegar('proyectos')}>
            Ver mis proyectos
          </button>
          <button type="button" className="boton secundario" onClick={() => onNavegar('contacto')}>
            Contactar
          </button>
        </div>
      </section>

      <section className="seccion">
        <h2>Habilidades</h2>
        <div className="pestanas" role="tablist">
          {Object.keys(HABILIDADES).map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={categoria === cat}
              className={categoria === cat ? 'pestana activa' : 'pestana'}
              onClick={() => setCategoria(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <ul className="lista-habilidades">
          {HABILIDADES[categoria].map((habilidad) => (
            <li key={habilidad}>{habilidad}</li>
          ))}
        </ul>
      </section>

      <section className="seccion datos">
        <div className="dato">
          <strong>2024 - 2027</strong>
          <span>CFGS ASIX</span>
        </div>
        <div className="dato">
          <strong>B2</strong>
          <span>Inglés (Cambridge First)</span>
        </div>
        <div className="dato">
          <strong>3</strong>
          <span>Idiomas con clientes</span>
        </div>
      </section>
    </>
  )
}
