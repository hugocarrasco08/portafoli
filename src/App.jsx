import { useState, useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Inicio from './pages/Inicio.jsx'
import Proyectos from './pages/Proyectos.jsx'
import Contacto from './pages/Contacto.jsx'
import Newsletter from './pages/Newsletter.jsx'

const TITULOS = {
  inicio: 'Inicio',
  proyectos: 'Proyectos',
  contacto: 'Contacto',
  newsletter: 'Newsletter',
}

export default function App() {
  // useState: guarda qué página se está viendo. Es nuestra "navegación" sin React Router.
  const [pagina, setPagina] = useState('inicio')

  // useEffect: cada vez que cambia la página, actualizamos el título de la pestaña
  // y volvemos arriba del todo (efecto secundario fuera de React: el DOM del navegador).
  useEffect(() => {
    document.title = `${TITULOS[pagina]} | Hugo Carrasco`
    window.scrollTo(0, 0)
  }, [pagina])

  function mostrarPagina() {
    switch (pagina) {
      case 'proyectos':
        return <Proyectos />
      case 'contacto':
        return <Contacto />
      case 'newsletter':
        return <Newsletter />
      default:
        return <Inicio onNavegar={setPagina} />
    }
  }

  return (
    <>
      <Navbar paginaActual={pagina} onNavegar={setPagina} />
      <main className="contenido">{mostrarPagina()}</main>
      <Footer />
    </>
  )
}
