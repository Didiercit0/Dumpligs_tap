# Plan de implementación (Etapa 4, a aprobar por bloques)

Nada se ejecuta hasta que elijas dirección (A/B/C) y autorices la Etapa 4. El plan asume la alternativa **B** (ver `ALTERNATIVAS_DE_DISENO.md`); para A se omiten los ítems marcados *(B)*; para C se añaden los de C.

## Reglas comunes a todos los bloques
- **Pre-requisito D1 (bloqueante):** `src/`, `index.html`, `menu.html`, `package.json`, `vite.config.ts` y `build/` **no están en Git** (último commit `8dd1f4f` de un sitio anterior). Antes de editar: commit base en una rama `baseline-vue` (acción tuya o autorización explícita). Sin ese respaldo, la única reversión sería manual.
- Una rama por bloque (`bloque-a`, `bloque-b`…) y un commit por cambio lógico; `git revert`/descartar la rama revierte el bloque. No se toca `dist/` ni `.openai/` salvo que lo pidas (Vercel genera `dist` en el build: `buildCommand: npm run build`).
- Cada bloque: `npm run build` (`vue-tsc --noEmit && vite build`) en un directorio de salida temporal o previo aviso; capturas antes/después a 320, 390, 768 y 1440; consola sin errores; reduced-motion; el mismo script de totales y de mensaje de WhatsApp (comparar el enlace decodificado antes/después).
- Cada tarea cierra con el bloque **"Skills usadas"** (CLAUDE.md): skill, instrucciones aplicadas, qué cambió, qué se descartó.
- Antes de editar UI, Impeccable exige leer `reference/craft-floor.md`; se respeta `DESIGN.md` por encima de las "house rules" de Taste.
- No tocar `catalog.json`, `branches.ts` (datos), precios ni textos fácticos sin aprobación.

## Bloque A — Problemas P1 (≈ 1–2 días)
- **Hallazgos:** UX-01, MOT-01, FLOW-01.
- **Cambios:** (1) Cabecera del menú en una fila a 320/360/390, "Mi pedido N" `nowrap`, desplegable alineado al viewport, cabecera fija (*B*); (2) Vaporera V1 (≈ 900 ms, carta operable a ≈ 450 ms, toque omite) + V3 (marca de sesión → apertura directa y apertura directa con pedido guardado o con hash).
- **Archivos:** `src/features/menu/SteamerBook.vue` (timers, `openMenu`), `steamer.css`, `src/pages/MenuPage.vue` (`opened` inicial), `menu.css`/`site.css` (cabecera). **No** `useOrder.ts`.
- **Dependencias:** D1, D3 (aprobar V1/V3 o la alternativa).
- **Riesgos:** pérdida de foco o de `scene-lock` mal liberado; el arrastre táctil (`--p`, `--opening-p`) puede romperse al acortar la secuencia; regresión de reduced-motion.
- **Skills:** emil (`animate`, `choreograph`, `animation-performance`), impeccable (`adapt`), playwright.
- **Aceptación:** `scrollWidth === innerWidth` a 320; carta operable ≤ 1 000 ms (script de Etapa 2); reduced-motion ≤ 100 ms; foco al `h1`; con pedido guardado abre directo sin escena.
- **Pruebas:** medición de tiempos (normal y Slow 4G + CPU ×4), drag táctil emulado, teclado (Enter/Espacio), recarga, regreso desde `wa.me` (intercepción), 4 anchos.
- **Reversión:** revertir el commit del bloque; la secuencia anterior está íntegra en el commit base.

## Bloque B — Usabilidad y accesibilidad (≈ 2–3 días)
- **Hallazgos:** UX-02, UX-04, UX-06, A11Y-02, A11Y-03, A11Y-01 (buena práctica), CONTR-01, UX-05 (altura del banner).
- **Cambios:** radios con tokens y `color-scheme: light` en el ticket; error de sucursal en línea con `role="alert"`; carrusel sin autoavance o con pausa (y sin rotación bajo reduce); `.wrap` sin 112 px fijos en móvil y titulares que envuelven (texto al 200 %); foco único (anillo 3 px tokenizado); objetivos ≥ 44 px en header/footer móviles; scrim del banner para la nota; banner 160–200 px en móvil.
- **Archivos:** `OrderSummary.vue`, `MenuBanner.vue`, `menu.css`, `banner.css`, `site.css`, `site-info.css`.
- **Dependencias:** ninguna fuerte (puede ir antes o en paralelo con A salvo la cabecera).
- **Riesgos:** cambios de espaciado que desplacen elementos en otras resoluciones; el error en línea no debe cambiar la validación `required` nativa (solo su presentación).
- **Skills:** impeccable (`harden`, `adapt`, `clarify`), emil (`mobile-native`), playwright.
- **Aceptación:** radio sin marcar = anillo vacío; error persistente y anunciado; carrusel con control de pausa operable por teclado; sin desborde con fuente del navegador al 200 % (home y menú); foco visible y consistente; 2+ filas de platillo en 390×844.
- **Pruebas:** repetir verificaciones de Etapa 3 (fuente al 200 %, zoom 200/400 %, espaciado 2.5.8, contraste sobre foto, carrusel con y sin reduce); recorrido por teclado del ticket; lector de pantalla (no probado hasta hoy).
- **Reversión:** commits por tarea; revertir el que cause regresión.

## Bloque C — Evolución visual de la página principal *(B)* (≈ 2–3 días)
- **Hallazgos:** UX-07, UX-08, UX-09, UX-10, TASTE-02 (copy pendiente D8).
- **Cambios:** cabecera con 4 enlaces a 700–960 px y CTA compacto móvil; hecho duro en el hero; tarjetas "De la carta" uniformes, 3 columnas a 768 y enlaces a categoría (D6); riel de bambú; sucursales como tarjetas con estado abierto/cerrado; footer de 44 px; botón de mapa en el sistema; *(C)* vapor y transición de documento.
- **Archivos:** `HomePage.vue`, `HomeFeaturedDishes.vue`, `homeMotion.ts`, `site.css`, `site-info.css`.
- **Dependencias:** Bloque B (botones/tokens), D6 (para enlaces profundos), D8 (copy).
- **Riesgos:** romper el ritmo de color; el estado abierto/cerrado introduce lógica de hora (zona `America/Mexico_City`); el riel de bambú añade peso si no se optimiza.
- **Skills:** taste (criterio de composición y "place"), impeccable (`layout`, `typeset`, `polish`), emil (`choreograph`), playwright.
- **Aceptación:** sin viudas ni tarjetas huérfanas en 320–1920; hecho duro visible sin scroll a 390×844; cero desborde; dato de horarios idéntico al de `branches.ts`.
- **Pruebas:** capturas a 8 resoluciones y comparación con las de Etapa 2; comprobar "abierto/cerrado" con fechas simuladas (lunes, mar 11:59, mar 12:00, dom 19:40/21:40).
- **Reversión:** por tarea; el hero y las tarjetas son independientes de las sucursales.

## Bloque D — Evolución visual del menú digital *(B)* (≈ 3–4 días)
- **Hallazgos:** UX-03, TASTE-01, UX-05, ASSET-01 (opcional), índice sin posición, valor del `select`.
- **Cambios:** índice con `aria-current` y desplazamiento correcto; anatomía única de fila (foto o sello 餃); chips de opciones (≤ 4) y `select` si hay más; botón "Agregar" con contenedor + stepper inline; dock con total; vista previa del mensaje (D4); estado vacío con botón "Ver la carta".
- **Archivos:** `DishRow.vue`, `MenuCatalog.vue`, `OrderSummary.vue`, `MenuPage.vue`, `menu.css`; `useOrder.ts` **solo** para un `computed` de lectura con el texto del mensaje (D4, si se aprueba).
- **Dependencias:** Bloque B y D4/D5.
- **Riesgos:** el más alto del plan: totales, cantidades por nombre (`orderItemName`) y mensaje no deben cambiar; accesibilidad de chips (rol `radiogroup`); foco al reemplazar "Agregar" por stepper.
- **Skills:** impeccable (`shape`, `layout`, `harden`), taste (jerarquía de platos), emil (`animate`, `mobile-native`), playwright.
- **Aceptación:** misma URL decodificada de WhatsApp antes/después en un conjunto fijo de pedidos; totales correctos con opciones y cantidades altas; cero desborde a 320; foco predecible tras agregar/quitar.
- **Pruebas:** el script de Etapa 3 a 320/390/768/1440 + matriz de opciones del catálogo (todas las categorías con opciones), teclado completo, `sessionStorage` bloqueado.
- **Reversión:** commit del bloque independiente; si falla el stepper se mantiene "Agregar" simple.

## Bloque E — Animaciones y microinteracciones (≈ 2–3 días)
- **Hallazgos:** MOT-02, MOT-03, PERF-03, reduced-motion global, `ease-in` en `.scene-eyebrow/.touch-cue`.
- **Cambios:** quitar `dish-photo-in`; `:active` + `transition` de 140 ms en controles; sello rojo (C); estados de radio/chip; línea eliminada del ticket; pausa/30 fps del vapor; reduced-motion con fundidos cortos; tokens de easing compartidos.
- **Archivos:** `menu.css`, `steamer.css`, `steam.ts`, `site.css`.
- **Dependencias:** Bloques A y D (los nuevos controles).
- **Riesgos:** regresiones de gesto táctil; fatiga de movimiento si se añaden efectos; cambios de CPU solo verificables en dispositivo.
- **Skills:** emil (`animate`, `choreograph`, `animation-performance`), **tú:** `/review-animations` al terminar, playwright.
- **Aceptación:** `document.getAnimations()` sin `transform` bajo reduce; sin `transition: all`; pulsación visible en 390 px; CPU en reposo menor que la línea base (medida igual que hoy: ~60 fps de rAF).
- **Pruebas:** grabación a 0,25×, medición de rAF en reposo, CLS, prueba en un teléfono real (D10).
- **Reversión:** cada animación en su commit.

## Bloque F — Rendimiento y consistencia de estilos (≈ 2 días)
- **Hallazgos:** PERF-01, PERF-02, TOK-01, ASSET-01.
- **Cambios:** variantes móviles de `steamer-basket/lid`; `preload` de fuente display y de la imagen de cubierta; tokens para crema/ticket/rojo-hover/tinta y reducción de hex literales (108 hoy); retiro o enlace de `entrada-local.mp4` (**no se elimina nada sin tu OK**); decisión sobre subtítulos del video; corrección de DESIGN.md (108 colores en lugar de ≈ 50) tras aprobación.
- **Archivos:** `public/assets/*`, `index.html`, `menu.html`, `site.css`, `menu.css`, `DESIGN.md`.
- **Dependencias:** Bloque B (para no migrar tokens dos veces).
- **Riesgos:** cambios sutiles de color; imágenes recomprimidas que pierdan calidad.
- **Skills:** impeccable (`optimize`, `extract`, `polish`), emil (`animation-performance`, `fix-layout-shift`: invocable solo por ti si es "solo usuario"), playwright (throttling).
- **Aceptación:** cubierta < 300 KB a 390 px; LCP de laboratorio en Slow 4G + CPU ×4 < 2,5 s con la misma configuración de hoy (3,7 s); CLS ≤ 0,01; hex literales sin justificar ≤ 40.
- **Pruebas:** el script de rendimiento de Etapa 2 con `vite preview` de una compilación temporal; diff visual de capturas.
- **Reversión:** los activos originales quedan en Git (tras D1); los tokens se migran por archivo.

## Bloque G — Pruebas y validación final (≈ 1–2 días)
- **Hallazgos:** todos.
- **Cambios:** ninguno en producto; suite de verificación reproducible (scripts de Playwright guardados fuera del código fuente o en `docs/`).
- **Archivos:** `docs/audits/ui-ux/…` (informe de cierre).
- **Dependencias:** A–F.
- **Riesgos:** falsos negativos por probar solo en Chrome y en emulación.
- **Skills:** playwright, impeccable (`audit` y `critique` de cierre), emil (`/review-animations`).
- **Aceptación:** 0 P0/P1; ≤ 2 P2 abiertos y justificados; Impeccable ≥ 17/20 (hoy 14/20); pedido idéntico a la línea base en 320/390/768/1440; consola sin errores.
- **Pruebas:** repetir Etapas 2 y 3 completas, lector de pantalla (NVDA/VoiceOver), teléfono real, Safari/Firefox si es posible.
- **Reversión:** n/a (solo lectura).

## Orden y dependencias
`D1 (respaldo)` → **A** → **B** (puede solaparse con A salvo la cabecera) → **D** (necesita B) → **C** (necesita B) → **E** (necesita A y D) → **F** → **G**. Bloques A y B se pueden aprobar y ejecutar solos para obtener el máximo beneficio con el menor riesgo.

## Descartado (conflicto con la identidad o fuera de alcance)
| Propuesta | Motivo |
|---|---|
| Quitar pies de foto, páginas claras o planas, "una sección por pantalla" (house rules de Taste) | DESIGN.md fija el fondo tinta y los pies; reorganizar la home sería un rediseño no autorizado |
| Sustituir Shojumaru/Chakra Petch o añadir otra fuente | Identidad tipográfica; solo D7 si decides tocar el cuerpo |
| Quitar o reemplazar la vaporera | Rasgo diferencial; se acorta, no se elimina (D3) |
| Efectos de shader, gradientes decorativos, tarjetas de vidrio, parallax, `overdrive` | Convertirían la marca en una plantilla; fuera de B |
| Inventar fotos, reseñas, premios, promociones, cifras o la tercera sucursal | Prohibido por PRODUCT.md |
| Rotación automática del carrusel | Incumple WCAG 2.2.2 y distrae al leer precios |
| `scroll-behavior: smooth` y animaciones de entrada por fila en la carta | Superficie de uso frecuente (Emil) |
| Toast en lugar de "✓ Agregado" | El texto en el botón ya funciona; falta respuesta al presionar |
| Migrar a un framework de UI o instalar dependencias | Restricción del proyecto |
