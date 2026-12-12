# Portafoli - Hugo Carrasco

Projecte d'aprenentatge UT2 (React) · Implantació d'Aplicacions Web · 2n ASIX.

Web de portafolio personal para DigitalEvolution S.A. con 4 páginas: Inicio, Proyectos, Contacto y Newsletter.

## Hooks usados por página

| Página | useState / useImmer | useEffect |
|---|---|---|
| App (navegación) | `useState` página actual | cambia `document.title` y sube al principio |
| Inicio | `useState` texto, rol y pestaña de habilidades | efecto máquina de escribir con `setTimeout` y limpieza |
| Proyectos | `useState` filtro y búsqueda, `useImmer` likes | guarda los likes en `localStorage` |
| Contacto | `useImmer` formulario, `useState` errores y enviado | oculta el aviso de enviado a los 4 s |
| Newsletter | `useImmer` suscriptor (array de temas), `useState` suscripción | sincroniza la suscripción con `localStorage` |

## Ejecutar en local

```
npm install
npm run dev
```

## Publicación

Netlify conectado al repositorio de GitHub: build `npm run build`, carpeta `dist`.
