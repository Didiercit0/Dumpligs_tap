# Auditoría UI/UX — registro consolidado de hallazgos

Fecha: 2026-12-04 · Páginas: `index.html`, `menu.html` · Método: Playwright (Chrome, sesión aislada, Vite propio en 5181 y `vite preview` de `dist/` en 5182), lectura de código (solo lectura), detector de Impeccable (`detect`, motor ya instalado, sin live mode) y revisión visual de las capturas en `screenshots/`.

Skills con evidencia: **PW** = playwright-cli · **IMP** = impeccable (`reference/audit.md`) · **EMIL** = emil-design-eng / animation-performance · **TASTE** = design-taste-frontend (solo criterio, sin scripts).
Estado: **C** comprobado (medido u observado) · **CC** comprobado en código, no observado en ejecución · **H** hipótesis · **E** recomendación estética.

## Impeccable — puntuación (rúbrica de `audit.md`)

| # | Dimensión | Pts | Hallazgo clave |
|---|---|---|---|
| 1 | Accesibilidad | 3/4 | Desborde a 320 px; carrusel automático sin pausa; radios ambiguos. Sin fallos de contraste medibles en texto sobre fondo sólido. |
| 2 | Rendimiento | 3/4 | Imágenes WebP con `srcset`; cubierta del menú pesa ~450 KB; canvas de vapor activo en reposo. |
| 3 | Theming | 2/4 | 108 hex distintos y 146 usos de hex frente a 73 usos de `var()`; no hay tema claro (no se requiere). |
| 4 | Responsive | 3/4 | Un desborde real a 320 px en el menú; objetivos táctiles de 23 px en enlaces del footer y de la barra de escritorio. |
| 5 | Integridad de implementación | 3/4 | Sistema coherente y propio (Shojumaru + vaporera + ticket). Detector: 3 `bounce-easing`, 1 `straggler`; el resto son rasgos de marca. |
| | **Total** | **14/20** | Banda "Bueno" (14–17): atender dimensiones débiles. |

Nota: no se guardó el reporte con `impeccable audit-storage write` porque escribe fuera de `docs/` y puede subirse a una cuenta externa; no estaba autorizado.

**Veredicto de integridad:** pasa. La implementación expresa un sistema propio (tipografía display, tarjeta-ticket, escena de vaporera), no una plantilla intercambiable.

## Detector de Impeccable — triaje

| Regla | Dónde | Veredicto |
|---|---|---|
| `bounce-easing` ×3 | `steamer.css:204,208` (`.3,1.35,.5,1`), `:341` (`.3,1.8,.5,1`) y `.count-pop` | Real pero **justificado** en la caída de la vaporera (teatro de marca, una vez). Se evalúa en MOT-01. |
| `straggler` | `#laureles-1 p` (horario) | Real → UX-08. |
| `hard-offset-shadow` | `figcaption` del hero (sello rojo) | **Rasgo de marca**, se conserva. |
| `kicker-above-heading` ×3-4, `hero-eyebrow-chip` | `.eyebrow` | **Dispositivo de marca** (DESIGN.md), se conserva. |
| `cream-palette`, `radial-halo` | fondo crema / foco de la escena | **Identidad**, se conserva. |
| `overused-font` | `body` (Arial) | Real pero menor; ver TOK-01. |
| `buried-raster` | `img.st-hand` | Falso positivo probable: imagen decorativa fuera de pantalla, recortada (sin scroll horizontal). |

---

# Registro de hallazgos

Distribución: **P0: 0 · P1: 2 · P2: 11 · P3: 9** (22 en total).

## P1

### UX-01 · Menú: desborde horizontal a 320 px
- **Componente:** cabecera de `menu.html` (`.menu-header-actions`, `.menu-info`). **Resolución:** 320×568 (360–430 no desbordan).
- **Evidencia:** `scrollWidth` 335 > 320 en cerrado y abierto; "Información" y su flecha recortadas; "Mi pedido" parte en dos líneas y el contador queda aparte (`menu-320x568-fold.png`, `menu-320-info-open.png`). A 390 la cabecera también envuelve "Mi pedido" (101×62).
- **Impacto:** scroll bidireccional y control cortado en móviles pequeños; incumple WCAG 2.2 **1.4.10 Reflow (AA)**.
- **Detectado por:** PW, IMP. **Confianza:** alta. **Estado:** C.
- **Recomendación:** que el bloque de acciones nunca supere el ancho (reducir el wordmark o el relleno por debajo de 360 px, `white-space: nowrap` en "Mi pedido", o apilar acciones).
- **Archivos:** `src/styles/site.css` (`.nav`, `.brand`), `src/features/menu/menu.css` (`.menu-header-actions`), `src/pages/MenuPage.vue`.
- **Aceptación:** `scrollWidth === innerWidth` en 320, 360 y 390; "Mi pedido N" en una línea; "Información" completo y operable.

### MOT-01 · Apertura de la vaporera: 2,47 s obligatorios antes de ver la carta
- **Componente:** `SteamerBook.vue` + `steamer.css`. **Resolución:** todas (medido a 390).
- **Evidencia:** del toque a "carta utilizable" pasan **2 467 ms** (2 559 ms con red Slow 4G y CPU ×4): `later(2380, reveal)`; durante ese lapso `scene-lock` bloquea el scroll y la tapa/velo corren (`lid-off` 1,65 s + velo 0,76 s). Tras el reveal aún entran `menu-in` (0,65 s) y `head-in` (0,8 s): el contenido termina de asentarse a ~3,2 s. No hay forma de omitirla. Con `prefers-reduced-motion` queda utilizable en 76 ms, lo que prueba que el retardo es solo teatral.
- **Impacto:** quien escanea el QR con hambre y datos limitados espera casi 2,5 s en cada visita y en cada recarga. Va contra el objetivo de PRODUCT.md (de la carta al pedido sin fricción).
- **Detectado por:** EMIL, PW (medición). **Confianza:** alta. **Estado:** C.
- **Recomendación:** conservar la escena pero acortarla (objetivo ≤ 1 s hasta interactuar), hacer la carta interactiva bajo el velo, permitir tocar para omitir y saltar la secuencia si ya se vio en la sesión. Ver Before/After en `AUDITORIA_ANIMACIONES.md`.
- **Archivos:** `SteamerBook.vue` (`openMenu`, timers), `steamer.css`.
- **Aceptación:** primer botón "+ Agregar" tocable en ≤ 1 s desde el toque; la escena completa sigue disponible; reduced-motion sin cambios; sin regresión de foco (el foco llega al `h1`).

## P2

### UX-02 · Radios de sucursal: la opción sin marcar parece rellena
- **Componente:** `OrderSummary.vue` (`.pickup-option`). **Resolución:** 390 (todas por herencia).
- **Evidencia:** la opción sin marcar se dibuja como disco oscuro relleno y la marcada como anillo con punto (`flow-390-ticket.png`, `flow-390-ticket-radio-selected.png`). Causa probable: `color-scheme: dark` en `:root` sobre una tarjeta clara. El borde y fondo de la tarjeta marcada sí cambian.
- **Impacto:** ambigüedad en el paso que decide dónde se recoge el pedido; con ninguna marcada ambas parecen activas.
- **Detectado por:** PW (observado), IMP, TASTE. **Confianza:** alta en el síntoma, media en la causa. **Estado:** C.
- **Recomendación:** fijar `color-scheme: light` en el ticket o dibujar el radio con tokens existentes.
- **Archivos:** `menu.css` (`.ticket`, `.pickup-option`). **Aceptación:** sin marcar = anillo vacío; marcada = anillo + punto; contraste del indicador ≥ 3:1 (WCAG 1.4.11).

### UX-03 · "+ Agregar" es la acción principal y parece un enlace de 13 px
- **Componente:** `DishRow.vue`, `.add-dish`. **Resolución:** todas; más notorio ≥ 768.
- **Evidencia:** estilo calculado: fondo transparente, sin borde, 13,3 px, color `rgb(128,46,35)`; caja táctil 82×44 (correcta). A 1440 queda muy lejos del nombre y del precio (`menu-1440x900-open-fold.png`).
- **Impacto:** la acción más repetida de la carta tiene el peso visual más bajo; el ojo la encuentra por exploración.
- **Detectado por:** IMP, TASTE, EMIL. **Confianza:** alta. **Estado:** C (peso visual: E).
- **Recomendación:** dar contenedor (relleno con `--red`/`--deep` o contorno 1 px), 14–16 px, y agrupar precio y botón. Respetar el lenguaje de `.choose button` ya existente.
- **Archivos:** `menu.css` (≈ línea 716), `DishRow.vue`. **Aceptación:** reconocible como botón en capturas a 390 y 1440; ≥ 44 px; contraste de texto ≥ 4,5:1.

### UX-04 · Carrusel de destacados con avance automático sin pausa
- **Componente:** `MenuBanner.vue`. **Resolución:** todas.
- **Evidencia (código):** `setInterval` cada 5 s; solo se detiene con foco de teclado en el enlace, fuera de pantalla o pestaña oculta. No hay botón de pausa ni se detiene con puntero/toque; la rotación no consulta `prefers-reduced-motion` (solo desaparecen las transiciones CSS). No se observó el avance en ejecución.
- **Impacto:** contenido que cambia solo mientras el cliente lee precios; riesgo con WCAG **2.2.2 Pausar, detener u ocultar (A)**.
- **Detectado por:** IMP. **Confianza:** media. **Estado:** CC.
- **Recomendación:** pausar con hover/touch/foco en cualquier control, añadir botón pausa y no rotar con reduced-motion.
- **Archivos:** `MenuBanner.vue`. **Aceptación:** control de pausa operable por teclado; sin rotación con reduced-motion.

### FLOW-01 · Al recargar, el pedido persiste pero la carta vuelve a cerrarse
- **Evidencia:** tras `goto` (equivalente a recarga) el contador conserva 2 productos, sucursal e indicaciones (sessionStorage) pero `details.open === false` y no hay hash: el cliente debe abrir la vaporera otra vez (+2,5 s, MOT-01).
- **Impacto:** el cliente que vuelve de WhatsApp o recarga al ver "Mi pedido 2" no llega a su ticket sin repetir la escena. "Mi pedido" sí abre y lleva a `#pedido`.
- **Detectado por:** PW. **Confianza:** alta. **Estado:** C.
- **Recomendación:** si hay pedido guardado, abrir la carta directamente (sin escena). **Archivos:** `MenuPage.vue` (`opened`), `useOrder.ts` (solo lectura del conteo; no cambia la lógica). **Aceptación:** con pedido guardado, `menu.html` abre con la carta visible y sin `scene-lock`.

### UX-05 · Primera pantalla del menú dominada por la promoción
- **Evidencia:** el banner ocupa ~320 px (`menu-390x844-open-fold.png`, `menu-320x568-open-fold.png`); a 320×568 la primera pantalla muestra una sola fila de platillo. La nota "Válidas de martes a viernes" aparece en el banner de promociones, pero el cliente aún no ha llegado a los platillos regulares.
- **Impacto:** cuesta ver precios y productos; con el catálogo de 39 platillos, el scroll inicial es mayor.
- **Detectado por:** PW, IMP, TASTE. **Confianza:** media. **Estado:** C (visual) / E (decisión).
- **Recomendación:** reducir alto del banner en móvil (≈ 160–200 px) o dejar el índice de categorías adherido arriba. **Archivos:** `banner.css`, `menu.css`. **Aceptación:** ≥ 2 filas de platillo en la primera pantalla a 390×844.

### MOT-02 · Animación de entrada ligada al scroll en cada foto de platillo
- **Evidencia (código):** `steamer.css` `.dish-main img { animation: dish-photo-in; animation-timeline: view() }` (opacidad + `translateX(-18px)`) en las fotos de la carta.
- **Impacto:** movimiento en la acción más frecuente (recorrer la carta). Usa `transform`/`opacity` (barato), pero distrae y añade ruido al escanear.
- **Detectado por:** EMIL. **Confianza:** media. **Estado:** CC (no se capturó a mitad de scroll).
- **Recomendación:** retirar; mantener la carta quieta. **Archivos:** `steamer.css`. **Aceptación:** fotos visibles sin desplazamiento ni fundido al hacer scroll.

### MOT-03 · Sin estado `:active` ni transiciones en los controles del menú
- **Evidencia (código):** `menu.css` define `:hover`/`:focus-visible` pero ninguna `transition` ni `:active` en `.add-dish`, `.qty button`, `.choose button`, selects y tabs; `.button` del home solo desplaza 1–2 px. La única retroalimentación de "agregar" es el texto "✓ Agregado" durante 900 ms (más contador con `count-pop`).
- **Impacto:** en táctil el botón no "responde" al presionar; la confirmación depende de leer un texto pequeño.
- **Detectado por:** EMIL. **Confianza:** alta (código). **Estado:** CC.
- **Recomendación:** `transform: scale(.97)` en `:active`, transición 120–160 ms. **Archivos:** `menu.css`. **Aceptación:** respuesta visible al toque en 390 px; sin `transition: all`.

### A11Y-01 · Objetivos táctiles de 23 px en enlaces de texto
- **Evidencia:** `Ubicación/Instagram/Facebook/WhatsApp` del footer 66×23 (320–768) y navegación de escritorio 23 px de alto; "Menú" del header móvil 36×42.
- **Impacto:** WCAG 2.2 **2.5.8 (AA)** pide 24×24 salvo excepción de espaciado; 23 px queda justo por debajo y la excepción no se calculó. Buena práctica adicional: 44 px.
- **Detectado por:** PW (medición), IMP. **Confianza:** media. **Estado:** H (cumplimiento depende del espaciado).
- **Archivos:** `site.css` (`nav a`, `.social a`, `.legal-links`). **Aceptación:** `min-height: 44px` en enlaces móviles del header/footer.

### A11Y-02 · Texto al 200 %: el título del hero se corta
- **Evidencia:** con `html{font-size:200%}` a 390 px, `scrollWidth` 511 y "Dumplings" recortado (`home-390-textsize200-fold.png`). Simulación por tamaño raíz, no un zoom de navegador real.
- **Impacto:** WCAG **1.4.4 Cambio de tamaño del texto (AA)** / 1.4.10.
- **Detectado por:** PW, IMP. **Confianza:** media. **Estado:** C (en simulación) / H (en dispositivo).
- **Archivos:** `site.css` (`h1`, `.hero-inner`). **Aceptación:** sin pérdida de contenido ni scroll horizontal a 200 %.

### UX-06 · Error de sucursal solo como burbuja nativa
- **Evidencia:** pulsar "Continuar en WhatsApp" sin sucursal no navega (0 solicitudes a wa.me, URL igual) y muestra la burbuja nativa "Selecciona una de estas opciones." sobre el radio (`flow-390-nobranch.png`). Sin mensaje persistente en el ticket.
- **Impacto:** el error desaparece al tocar fuera; en lector de pantalla depende del navegador.
- **Detectado por:** PW, IMP. **Confianza:** media. **Estado:** C.
- **Recomendación:** mensaje en línea bajo el `fieldset` con `role="alert"`. **Archivos:** `OrderSummary.vue`, `menu.css`. **Aceptación:** mensaje visible y anunciado; foco al primer radio.

### PERF-01 · Peso de la cubierta del menú y LCP en red lenta simulada
- **Evidencia (lab, `dist/` vigente al 2026-12-03, Chrome local):** red local sin límite: FCP 88–92 ms, LCP 88–124 ms. Con Slow 4G (1,6 Mbps, 150 ms) y CPU ×4: home FCP 652 ms, **LCP 3 452 ms**, 784 KB, 14 solicitudes; menú FCP 724 ms, **LCP 3 724 ms**, 695 KB, 11 solicitudes (`steamer-basket.webp` 261 KB + `steamer-lid.webp` 190 KB antes de ver nada). Abrir la carta descarga 565 KB más.
- **Impacto:** en datos móviles lentos la cubierta tarda ~3,7 s en pintar su imagen principal. **No son métricas de usuarios reales** (ver `AUDITORIA_RENDIMIENTO.md`).
- **Detectado por:** PW, EMIL (animation-performance), IMP. **Confianza:** media (lab). **Estado:** C (lab).
- **Recomendación:** variantes más ligeras de `steamer-*.webp` para móvil, `fetchpriority` en la imagen principal y `preload` de la fuente display. **Archivos:** `public/assets/steamer-*.webp`, `SteamerBook.vue`, `menu.html`. **Aceptación:** cubierta < 300 KB en 390 px; LCP lab en Slow 4G < 2,5 s (misma configuración).

## P3

- **UX-07 · Home a 768 px, rejilla "De la carta" con tarjeta huérfana.** Dos columnas y la tercera tarjeta sola, con media fila vacía (`home-768x1024-full.png`). *PW, TASTE. Confianza alta. Estado C.* Archivo: `HomeFeaturedDishes.vue`/`site.css`. Aceptación: 3 columnas o composición equilibrada a 768.
- **UX-08 · Horarios con salto "p. / m."** El horario se parte entre "p." y "m." a 768 y 390; detector `straggler`. *PW, IMP. Confianza alta. Estado C.* Archivo: `src/data/branches.ts` (dato) o CSS `text-wrap`; usar espacios de no separación. Aceptación: sin viuda en horarios.
- **PERF-02 · CLS 0,031 en el menú (0,005 en home) por el cambio de fuente.** Fuentes de las cabeceras: `menu-main, menu-header-actions, brand` se desplazan al cargar Shojumaru/Chakra Petch (`font-display: swap`). Debajo del umbral "bueno" (0,1) pero medible. *PW, EMIL. Confianza media. Estado C (lab).* Archivos: `site.css`, `menu.html`. Aceptación: CLS ≤ 0,01.
- **PERF-03 · Canvas de vapor a 60 fps en reposo.** En la cubierta cerrada `requestAnimationFrame` corre a ~60 fps con un canvas 390×780; se pausa fuera de pantalla (`IntersectionObserver`). No se midió consumo de batería. *EMIL. Confianza baja. Estado H.* Archivo: `steam.ts`. Aceptación: reducir a 30 fps en reposo o detener tras N segundos.
- **TOK-01 · Colores fuera de tokens.** 108 valores hex distintos y 146 usos de hex frente a 73 `var()` en `src/styles` y `src/features/menu/*.css`. *Real, no estético:* ticket (`#fff8ed`/`#302019`), controles (`#36231d`, `#976b51`), selects (`#fff7e8`), rojos de hover (`#8b3025`, `#782a20`…) varían entre sí por pocos puntos. *Justificado:* verde de "Continuar en WhatsApp" (`#365749`, acción externa distinta del rojo de marca), crema del ticket, sello del hero. Nota: DESIGN.md habla de "≈50"; la medición correcta es 108 (corrección pendiente de autorización, no se modificó). Detectado por IMP. Estado C. Aceptación: tokens para crema/ticket/rojo-hover/tinta y ≤ 40 hex literales sin justificar.
- **ASSET-01 · Activos pesados o sin uso.** `public/assets/entrada-local.mp4` (5,2 MB) no está referenciado en `src`, `index.html` ni `menu.html`; `mesa-local.mp4` (8,1 MB) usa `preload="none"` (correcto) pero el `<video>` no tiene pista de subtítulos (`tracks: 0`); relevante para WCAG 1.2.x solo si el audio contiene voz (no se verificó). *PW, IMP. Confianza media. Estado C (sin uso) / H (subtítulos).* Aceptación: eliminar o enlazar el activo; confirmar si requiere subtítulos.
- **A11Y-03 · Indicadores de foco inconsistentes.** Enlaces y tabs usan anillo propio de 2–3 px; "+ Agregar" y "Información" usan el `outline: auto` del navegador. Todos visibles. La cubierta tiene un anillo punteado propio (observado en `kbd-390-cover-focus.png`). *PW. Confianza alta. Estado C.* Aceptación: un único estilo de foco con contraste ≥ 3:1.
- **TASTE-01 · Filas sin foto junto a filas con foto.** En la carta, algunos platillos tienen miniatura de 72 px y otros no, y la alineación del nombre cambia (`menu-390x844-open-full.png`). Estético. *TASTE, IMP. Estado E.* 
- **TASTE-02 · Mensaje de "hecho en casa / receta original china" repetido.** Aparece en el eyebrow, el h1, la sección "La cocina" y el sello; además hay aire vacío bajo "De la carta" a 1440. *TASTE. Confianza media. Estado E.* PRODUCT.md deja abierta la afirmación de "receta original china": **no cambiar copy sin autorización**.

---

## Lo que ya funciona (por skill)
- **TASTE:** identidad inconfundible y no genérica (Shojumaru + wordmark en dos líneas + sello 饺子 + vaporera real); fotografía real de platillos; ticket claro como contrapunto; sección de ubicación honesta con mapa bajo demanda.
- **IMP:** `lang="es-MX"`, `lang="zh"`, enlace "Saltar", landmarks y encabezados jerárquicos (home y menú: h1 → h2 → h3 sin saltos), `aria-label` en cantidades, `role="status"` para la retroalimentación, foco enviado al `h1` al abrir por teclado, objetivos de 44 px en el menú abierto (único elemento bajo 44: el logo, 148×38), cero errores de consola, cero desbordes a ≥ 360 px.
- **EMIL:** `prefers-reduced-motion` ya reduce la apertura a 76 ms y a 0 animaciones; la mayor parte del movimiento usa `transform`/`opacity`; el vapor se detiene fuera de pantalla.
