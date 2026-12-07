# Propuesta de animaciones (principios de Emil Kowalski)

Skills aplicadas: `emil-design-eng`, `animate` (gate de frecuencia, curvas y duraciones de sus tablas), `choreograph` (relaciones entre movimientos) y `mobile-native` (táctil). Estado actual medido en `../../audits/ui-ux/AUDITORIA_ANIMACIONES.md`. **Nada de esto está implementado.** Los valores de curva y duración salen de las tablas de las skills; no se inventaron curvas. Las curvas del proyecto (`cubic-bezier(.22,.75,.24,1)` en el home) se conservan donde ya funcionan.

Tokens propuestos (a extender, no a duplicar): `--ease-out: cubic-bezier(.23,1,.32,1)` · `--ease-in-out: cubic-bezier(.77,0,.175,1)` · `--ease-drawer: cubic-bezier(.32,.72,0,1)`.

**Marco por superficie:** el **home** se ve una vez (puede ser expresivo, ≤ 800 ms); el **menú** se usa varias veces por visita (rapidez primero; ≤ 160–250 ms en controles; la escena de la vaporera es la excepción identitaria, limitada).

## Convención de fichas
Propósito · Disparador · Duración · Easing · Propiedades · Táctil · `prefers-reduced-motion` · Impacto estimado · Aceptación. "Impacto estimado" es una predicción de diseño, **no una medición**.

## A. Vaporera (alternativas, sin elegir una definitiva)

### A0. Secuencia actual (Before)
Toque → `scene-lock` → tapa `lid-off` 1,65 s + velo 0,76 s + `menu-in` 0,65 s + `head-in` 0,8 s; utilizable a 2 467 ms (medido). Reduced-motion: utilizable a 76 ms.

### A1. V1 "Destapar rápido" (recomendada con V3)
| Campo | Propuesta |
|---|---|
| Propósito | **Delight** acotado + **spatial consistency** (la carta sale de la cesta) en el primer uso |
| Disparador | `click`/`pointerup` en la cubierta, arrastre ≥ 72 px (se conserva) o Enter/Espacio |
| Duración | Total ≈ 900 ms: tapa 0–700 ms; vapor burst 150 ms; **la carta se revela a 450 ms** (bajo el velo) y es operable de inmediato; velo 0–500 ms |
| Easing | Tapa: `--ease-in-out`; velo: `--ease-out` salida; revelado: `--ease-out` |
| Propiedades | `transform` y `opacity` (tapa, mano, velo, carta). Eliminar `filter` de arranque si no aporta |
| Táctil | Un segundo toque **omite** (termina el estado a su valor final); el arrastre mantiene la progresión 1:1 existente (`--p`) |
| Reduced-motion | Sin tapa ni velo: la carta aparece con fundido de opacidad ≤ 100 ms (hoy 76 ms; no empeorar) |
| Impacto estimado | De 2,47 s a ≈ 0,5–0,9 s hasta poder tocar "+ Agregar" |
| Aceptación | Medición con el mismo script: `add-dish` visible y no bloqueado ≤ 1 000 ms; sin `scene-lock` tras el reveal; foco al `h1` |
| Coreografía (`choreograph`) | **Lead:** tapa. **Support:** vapor y velo (parallel, no secuencial). **Decoración:** mano `st-hand` (solo opacidad). **Static:** carta y encabezados, que **no** se animan después (se elimina `menu-in`/`head-in` o se reducen a ≤ 150 ms). Una entrada por contenedor. |

### A2. V2 "Cubierta como cabecera"
Propósito: carta visible desde el primer instante. La vaporera ocupa ≈ 40 % superior; la carta se muestra debajo; tocar o arrastrar "destapa" y colapsa la escena (`transform`/`opacity`, 300–400 ms `--ease-drawer`). Táctil: arrastre 1:1 con spring (`duration .5, bounce .2`) e interrumpible. Reduced-motion: colapso instantáneo. **Impacto:** el cliente puede ignorar la escena; **riesgo:** reestructura `SteamerBook.vue` y el scroll. Aceptación: categorías visibles sin interacción; la escena sigue disponible.

### A3. V3 "Completa una vez por sesión"
Propósito: no repetir el espectáculo. Disparador: carga de `menu.html` con la marca de sesión "escena vista" (`sessionStorage`), o con pedido guardado, o con hash. Duración: fundido de 120–160 ms `--ease-out` (opacidad). Táctil: sin gesto. Reduced-motion: sin fundido. **Impacto:** resuelve FLOW-01 (recarga/regreso de WhatsApp). Aceptación: con marca → carta abierta sin `scene-lock`; sin marca → V1.

### A4. Llegada de la cubierta (steamer-drop) y reposo
| Before | After |
|---|---|
| `steamer-drop 1.1s .25s cubic-bezier(.3,1.35,.5,1)` (rebote) + `stage-light 1.4s` | Caída ≈ 600–700 ms, sin retraso inicial; mismo rebote reducido (≈ `1.15`) o `--ease-out`; foco de escena en 600 ms |
| `lid-rattle 3.6s infinite` + canvas a 60 fps constantes | Rattle 2 veces y se detiene; canvas a 30 fps o pausa a los 6–8 s sin interacción (`IntersectionObserver` ya detiene fuera de pantalla) |

Propósito: bienvenida + invitación al gesto. Reduced-motion: cubierta estática (ya ocurre). Impacto: menos espera hasta que "Toca o desliza" sea actuable y menos CPU en reposo. Aceptación: cubierta interactiva ≤ 700 ms; CPU idle medido menor que el actual (a medir).

## B. Menú (frecuente: rápido y sutil)

| Animación | Propósito | Disparador | Duración · easing | Propiedades | Táctil | Reduced-motion | Impacto | Aceptación |
|---|---|---|---|---|---|---|---|---|
| **Botón Agregar / stepper (nuevo)** | Feedback | `pointerdown` / `:active` | 120–160 ms · `--ease-out` | `transform: scale(.97)` | `touch-action: manipulation`; sin `:hover` al tocar (`@media (hover:hover) and (pointer:fine)`) | Igual (es mínimo y comprensible) | Respuesta inmediata al toque | Presión visible; sin `transition: all` |
| **Sello rojo al agregar (nuevo, C)** | Confirmación | Agregar | 160 ms entrada `scale(.9)→1` + `opacity`; 700 ms visible; 120 ms salida · `--ease-out` | `transform`, `opacity` | Sin cambios | Sin escala: solo opacidad | Confirmación más clara que "✓ Agregado" | Visible ≥ 600 ms; texto accesible `role="status"` |
| **"✓ Agregado" / contador `count-pop`** | Estado | Agregar | Mantener 900 ms; `count-pop` ≤ 200 ms con menos rebote | `transform` | — | Sin pop; el número cambia | Conserva la voz actual | Contador legible sin animación |
| **Foto de platillo `dish-photo-in` (quitar)** | — (no tiene propósito en una superficie frecuente) | Scroll | — | — | — | — | Menos ruido al recorrer 39 platillos | Fotos quietas al hacer scroll |
| **Índice: indicador activo (nuevo)** | Estado / spatial | Scroll por sección o toque | 200 ms · `--ease-in-out` | `transform: translateX` + `scaleX` de una barra | `scroll-snap` opcional en la tira | Cambio sin deslizar | Posición clara | Indicador sigue la sección visible sin retraso |
| **Dock "Revisar mi pedido"** | Aviso | Primer producto | `cart-appear` 250 ms ease-out (existente) → 200 ms `--ease-out` | `opacity`, `transform` | — | Sin movimiento | Se conserva | Sin salto de layout |
| **Línea eliminada del ticket (nuevo)** | Evitar cambio brusco | `−` hasta 0 | 120 ms · `--ease-out` salida | `opacity`; la línea sale del flujo al instante para que las demás suban sin pausa (`choreograph`: "together") | — | Sin fundido | Elimina el hueco tardío | Sin pérdida de foco (ya existe `emptyFocus`) |
| **Selección de radio / chip (nuevo)** | Estado | Selección | 140 ms · `ease` (color/borde) | `background-color`, `border-color`, `box-shadow` mínimo | `:active` scale .98 | Igual | Estado inequívoco | Contraste del indicador ≥ 3:1 |
| **Error en línea (nuevo)** | Estado | Envío sin sucursal | 160 ms · `--ease-out` | `opacity` + `translateY(-4px)→0` | — | Solo opacidad | Error visible y anunciado | `role="alert"` |
| **Carrusel de destacados** | Preview | Reloj / controles | Fundido 400 ms (existente) | `opacity`, `translateY(8px)` | Pausa al tocar | **Sin rotación automática** | Corrige UX-04 | Botón de pausa; sin autoavance bajo reduce |
| **Apertura de categoría por hash** | Orientación | Toque en índice | Desplazamiento instantáneo con `scroll-margin-top` correcto (sin `scroll-behavior: smooth` en una lista de 39 platillos) | — | — | Sin animación | Rapidez | Título pegado bajo el índice |

## C. Home (expresivo, pero puntual)
| Animación | Propósito | Disparador | Duración · easing | Propiedades | Táctil | Reduced-motion | Impacto | Aceptación |
|---|---|---|---|---|---|---|---|---|
| Entrada de wordmark, foto y sello (existentes) | Delight / jerarquía | Carga | 380–780 ms · `(.22,.75,.24,1)` | `transform`, `opacity` | — | `animation: none` (global) → mejor: fundido de opacidad corto | Se conserva | Sin salto al activarse |
| Vapor sobre el plato (nuevo, C) | Conexión con la vaporera | Carga, una vez | ≈ 1,4 s · `--ease-out` | `opacity`, `transform: translateY` en 2 capas difuminadas | Sin interacción | Estático o ausente | Identidad más memorable | Sin repintados continuos (se detiene al terminar) |
| Revelado de sección `data-reveal` (existente) | Orientación | Entrada al viewport | 480 ms ease-out → `--ease-out` | `opacity`, `transform` | — | Sin movimiento | Se conserva, una vez por sección | Contenido visible sin JS de observer |
| Hover de botones (existente) | Feedback | `:hover`/`:active` | 160 ms | `translate` | Solo `(hover:hover)`; `:active` en táctil | Sin desplazamiento | Se conserva + `scale(.97)` en `:active` | — |
| Barra de acción móvil (nuevo, B) | Acceso | Pasar el hero | 200 ms · `--ease-out` | `transform: translateY(100%)→0`, `opacity` | — | Aparición con opacidad | CTA siempre accesible | No tapa contenido (safe-area, `env(safe-area-inset-bottom)`) |
| Transición de documento home→menú (nuevo, C) | Continuidad | Navegación | ≈ 180 ms fundido | `@view-transition` | — | Desactivada | Fluidez percibida | Navega igual sin soporte |

## D. Reduced-motion: criterio global
El bloque actual `animation: none !important; transition: none !important` elimina también transiciones útiles. **Propuesta:** quitar movimiento y escalas, conservar fundidos de opacidad ≤ 150 ms y los cambios de estado (color, borde). Aceptación: `document.getAnimations()` no incluye animaciones de `transform` bajo `reduce`, pero "✓ Agregado" y el error siguen transicionando por opacidad.

## E. Rendimiento y validación
- Solo `transform`/`opacity` en lo nuevo; ningún `transition: all`; `will-change` únicamente si una grabación demuestra un salto de 1 px.
- Validar con: tiempo hasta carta operable (script de Etapa 2), CLS (≤ 0,01), `getAnimations()`, grabación de pantalla a 0,25× y **prueba en un teléfono real** (decisión D10).
- Revisión formal: `/review-animations` (solo la puedes lanzar tú) al terminar el Bloque E, sobre `steamer.css`, `SteamerBook.vue` y `menu.css`.

## F. Before/After resumido (formato Emil)
| Before | After | Why |
|---|---|---|
| Apertura 2 467 ms con scroll bloqueado | V1 ≈ 900 ms, carta operable a ≈ 450 ms bajo el velo; toque para omitir | Un gesto que se repite a diario no debe costar 2,5 s |
| `lid-off 1.65s` + `menu-in .65s` + `head-in .8s` | `lid` 700 ms + sin segunda entrada | Una entrada por contenedor; no animar contenido ya utilizable |
| `dish-photo-in` ligado al scroll en 39 fotos | Retirar | Movimiento en la superficie más frecuente |
| `.add-dish` sin `:active` ni transición | `transition: transform 140ms var(--ease-out)` + `scale(.97)` | El botón debe sentirse escuchado |
| `opacity .56s ease-in` en eyebrow/cue de la escena | `--ease-out` | `ease-in` se siente lento |
| `steamer-drop 1.1s + .25s` rebote 1,35 | 600–700 ms sin retraso, rebote reducido | La cubierta debe ser accionable antes |
| Canvas de vapor 60 fps en reposo | 30 fps o pausa tras 6–8 s | CPU y batería |
| Carrusel `setInterval` 5 s sin control | Pausa (toque/hover/botón), sin rotación bajo reduce | WCAG 2.2.2 |
| Reduced-motion global `none !important` | Fundidos de opacidad cortos | "Menos, no nada" |
