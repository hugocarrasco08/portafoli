import { useEffect, useRef, useState } from 'react'

// Hace aparecer su contenido con una animación suave al entrar en pantalla.
export default function Reveal({ children, as: Etiqueta = 'div', retraso = 0, className = '', ...resto }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const nodo = ref.current
    if (!nodo) return
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true)
          observador.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    observador.observe(nodo)
    return () => observador.disconnect()
  }, [])

  return (
    <Etiqueta
      ref={ref}
      className={`reveal ${visible ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${retraso}ms` }}
      {...resto}
    >
      {children}
    </Etiqueta>
  )
}
