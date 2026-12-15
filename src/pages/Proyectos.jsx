import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import TarjetaProyecto from '../components/TarjetaProyecto.jsx'
import useTitulo from '../hooks/useTitulo.js'
import proyectos, { CATEGORIAS } from '../data/proyectos.js'

export default function Proyectos() {
  useTitulo('Proyectos')
  const [filtro, setFiltro] = useState('Todos')
  const [busqueda, setBusqueda] = useState('')

  const texto = busqueda.trim().toLowerCase()
  const visibles = proyectos.filter((p) => {
    const coincideCategoria = filtro === 'Todos' || p.categoria === filtro || p.tambienEn?.includes(filtro)
    const coincideTexto =
      !texto ||
      p.titulo.toLowerCase().includes(texto) ||
      p.tecnologias.some((t) => t.toLowerCase().includes(texto))
    return coincideCategoria && coincideTexto
  })

  return (
    <section className="seccion primera">
      <Reveal className="cabecera-pagina">
        <span className="antetitulo">~/proyectos</span>
        <h1>Proyectos</h1>
        <p className="subtitulo">
          Mi homelab, proyectos personales y prácticas del ciclo. Los que tienen <span className="acento">↗</span> tienen
          el caso completo.
        </p>
      </Reveal>

      <div className="filtros">
        <div className="pestanas" role="group" aria-label="Filtrar por categoría">
          {CATEGORIAS.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={filtro === cat}
              className={filtro === cat ? 'pestana activa' : 'pestana'}
              onClick={() => setFiltro(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <label className="buscador">
          <span className="oculto">Buscar por nombre o tecnología</span>
          <input
            type="search"
            placeholder="Buscar: docker, ldap, react…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </label>
      </div>

      {visibles.length === 0 ? (
        <p className="vacio">
          <span className="error">grep:</span> ningún proyecto coincide con «{busqueda}».
        </p>
      ) : (
        <div className="rejilla">
          {visibles.map((p) => (
            <TarjetaProyecto key={p.slug} proyecto={p} />
          ))}
        </div>
      )}
    </section>
  )
}
