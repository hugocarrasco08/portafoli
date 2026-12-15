import { Link, useParams } from 'react-router'
import Reveal from '../components/Reveal.jsx'
import useTitulo from '../hooks/useTitulo.js'
import { buscarProyecto } from '../data/proyectos.js'
import NoEncontrada from './NoEncontrada.jsx'

// Esquema de la arquitectura del homelab, dibujado con HTML y CSS.
function Arquitectura() {
  return (
    <div className="arquitectura" role="img" aria-label="Arquitectura: los clientes entran por Tailscale a Caddy, que sirve Nextcloud y Uptime Kuma; las copias van con restic a un disco USB y a la nube.">
      <div className="arq-columna">
        <span className="arq-titulo">Clientes</span>
        <div className="arq-nodo">💻 Portátil</div>
        <div className="arq-nodo">📱 Móvil</div>
      </div>
      <div className="arq-flecha" aria-hidden="true">
        <span>WireGuard</span>
      </div>
      <div className="arq-columna">
        <span className="arq-titulo">Red privada</span>
        <div className="arq-nodo acento">Tailscale<small>ACL · denegar por defecto</small></div>
        <div className="arq-nota">0 puertos abiertos en el router</div>
      </div>
      <div className="arq-flecha" aria-hidden="true">
        <span>TCP 443</span>
      </div>
      <div className="arq-servidor">
        <span className="arq-titulo">srv-homelab · Ubuntu Server 26.04</span>
        <div className="arq-nodo acento">Caddy<small>HTTPS · Let's Encrypt DNS-01 · HSTS</small></div>
        <div className="arq-servicios">
          <div className="arq-nodo">Nextcloud<small>Apache · MariaDB · Redis</small></div>
          <div className="arq-nodo">Uptime Kuma<small>monitorización y avisos</small></div>
        </div>
        <div className="arq-capa">ufw · fail2ban · SSH solo con clave · 2FA · Ubuntu Pro</div>
        <div className="arq-copias">
          <span>restic</span>
          <span className="tenue">→</span>
          <span>USB semanal</span>
          <span>+</span>
          <span>nube cifrada</span>
        </div>
      </div>
    </div>
  )
}

// Esquema del sistema de citas: quién entra, por dónde y qué hay detrás.
function ArquitecturaCitas() {
  return (
    <div className="arquitectura" role="img" aria-label="Arquitectura: la dueña desde el panel y las clientas desde la web entran por Caddy con HTTPS, que sirve el panel Next.js y la API Fastify sobre Postgres; las copias van cifradas con restic fuera del servidor.">
      <div className="arq-columna">
        <span className="arq-titulo">Quién lo usa</span>
        <div className="arq-nodo">📱 La dueña<small>panel PWA</small></div>
        <div className="arq-nodo">🌐 Las clientas<small>web y /reservar</small></div>
      </div>
      <div className="arq-flecha" aria-hidden="true">
        <span>HTTPS</span>
      </div>
      <div className="arq-columna">
        <span className="arq-titulo">Entrada</span>
        <div className="arq-nodo acento">Caddy<small>certificados automáticos</small></div>
        <div className="arq-nota">staging aparte, con contraseña</div>
      </div>
      <div className="arq-flecha" aria-hidden="true">
        <span>interno</span>
      </div>
      <div className="arq-servidor">
        <span className="arq-titulo">VPS en la UE · Docker Compose</span>
        <div className="arq-servicios">
          <div className="arq-nodo">Panel<small>Next.js · móvil primero</small></div>
          <div className="arq-nodo acento">API<small>Fastify · Zod · OpenAPI</small></div>
        </div>
        <div className="arq-nodo">PostgreSQL 15<small>business_id en todo · sin solapes</small></div>
        <div className="arq-capa">consentimientos AES-256-GCM · logs sin teléfonos · demo que no envía nada</div>
        <div className="arq-copias">
          <span>restic</span>
          <span className="tenue">→</span>
          <span>copia cifrada fuera</span>
          <span>+</span>
          <span>restauración mensual</span>
        </div>
      </div>
    </div>
  )
}

const DIAGRAMAS = { homelab: Arquitectura, 'sistema-citas': ArquitecturaCitas }
const claseCategoria = (c) => c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export default function ProyectoDetalle() {
  const { slug } = useParams()
  const proyecto = buscarProyecto(slug)
  useTitulo(proyecto?.titulo ?? 'No encontrado')

  if (!proyecto || !proyecto.detalle) return <NoEncontrada />
  const { detalle } = proyecto
  const Diagrama = DIAGRAMAS[slug]

  return (
    <article className="caso">
      <Reveal className="caso-cabecera">
        <Link to="/proyectos" className="volver">
          ← cd ../proyectos
        </Link>
        <div className="caso-meta">
          <span className={`etiqueta etiqueta-${claseCategoria(proyecto.categoria)}`}>{proyecto.categoria}</span>
          {proyecto.periodo && <span className="tenue">{proyecto.periodo}</span>}
          {proyecto.estado && <span className="caso-estado">{proyecto.estado}</span>}
        </div>
        <h1>{proyecto.titulo}</h1>
        {proyecto.autoria && <p className="caso-autoria">{proyecto.autoria}</p>}
        <p className="caso-subtitulo">{detalle.subtitulo}</p>
        <ul className="tecnologias">
          {proyecto.tecnologias.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="section" className="cifras">
        {detalle.cifras.map((c) => (
          <div key={c.texto} className="cifra">
            <strong>{c.valor}</strong>
            <span>{c.texto}</span>
          </div>
        ))}
      </Reveal>

      {detalle.capturas && (
        <section className="seccion">
          <Reveal className="cabecera-seccion">
            <span className="antetitulo">// capturas</span>
            <h2>Cómo se ve</h2>
            {detalle.notaCapturas && <p className="subtitulo">{detalle.notaCapturas}</p>}
          </Reveal>
          <div className="galeria">
            {detalle.capturas.map((c, i) => (
              <Reveal as="figure" key={c.src} className={c.ancho > c.alto ? 'captura ancha' : 'captura'} retraso={i * 60}>
                <img src={c.src} alt={c.alt} width={c.ancho} height={c.alto} loading="lazy" />
                <figcaption>{c.pie}</figcaption>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {Diagrama && (
        <section className="seccion">
          <Reveal className="cabecera-seccion">
            <span className="antetitulo">// arquitectura</span>
            <h2>Cómo está montado</h2>
          </Reveal>
          <Reveal>
            <Diagrama />
          </Reveal>
        </section>
      )}

      <section className="seccion">
        <Reveal className="cabecera-seccion">
          <span className="antetitulo">// fases</span>
          <h2>Paso a paso</h2>
        </Reveal>
        <ol className="fases">
          {detalle.fases.map((f, i) => (
            <Reveal as="li" key={f.nombre} className={`fase fase-${f.estado}`} retraso={i * 60}>
              <span className="fase-num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>
                  {f.nombre}
                  <span className={`estado estado-${f.estado}`}>{f.estado === 'hecha' ? '✓ hecha' : 'próximamente'}</span>
                </h3>
                <p>{f.texto}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="seccion">
        <Reveal className="cabecera-seccion">
          <span className="antetitulo">// incidencias</span>
          <h2>Lo que se rompió (y cómo lo arreglé)</h2>
          <p className="subtitulo">Lo más útil del proyecto no fue lo que salió a la primera.</p>
        </Reveal>
        <div className="retos">
          {detalle.retos.map((r, i) => (
            <Reveal key={r.titulo} className="reto" retraso={(i % 2) * 80}>
              <h3>{r.titulo}</h3>
              <dl>
                <dt className="error">problema</dt>
                <dd>{r.problema}</dd>
                <dt className="acento">solución</dt>
                <dd>{r.solucion}</dd>
              </dl>
              <p className="leccion">{r.leccion}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="seccion">
        <Reveal className="cabecera-seccion">
          <span className="antetitulo">// decisiones</span>
          <h2>Decisiones que tomé</h2>
          <p className="subtitulo">Cada una está escrita con la alternativa que descarté y el porqué.</p>
        </Reveal>
        <div className="decisiones">
          {detalle.decisiones.map((d, i) => (
            <Reveal key={d.titulo} className="decision" retraso={i * 60}>
              <h3>{d.titulo}</h3>
              <p>{d.texto}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal as="section" className="seccion siguiente">
        <span className="antetitulo">// siguiente paso</span>
        <p>{detalle.siguiente}</p>
        <div className="botones">
          <Link to="/contacto" className="boton">
            Pedir la documentación completa
          </Link>
          <Link to="/proyectos" className="boton secundario">
            Ver más proyectos
          </Link>
        </div>
        <p className="nota">
          {detalle.notaRepo ?? 'El repositorio es privado: comparto la documentación y el código bajo petición.'}
        </p>
      </Reveal>
    </article>
  )
}
