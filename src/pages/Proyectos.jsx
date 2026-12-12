import { useState, useEffect } from 'react'
import { useImmer } from 'use-immer'
import proyectos from '../data/proyectos.js'

const CATEGORIAS = ['Todos', 'Sistemas', 'Redes', 'Seguridad', 'Web']

// Lee los "me gusta" guardados en el navegador (si no hay, objeto vacío).
function cargarLikes() {
  const guardado = localStorage.getItem('likes')
  return guardado ? JSON.parse(guardado) : {}
}

export default function Proyectos() {
  // useState: filtro de categoría y texto del buscador.
  const [filtro, setFiltro] = useState('Todos')
  const [busqueda, setBusqueda] = useState('')
  // useImmer: objeto { idProyecto: numeroDeLikes }. Con Immer "mutamos" el borrador
  // y la librería crea el objeto nuevo por nosotros (inmutabilidad sin spread).
  const [likes, updateLikes] = useImmer(cargarLikes)

  // useEffect: cada vez que cambian los likes, se guardan en localStorage
  // para que no se pierdan al recargar la página.
  useEffect(() => {
    localStorage.setItem('likes', JSON.stringify(likes))
  }, [likes])

  function darLike(id) {
    updateLikes((draft) => {
      draft[id] = (draft[id] || 0) + 1
    })
  }

  const visibles = proyectos.filter((p) => {
    const coincideCategoria = filtro === 'Todos' || p.categoria === filtro
    const coincideTexto = p.titulo.toLowerCase().includes(busqueda.toLowerCase())
    return coincideCategoria && coincideTexto
  })

  return (
    <section className="seccion">
      <h1>Proyectos realizados</h1>
      <p className="subtitulo">Prácticas del ciclo y proyectos personales.</p>

      <div className="filtros">
        {CATEGORIAS.map((cat) => (
          <button
            key={cat}
            type="button"
            className={filtro === cat ? 'pestana activa' : 'pestana'}
            onClick={() => setFiltro(cat)}
          >
            {cat}
          </button>
        ))}
        <label className="buscador">
          <span className="oculto">Buscar proyecto</span>
          <input
            type="search"
            placeholder="Buscar proyecto..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </label>
      </div>

      {visibles.length === 0 ? (
        <p className="vacio">No hay proyectos que coincidan con la búsqueda.</p>
      ) : (
        <div className="rejilla">
          {visibles.map((p) => (
            <article key={p.id} className="tarjeta">
              <span className="etiqueta">{p.categoria}</span>
              <h3>{p.titulo}</h3>
              <p>{p.descripcion}</p>
              <ul className="tecnologias">
                {p.tecnologias.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <button type="button" className="boton-like" onClick={() => darLike(p.id)}>
                ♥ {likes[p.id] || 0}
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
