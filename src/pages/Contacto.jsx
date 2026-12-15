import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import useTitulo from '../hooks/useTitulo.js'
import { CORREO, ENLACES } from '../data/perfil.js'

const FORMULARIO_VACIO = { nombre: '', email: '', asunto: 'Prácticas o empleo', mensaje: '', 'bot-field': '' }
const MAX_MENSAJE = 1000
const ASUNTOS = ['Prácticas o empleo', 'Proyecto o colaboración', 'Documentación del homelab', 'Otro']

function validar(form) {
  const errores = {}
  if (form.nombre.trim().length < 2) errores.nombre = 'Escribe tu nombre.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errores.email = 'El correo no es válido.'
  if (form.mensaje.trim().length < 10) errores.mensaje = 'El mensaje debe tener al menos 10 caracteres.'
  return errores
}

export default function Contacto() {
  useTitulo('Contacto')
  const [form, setForm] = useState(FORMULARIO_VACIO)
  const [errores, setErrores] = useState({})
  // 'inicio' | 'enviando' | 'enviado' | 'error'
  const [estado, setEstado] = useState('inicio')

  function cambiarCampo(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  // El formulario lo recoge Netlify Forms: se envía a "/" con el nombre del formulario.
  // La copia oculta en index.html es la que Netlify detecta al publicar.
  async function enviar(e) {
    e.preventDefault()
    const nuevosErrores = validar(form)
    setErrores(nuevosErrores)
    if (Object.keys(nuevosErrores).length > 0) return

    setEstado('enviando')
    try {
      const respuesta = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'contacto', ...form }).toString(),
      })
      if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`)
      setEstado('enviado')
      setForm(FORMULARIO_VACIO)
    } catch {
      setEstado('error')
    }
  }

  return (
    <section className="seccion primera contacto">
      <Reveal className="cabecera-pagina">
        <span className="antetitulo">~/contacto</span>
        <h1>Hablemos</h1>
        <p className="subtitulo">
          ¿Una oferta de prácticas, un proyecto o quieres ver la documentación del homelab? Escríbeme y te
          respondo lo antes posible.
        </p>
      </Reveal>

      <div className="contacto-rejilla">
        <Reveal className="caja">
          {estado === 'enviado' ? (
            <div className="aviso exito" role="status">
              <h2>✓ Mensaje enviado</h2>
              <p>Gracias por escribir. Te respondo en cuanto pueda.</p>
              <button type="button" className="boton secundario" onClick={() => setEstado('inicio')}>
                Enviar otro
              </button>
            </div>
          ) : (
            <form className="formulario" name="contacto" onSubmit={enviar} noValidate>
              <p className="oculto">
                <label>
                  No rellenes esto: <input name="bot-field" value={form['bot-field']} onChange={cambiarCampo} />
                </label>
              </p>

              <div className="campos-dobles">
                <div className="campo">
                  <label htmlFor="nombre">Nombre</label>
                  <input id="nombre" name="nombre" type="text" autoComplete="name" value={form.nombre} onChange={cambiarCampo} aria-invalid={Boolean(errores.nombre)} />
                  {errores.nombre && <span className="error">{errores.nombre}</span>}
                </div>
                <div className="campo">
                  <label htmlFor="email">Correo electrónico</label>
                  <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={cambiarCampo} aria-invalid={Boolean(errores.email)} />
                  {errores.email && <span className="error">{errores.email}</span>}
                </div>
              </div>

              <div className="campo">
                <label htmlFor="asunto">Asunto</label>
                <select id="asunto" name="asunto" value={form.asunto} onChange={cambiarCampo}>
                  {ASUNTOS.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </div>

              <div className="campo">
                <label htmlFor="mensaje">Mensaje</label>
                <textarea id="mensaje" name="mensaje" rows="6" maxLength={MAX_MENSAJE} value={form.mensaje} onChange={cambiarCampo} aria-invalid={Boolean(errores.mensaje)} />
                <span className="contador">
                  {form.mensaje.length}/{MAX_MENSAJE}
                </span>
                {errores.mensaje && <span className="error">{errores.mensaje}</span>}
              </div>

              {estado === 'error' && (
                <p className="aviso fallo" role="alert">
                  No se pudo enviar. Prueba otra vez o escríbeme a {CORREO}.
                </p>
              )}

              <button type="submit" className="boton" disabled={estado === 'enviando'}>
                {estado === 'enviando' ? 'Enviando…' : 'Enviar mensaje'}
              </button>
            </form>
          )}
        </Reveal>

        <Reveal className="contacto-lateral" retraso={100}>
          <div className="caja">
            <h2>Escríbeme directamente</h2>
            <a className="red-social" href={`mailto:${CORREO}`}>
              <strong>Correo</strong>
              <span>{CORREO}</span>
            </a>
            <a className="red-social" href={ENLACES.linkedin} target="_blank" rel="noreferrer">
              <strong>LinkedIn</strong>
              <span>Hugo Carrasco Alonso ↗</span>
            </a>
            <a className="red-social" href={ENLACES.github} target="_blank" rel="noreferrer">
              <strong>GitHub</strong>
              <span>@hugocarrasco08 ↗</span>
            </a>
          </div>
          <div className="caja">
            <h2>Dónde</h2>
            <p>Marratxí, Mallorca.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
