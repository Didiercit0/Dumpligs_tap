# DESIGN.md — Identidad visual existente (Dumplings Tap / Doompligs)

Documento **descriptivo**: registra lo que el código ya hace (fuentes: `src/styles/site.css`, `site-info.css`, `src/features/menu/*.css`, páginas Vue). No define criterios nuevos. Si algo no está aquí, no está decidido.

## Carácter

Casa de dumplings "hechos en casa, receta original china": fondo oscuro tipo tinta/madera quemada, crema cálido y rojo bermellón; tipografía display con aire de caligrafía japonesa/china; fotografía real de platillos; tarjeta de pedido como "ticket" de papel claro. Tono de copy: cercano, en español de México, tuteo ("¿Se te antojaron unos dumplings?", "Armar mi pedido").

## Color (tokens en `:root` de `site.css`)

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#171411` | Fondo de página, `theme-color` |
| `--cream` | `#fff4df` | Texto principal sobre oscuro |
| `--paper` | `#f6ead5` | Superficies claras |
| `--red` | `#ef594b` | Acento principal |
| `--deep` | `#a52e25` | Rojo profundo (botones/énfasis) |
| `--line` | `#51443a` | Divisores |
| `--body` | `#e1cdb8` | Texto secundario |
| (literal) | `#ff7765` | Segunda línea del wordmark ("Tap") |

Menú/pedido usa además valores literales: ticket `#fff8ed` con texto `#302019`; botones `#36231d` con texto `#fff3df` y borde `#976b51`; selects `#fff7e8`/`#241811`; verde `#365749` puntual. Hay muchos tonos cálidos sueltos (≈50 hex distintos) fuera de tokens: es deuda de consistencia, no identidad. `color-scheme: dark`; no hay tema claro.

## Tipografía

- **Display**: Shojumaru 400 (`--display`, local `.ttf`, `font-display: swap`) — wordmark, h1/h2, en mayúsculas con tracking `.045em`–`.12em`; fallback Georgia.
- **Marca/UI**: Chakra Petch 700 (`--brand-font`, local) — botones, selects, controles del menú.
- **Cuerpo**: Arial/Helvetica (`--sans`), 1rem / 1.55.
- Eyebrows en mayúsculas con una rayita decorativa (`.eyebrow span`): "RECETA ORIGINAL CHINA", "LA COCINA", "UBICACIÓN", "PEDIDOS". Titulares con una palabra clave en `<em>`. Detalle bilingüe: `饺子` en el pie de foto del hero.
- Licencias de ambas fuentes en `public/assets/`.

## Layout y forma

- Contenedor `.wrap`: `min(100% - 112px, 1240px)`, centrado. Header con borde inferior `--line`.
- Breakpoints home: 960, 700, 520, 365 px. Menú (rem): 24, 30, 42, 48, 56.
- Radios: 8 px en controles; 16 px en el ticket de pedido.
- Tap targets del menú: `min-height: 44px`.
- Secciones de la home: Hero → Platillos destacados → La cocina (galería: foto, video vertical, foto) → Ubicación (2 sucursales + mapa bajo demanda) → Pedidos (CTA).
- Botones: `.button` (header-order), `.primary`, `.light`, `.text-link`.

## Imagen y marca

- Sello `logo-sello.svg`, vectorizado a partir de la carta del restaurante, junto al wordmark en dos líneas "Dumplings / Tap". El icono de la pestaña usa el símbolo compacto `logo.svg`.
- Fotografía real WebP de platillos (`public/assets/platillos/`), banners por categoría (dumplings, fideos, ramen) a 960/2400 px, fotos y video del local. Texturas de bambú. Fondo de la vaporera con cesta, tapa y mano (`steamer-*.webp`).
- Imágenes con `srcset`/`sizes`, `loading="lazy"` fuera del hero, `fetchpriority="high"` en el hero.

## Movimiento (existente)

- Curva firma: `cubic-bezier(.22, .75, .24, 1)`. Hovers 160 ms (color/fondo/`translate`), solo con `(hover: hover)`.
- Home: entrada del wordmark (380 ms), plato (780 ms), sello (380 ms), etiqueta (520 ms); secciones con `[data-reveal]` + IntersectionObserver (480 ms, una vez).
- Menú: **SteamerBook** — la vaporera cae, la tapa vibra (`lid-rattle`, infinito) y se levanta al abrir (1.65 s), con mano y entrada del menú; el carrusel visible repite sus destacados cada 3.5 s y funde las fotos en .55 s. Con movimiento reducido se usan los controles manuales. `cart-appear` .25 s en móvil; contador del pedido con `count-pop`.
- Todo bajo `prefers-reduced-motion: no-preference`; bloque `reduce` que anula animaciones/transiciones.

## Accesibilidad existente

Enlace "Saltar al contenido", `aria-label` en marca y enlaces de sucursales, `aria-labelledby` en secciones, foco visible `outline: 3px solid currentColor`, `lang="es-MX"`, `lang="zh"` en el texto chino, video con `controls`/`playsinline`/`preload="none"`, mapa solo tras clic.

## Contenido fijo (no alterar sin autorización)

Sucursales: Laureles 1 (mar–dom 12:00–19:40) y Plaza Kafeto (mar–dom 12:00–21:40), Tapachula. Pedido por WhatsApp. Redes: Instagram @dumplingstap, Facebook.

## Observaciones (diagnóstico, sin acción)

- Colores y tamaños duplicados fuera de tokens; el ticket y los controles del menú no usan `--red`/`--deep`.
- `--sans` es Arial del sistema: único elemento tipográfico sin identidad propia.
- Archivos CSS minificados parcialmente (propiedades sin `;` final) en `site.css`.
