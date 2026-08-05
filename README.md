# Primera Marcha — Landing page de escuela de manejo

Landing page de una sola pantalla para una autoescuela de Córdoba Capital, con
páginas legales y contacto 100% por WhatsApp. Pensada como demo comercial.

> **Todo el contenido es ficticio**: nombre, dirección, precios, testimonios,
> instructores, estadísticas y número de teléfono. Antes de publicarla hay que
> reemplazarlo por los datos reales del cliente (ver *Qué cambiar* más abajo).

## Stack

- **Astro 5** — genera HTML estático puro. No hay JavaScript de framework en el
  cliente (sólo ~15 líneas para el menú móvil), así que carga instantáneo y
  posiciona bien en Google. No hay backend, base de datos ni login: no hacen
  falta para una landing.
- **Tailwind CSS 4** — estilos con tokens propios definidos en
  `src/styles/global.css`.
- **@astrojs/sitemap** — genera el sitemap para el SEO.

## Correrla

```bash
npm install
```

```bash
npm run dev
```

Abre en `http://localhost:4321`. Para generar la versión final:

```bash
npm run build
```

Queda todo en `dist/`, que son archivos estáticos: se suben tal cual a Netlify,
Vercel, Cloudflare Pages o cualquier hosting común.

## Estructura

```
src/
  consts.ts                      ← TODOS los datos del negocio (editar acá)
  styles/global.css              ← paleta, tipografías y utilidades
  layouts/
    Base.astro                   ← <head>, SEO, Open Graph, datos estructurados
    Legal.astro                  ← formato de las páginas legales
  components/
    Header.astro, Footer.astro, Logo.astro,
    BotonFlotante.astro          ← botón flotante de WhatsApp
    IconoWhatsapp.astro
  pages/
    index.astro                  ← la landing
    politica-de-privacidad.astro
    terminos-y-condiciones.astro
    404.astro
public/
  favicon.svg, robots.txt
```

## Secciones de la landing

1. **Hero** con la oferta gancho (clase de prueba sin cargo) y dos llamados a la
   acción.
2. **Números** de la escuela.
3. **Perfiles** — "¿en cuál te reconocés?", para que el visitante se identifique.
4. **Combos** — cuatro paquetes, con uno destacado como el más elegido.
5. **Sueltas y adicionales** — lista de precios sueltos.
6. **Cómo funciona** — los cuatro pasos para empezar.
7. **Nosotros** — historia, instructores, autos y zonas de cobertura.
8. **Testimonios**.
9. **Preguntas frecuentes** — acordeón sin JavaScript.
10. **Cierre** con teléfono, dirección y horarios.

Todos los botones abren WhatsApp con un mensaje ya escrito según la sección
desde la que se hizo clic (por ejemplo, "Quiero info del combo Licencia B1"),
así el dueño sabe de dónde viene cada consulta.

## Qué cambiar antes de publicar

Casi todo está centralizado en **`src/consts.ts`**:

| Qué | Dónde |
| --- | --- |
| Nombre, dirección, mail, horarios, Instagram | `ESCUELA` |
| **Número de WhatsApp** (hoy es de ejemplo) | `ESCUELA.telE164` y `telVisible` |
| Combos, precios y qué incluye cada uno | `COMBOS` |
| Precios sueltos y adicionales | `EXTRAS` |
| Preguntas frecuentes | `FAQS` |
| Testimonios | `TESTIMONIOS` |
| Barrios de cobertura | `ZONAS` |

`telE164` va sin `+`, sin espacios y sin guiones, con código de país y el 9 de
Argentina. Para un celular de Córdoba `351 555-0147` queda `5493515550147`.

Fuera de `consts.ts`:

- **Dominio**: `site` en `astro.config.mjs` y la URL del sitemap en
  `public/robots.txt`.
- **Instructores, autos e historia**: arrays `equipo` y `pasos` y la sección
  "Nosotros" en `src/pages/index.astro`.
- **Textos legales**: revisar con el cliente los plazos de cancelación, la
  política de reintegros y la vigencia de los combos, que hoy están puestos con
  criterios razonables pero inventados.
- **Colores y tipografías**: bloque `@theme` en `src/styles/global.css`.

## Notas legales

- La política de privacidad está redactada según la **Ley 25.326** e incluye la
  leyenda obligatoria sobre la Agencia de Acceso a la Información Pública.
- Los términos y condiciones contemplan el derecho de arrepentimiento del
  artículo 34 de la **Ley 24.240** de Defensa del Consumidor.
- No hay formularios ni cookies de seguimiento, así que el sitio no recolecta
  datos por sí mismo. **Si más adelante se agrega Google Analytics o el píxel de
  Meta, hay que actualizar la sección 7 de la política de privacidad y sumar un
  cartel de consentimiento de cookies.**
