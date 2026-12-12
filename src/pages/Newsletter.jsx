import { useState, useEffect } from 'react'
import { useImmer } from 'use-immer'

const TEMAS = ['Ciberseguridad', 'Linux', 'Redes', 'Docker', 'Desarrollo web']

const EDICIONES = [
  {
    id: 'dic-2026',
    mes: 'Diciembre 2026',
    titulo: 'Copias de seguridad que de verdad funcionan',
    resumen: 'La regla 3-2-1, por qué un RAID no es una copia y cómo restaurar un fichero con Restic en dos minutos.',
  },
  {
    id: 'nov-2026',
    mes: 'Noviembre 2026',
    titulo: 'Docker en la red local con macvlan',
    resumen: 'Cómo dar a cada contenedor su propia IP en la LAN y cuándo conviene hacerlo frente a una red bridge.',
  },
  {
    id: 'oct-2026',
    mes: 'Octubre 2026',
    titulo: 'Escanear tu red con Nmap',
    resumen: 'Descubrir equipos y puertos abiertos en tu propia red, y qué significa cada resultado.',
  },
]

const SUSCRIPTOR_VACIO = { nombre: '', email: '', temas: [] }

function cargarSuscripcion() {
  const guardado = localStorage.getItem('suscripcion')
  return guardado ? JSON.parse(guardado) : null
}

export default function Newsletter() {
  // useImmer: datos del formulario, con un array de temas que se marcan y desmarcan.
  const [suscriptor, updateSuscriptor] = useImmer(SUSCRIPTOR_VACIO)
  // useState: suscripción confirmada (o null), mensaje de error y edición abierta.
  const [suscripcion, setSuscripcion] = useState(cargarSuscripcion)
  const [error, setError] = useState('')
  const [edicionAbierta, setEdicionAbierta] = useState(EDICIONES[0].id)

  // useEffect: sincroniza la suscripción con localStorage. Si existe la guarda;
  // si se cancela (null) la borra.
  useEffect(() => {
    if (suscripcion) {
      localStorage.setItem('suscripcion', JSON.stringify(suscripcion))
    } else {
      localStorage.removeItem('suscripcion')
    }
  }, [suscripcion])

  function cambiarCampo(e) {
    const { name, value } = e.target
    updateSuscriptor((draft) => {
      draft[name] = value
    })
  }

  function alternarTema(tema) {
    updateSuscriptor((draft) => {
      const posicion = draft.temas.indexOf(tema)
      if (posicion === -1) {
        draft.temas.push(tema)
      } else {
        draft.temas.splice(posicion, 1)
      }
    })
  }

  function suscribirse(e) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(suscriptor.email)) {
      setError('Introduce un correo válido.')
      return
    }
    if (suscriptor.temas.length === 0) {
      setError('Elige al menos un tema.')
      return
    }
    setError('')
    setSuscripcion({ ...suscriptor, fecha: new Date().toLocaleDateString('es-ES') })
    updateSuscriptor(() => SUSCRIPTOR_VACIO)
  }

  return (
    <section className="seccion">
      <h1>Newsletter mensual</h1>
      <p className="subtitulo">
        Una vez al mes, un correo corto con lo que he aprendido: sistemas, redes y seguridad explicados
        sin rodeos.
      </p>

      <div className="newsletter">
        <div className="caja">
          {suscripcion ? (
            <div className="aviso exito">
              <h2>¡Ya estás suscrito{suscripcion.nombre ? `, ${suscripcion.nombre}` : ''}!</h2>
              <p>
                Recibirás la newsletter en <strong>{suscripcion.email}</strong> desde el{' '}
                {suscripcion.fecha}.
              </p>
              <p>Temas: {suscripcion.temas.join(', ')}.</p>
              <button type="button" className="boton secundario" onClick={() => setSuscripcion(null)}>
                Darme de baja
              </button>
            </div>
          ) : (
            <form className="formulario" onSubmit={suscribirse} noValidate>
              <h2>Suscríbete</h2>
              <label htmlFor="nl-nombre">Nombre (opcional)</label>
              <input id="nl-nombre" name="nombre" type="text" value={suscriptor.nombre} onChange={cambiarCampo} />

              <label htmlFor="nl-email">Correo electrónico</label>
              <input id="nl-email" name="email" type="email" value={suscriptor.email} onChange={cambiarCampo} />

              <fieldset className="temas">
                <legend>¿Qué temas te interesan?</legend>
                {TEMAS.map((tema) => (
                  <label key={tema} className="check">
                    <input
                      type="checkbox"
                      checked={suscriptor.temas.includes(tema)}
                      onChange={() => alternarTema(tema)}
                    />
                    {tema}
                  </label>
                ))}
              </fieldset>

              {error && <span className="error">{error}</span>}
              <button type="submit" className="boton">Suscribirme</button>
            </form>
          )}
        </div>

        <div className="caja">
          <h2>Ediciones anteriores</h2>
          {EDICIONES.map((edicion) => (
            <article key={edicion.id} className="edicion">
              <button
                type="button"
                className="cabecera-edicion"
                aria-expanded={edicionAbierta === edicion.id}
                onClick={() => setEdicionAbierta(edicionAbierta === edicion.id ? '' : edicion.id)}
              >
                <span>{edicion.mes}</span>
                <strong>{edicion.titulo}</strong>
              </button>
              {edicionAbierta === edicion.id && <p>{edicion.resumen}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
