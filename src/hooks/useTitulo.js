import { useEffect } from 'react'

// Pone el título de la pestaña de cada página.
export default function useTitulo(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} · Hugo Carrasco` : 'Hugo Carrasco · Sistemas, redes y seguridad'
  }, [titulo])
}
