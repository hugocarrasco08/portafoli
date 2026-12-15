import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Terminal from '../components/Terminal.jsx'
import Reveal from '../components/Reveal.jsx'
import TarjetaProyecto from '../components/TarjetaProyecto.jsx'
import useTitulo from '../hooks/useTitulo.js'
import proyectos, { buscarProyecto } from '../data/proyectos.js'
import { ROLES, HABILIDADES, FORMACION } from '../data/perfil.js'

// Efecto máquina de escribir: escribe un rol, espera y pasa al siguiente.
function useMaquinaDeEscribir(frases) {
  const [texto, setTexto] = useState('')
  const [indice, setIndice] = useState(0)

  useEffect(() => {
    const frase = frases[indice]
    if (texto === frase) {
      const pausa = setTimeout(() => {
        setTexto('')
        setIndice((indice + 1) % frases.length)
      }, 1800)
      return () => clearTimeout(pausa)
    }
    const tecla = setTimeout(() => setTexto(frase.slice(0, texto.length + 1)), 70)
    return () => clearTimeout(tecla)
  }, [texto, indice, frases])

  return texto
}

const FLUJO = ['Portátil / móvil', 'Tailscale', 'Caddy · HTTPS', 'Nextcloud', 'restic 3-2-1']

export default function Inicio() {
  useTitulo(null)
  const rol = useMaquinaDeEscribir(ROLES)
  const homelab = buscarProyecto('homelab')
  const citas = buscarProyecto('sistema-citas')
  const otros = proyectos.filter((p) => !p.destacado).slice(0, 3)

  return (
    <>
      <section className="hero">
        <div className="hero-texto">
          <p className="disponible">
            <span className="pulso" aria-hidden="true" />
            Abierto a prácticas y proyectos
          </p>
          <h1>
            Hola, soy <span className="degradado">Hugo Carrasco</span>.
          </h1>
          <p className="maquina">
            <span className="tenue">&gt;</span> {rol}
            <span className="cursor">▍</span>
          </p>
          <p className="intro">
            Estudio 2º de ASIX en Mallorca. Monto servidores, los aseguro y documento cada decisión. Mi
            proyecto principal es un homelab que trato como si estuviera en producción: copias
            probadas, acceso sin puertos abiertos y todo reconstruible con Ansible. Y estoy a punto de
            poner en producción el sistema de citas de un centro de estética real.
          </p>
          <div className="botones">
            <Link to="/proyectos/homelab" className="boton">
              Ver el homelab
            </Link>
            <Link to="/proyectos" className="boton secundario">
              Todos los proyectos
            </Link>
          </div>
        </div>
        <div className="hero-terminal">
          <Terminal />
        </div>
      </section>

      <Reveal as="section" className="cifras">
        {homelab.detalle.cifras.slice(0, 4).map((c) => (
          <div key={c.texto} className="cifra">
            <strong>{c.valor}</strong>
            <span>{c.texto}</span>
          </div>
        ))}
      </Reveal>

      <section className="seccion">
        <Reveal className="cabecera-seccion">
          <span className="antetitulo">// proyecto destacado</span>
          <h2>Un servidor de verdad, no una práctica</h2>
        </Reveal>
        <Reveal>
          <Link to="/proyectos/homelab" className="destacado">
            <div className="destacado-texto">
              <span className="etiqueta etiqueta-sistemas">{homelab.categoria}</span>
              <h3>{homelab.titulo}</h3>
              <p>{homelab.descripcion}</p>
              <ul className="tecnologias">
                {homelab.tecnologias.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <span className="leer-mas">Ver el caso completo →</span>
            </div>
            <div className="destacado-flujo" aria-label="Recorrido de una petición en el homelab">
              {FLUJO.map((paso, i) => (
                <div key={paso} className="flujo-paso" style={{ animationDelay: `${i * 0.4}s` }}>
                  <span className="flujo-num">{String(i + 1).padStart(2, '0')}</span>
                  {paso}
                </div>
              ))}
            </div>
          </Link>
        </Reveal>
      </section>

      <section className="seccion">
        <Reveal className="cabecera-seccion">
          <span className="antetitulo">// en camino a producción</span>
          <h2>Un sistema para un negocio real</h2>
        </Reveal>
        <Reveal>
          <Link to="/proyectos/sistema-citas" className="destacado">
            <div className="destacado-texto">
              <span className="etiqueta etiqueta-sistemas">{citas.categoria}</span>
              <h3>{citas.titulo}</h3>
              <p>{citas.descripcion}</p>
              <ul className="tecnologias">
                {citas.tecnologias.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <span className="leer-mas">Ver el caso completo →</span>
            </div>
            <div className="destacado-captura">
              <img
                src="/proyectos/citas/movil-hoy.webp"
                alt="Pantalla «Hoy» del panel en el móvil, con datos de demostración"
                width="520"
                height="1027"
                loading="lazy"
              />
            </div>
          </Link>
        </Reveal>
      </section>

      <section className="seccion">
        <Reveal className="cabecera-seccion fila">
          <div>
            <span className="antetitulo">// más trabajo</span>
            <h2>Otros proyectos</h2>
          </div>
          <Link to="/proyectos" className="enlace-flecha">
            Ver todos →
          </Link>
        </Reveal>
        <div className="rejilla">
          {otros.map((p, i) => (
            <Reveal key={p.slug} retraso={i * 80}>
              <TarjetaProyecto proyecto={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="seccion">
        <Reveal className="cabecera-seccion">
          <span className="antetitulo">// stack</span>
          <h2>Con qué trabajo</h2>
        </Reveal>
        <div className="habilidades">
          {HABILIDADES.map((h, i) => (
            <Reveal key={h.grupo} className="grupo-habilidad" retraso={i * 80}>
              <h3>{h.grupo}</h3>
              <ul>
                {h.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="seccion">
        <Reveal className="cabecera-seccion">
          <span className="antetitulo">// formación</span>
          <h2>De dónde vengo</h2>
        </Reveal>
        <ol className="linea-tiempo">
          {FORMACION.map((f, i) => (
            <Reveal as="li" key={f.titulo} retraso={i * 80}>
              <span className="periodo">{f.periodo}</span>
              <h3>{f.titulo}</h3>
              <p>{f.lugar}</p>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  )
}
