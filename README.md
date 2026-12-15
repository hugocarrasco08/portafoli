# Portafoli · Hugo Carrasco

Mi portafolio personal: sistemas, redes y seguridad. El proyecto estrella es mi homelab, que tiene su propia página de caso de estudio (arquitectura, fases, problemas reales y decisiones).

Empezó como práctica de la UT2 (React) de 2º de ASIX y lo he convertido en mi web personal.

## Qué tiene

- **Rutas reales** con React Router: `/`, `/proyectos`, `/proyectos/:slug`, `/contacto` y una 404 propia.
- **Terminal interactiva** en la portada: `help`, `homelab`, `ls proyectos`, `cd proyectos/homelab`, `skills`… con historial (↑/↓) y autocompletado (Tab).
- **Caso de estudio del homelab** con diagrama de arquitectura, fases, retos y decisiones.
- **Formulario de contacto real** con Netlify Forms (con honeypot antispam).
- Proyectos filtrables por categoría y buscables por título o tecnología.
- Animaciones al hacer scroll que respetan `prefers-reduced-motion`, y diseño adaptado a móvil.

## Estructura

```
src/
  data/        proyectos.js (contenido de los proyectos) y perfil.js (correo, enlaces, habilidades, formación)
  components/  Navbar, Footer, Terminal, TarjetaProyecto, Reveal
  pages/       Inicio, Proyectos, ProyectoDetalle, Contacto, NoEncontrada
  hooks/       useTitulo
```

Para añadir un proyecto basta con una entrada nueva en `src/data/proyectos.js`. Si lleva `detalle`, se genera su página de caso de estudio.

## Ejecutar en local

```
npm install
npm run dev
```

`npm run build` genera la web en `dist/` y `npm run lint` pasa oxlint.

## Publicación

Netlify conectado al repositorio de GitHub: build `npm run build`, carpeta `dist`. `public/_redirects` hace que las rutas funcionen al recargar.

El formulario de contacto necesita tener activada la detección de formularios en Netlify (*Site configuration → Forms*). En local el envío no llega a ninguna parte: el servidor de Vite responde 200 y la página muestra «enviado» aunque no se haya mandado nada.
