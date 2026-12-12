import { useState, useEffect } from 'react'
import { useImmer } from 'use-immer'

const FORMULARIO_VACIO = { nombre: '', email: '', asunto: 'Proyecto web', mensaje: '' }
const MAX_MENSAJE = 500

function validar(form) {
  const errores = {}
  if (form.nombre.trim().length < 2) errores.nombre = 'Escribe tu nombre.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errores.email = 'El correo no es válido.'
  if (form.mensaje.trim().length < 10) errores.mensaje = 'El mensaje debe tener al menos 10 caracteres.'
  return errores
}

export default function Contacto() {
  // useImmer: todos los campos del formulario en un solo objeto.
  const [form, updateForm] = useImmer(FORMULARIO_VACIO)
  // useState: errores de validación y si el mensaje se ha enviado.
  const [errores, setErrores] = useState({})
  const [enviado, setEnviado] = useState(false)

  // useEffect: el aviso de "mensaje enviado" desaparece solo a los 4 segundos.
  // Si el componente se desmonta antes, el return cancela el temporizador.
  useEffect(() => {
    if (!enviado) return
    const temporizador = setTimeout(() => setEnviado(false), 4000)
    return () => clearTimeout(temporizador)
  }, [enviado])

  function cambiarCampo(e) {
    const { name, value } = e.target
    updateForm((draft) => {
      draft[name] = value
    })
  }

  function enviar(e) {
    e.preventDefault()
    const nuevosErrores = validar(form)
    setErrores(nuevosErrores)
    if (Object.keys(nuevosErrores).length === 0) {
      setEnviado(true)
      updateForm(() => FORMULARIO_VACIO)
    }
  }

  return (
    <section className="seccion estrecha">
      <h1>Contacto</h1>
      <p className="subtitulo">
        ¿Tienes un proyecto o una oferta de prácticas? Escríbeme y te respondo lo antes posible.
      </p>

      {enviado && (
        <p className="aviso exito" role="status">
          ✔ Mensaje enviado. ¡Gracias por escribir!
        </p>
      )}

      <form className="formulario" onSubmit={enviar} noValidate>
        <label htmlFor="nombre">Nombre</label>
        <input id="nombre" name="nombre" type="text" value={form.nombre} onChange={cambiarCampo} />
        {errores.nombre && <span className="error">{errores.nombre}</span>}

        <label htmlFor="email">Correo electrónico</label>
        <input id="email" name="email" type="email" value={form.email} onChange={cambiarCampo} />
        {errores.email && <span className="error">{errores.email}</span>}

        <label htmlFor="asunto">Asunto</label>
        <select id="asunto" name="asunto" value={form.asunto} onChange={cambiarCampo}>
          <option>Proyecto web</option>
          <option>Administración de sistemas</option>
          <option>Prácticas (FCT)</option>
          <option>Otro</option>
        </select>

        <label htmlFor="mensaje">Mensaje</label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows="6"
          maxLength={MAX_MENSAJE}
          value={form.mensaje}
          onChange={cambiarCampo}
        />
        <span className="contador">
          {form.mensaje.length}/{MAX_MENSAJE}
        </span>
        {errores.mensaje && <span className="error">{errores.mensaje}</span>}

        <button type="submit" className="boton">Enviar mensaje</button>
      </form>

      <div className="otros-contactos">
        <p>También me encuentras en:</p>
        <a href="https://github.com/hugocarrasco08" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/hugo-carrasco-alonso-449601380" target="_blank" rel="noreferrer">LinkedIn</a>
        <p>📍 Marratxí, Mallorca</p>
      </div>
    </section>
  )
}
