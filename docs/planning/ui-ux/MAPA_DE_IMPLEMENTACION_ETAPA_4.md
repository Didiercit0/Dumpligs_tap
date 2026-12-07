# Mapa de implementación — Etapa 4 (a aprobar bloque por bloque)

**No se ejecuta ningún bloque hasta que lo autorices.** Dirección aprobada: **home = C (creativa)**, **menú = B (evolución visual)**, **vaporera = V1 + V3**, tipografía de cuerpo **en exploración** (no entra hasta aprobar D7), **rojo y negro obligatorios**, **Git pospuesto hasta la etapa final** (ver Bloque 0). Este mapa **reemplaza** el orden de bloques de `PLAN_IMPLEMENTACION.md` (Etapa 3), que se conserva como histórico. Hallazgos: los **25** consolidados (0 P0, 2 P1, 10 P2, 13 P3; ver `PROPUESTA_EVOLUCION_VISUAL.md`).

## Reglas comunes a todos los bloques
1. **Skills por bloque, coordinadas y documentadas:** Taste (composición/personalidad, filtrada por `DESIGN.md`), Impeccable (calidad, accesibilidad; leer `reference/craft-floor.md` antes de editar UI), Emil (movimiento y rendimiento; `/review-animations` la lanzas tú), Playwright (verificación). Cada bloque cierra con el bloque "Skills usadas" de `CLAUDE.md`.
2. **Regla cromática:** ninguna tarea cambia `--ink`, `--red`, `--deep` ni el predominio del negro; ajustes por accesibilidad solo dentro de la familia y con tu aprobación escrita.
3. **No se toca** `catalog.json`, `branches.ts` (datos), precios, textos fácticos ni `useOrder.ts` sin autorización expresa (toda la propuesta B del menú es posible sin editarlo: `PROPUESTA_MENU_FINAL.md` §6.8).
4. **Verificación de cada bloque:** compilación (`vue-tsc --noEmit && vite build`) en directorio de salida temporal o con tu aviso previo; capturas antes/después a 320, 390, 768 y 1440; consola sin errores; `prefers-reduced-motion`; comparación del **enlace de WhatsApp decodificado** antes/después en un conjunto fijo de pedidos.
5. **Conservar los scripts de prueba:** hoy los guiones de Playwright usados en las Etapas 2–3 viven en una carpeta temporal; el Bloque 0 propone copiarlos a `docs/audits/scripts/` para poder repetirlos.
6. Ningún bloque mezcla temas: un commit/copia por cambio lógico.

---

## Bloque 0 — Respaldo y recuperación (Git pospuesto por tu decisión)
- **Objetivo:** poder volver atrás tras cualquier bloque.
- **Hallazgos:** riesgo estructural (el código Vue no está en Git; el repositorio **no tiene remoto**). Detalle en `PLAN_RESPALDO_GIT.md`.
- **Cambios concretos:** *(sin ejecutar Git)* (a) **copia local** del proyecto fuera del repositorio antes del primer cambio (solo `src/`, HTML raíz, `vite.config.ts`, `package*.json`, `tsconfig.json`, `vercel.json`, `public/`, `build/`, `CLAUDE.md`, `DESIGN.md`, `PRODUCT.md`, `docs/`, sin `node_modules/`); (b) copiar los guiones de prueba a `docs/audits/scripts/`; (c) la estrategia Git completa queda lista para ejecutarse cuando lo decidas.
- **Archivos:** ninguno del producto.
- **Skills:** ninguna de diseño (tarea de proceso).
- **Dependencias:** tu autorización de la copia local. **Riesgo asumido si no se hace:** sin Git y sin copia no hay reversión.
- **Riesgos:** copia desactualizada; confundir la copia con la fuente.
- **Aceptación:** copia verificable (recuento y tamaño de archivos), con fecha en el nombre.
- **Pruebas Playwright:** arrancar la copia en un puerto aparte y comprobar que carga igual (opcional).
- **Reversión:** restaurar desde la copia (archivo por archivo).
- **Decisiones:** **D-0** ¿autorizas la copia local mientras Git sigue pospuesto? (Recomiendo sí.)

## Bloque A — Problemas P1 (≈ 1,5–2 días)
- **Objetivo:** cerrar los dos P1 y el desfase de recarga.
- **Hallazgos:** **UX-01**, **MOT-01**, **FLOW-01**.
- **Cambios concretos:** (1) Cabecera del menú en una fila a 320/360/390 con píldora "Mi pedido · N" `nowrap`, desplegable alineado al viewport y cabecera fija (`PROPUESTA_MENU_FINAL.md` §6.1); (2) **Vaporera V1 + V3** completa según `PROPUESTA_VAPORERA_COMBINED.md`: secuencia ≈ 900 ms, carta operable ≈ 450 ms, omitir por toque/tecla, botón "Ir directo a la carta", marca `dumplings-tap-scene-v1`, apertura directa con hash/pedido/recarga, bandera en memoria si falla el almacenamiento, *watchdog* de `scene-lock`. *(MOT-01 es P1 y se ejecuta aquí; el Bloque E conserva el resto del movimiento.)*
- **Archivos:** `SteamerBook.vue`, `steamer.css`, `MenuPage.vue`, `steam.ts` (solo si se ajusta el `burst`), `menu.css`, `site.css`.
- **Skills:** Emil (`animate`, `choreograph`, `mobile-native`, `animation-performance`), Impeccable (`adapt`), Playwright; Taste solo para validar que la escena conserva identidad.
- **Dependencias:** D-0 (copia), aprobación de D-V1…D-V4.
- **Riesgos:** gesto táctil roto al acortar la secuencia; `scene-lock` mal liberado; foco; que 450 ms no se cumpla en un teléfono de gama baja (escalar 1,2–1,4×).
- **Aceptación:** `scrollWidth === innerWidth` a 320; carta operable ≤ 600 ms (objetivo 450) y escena ≤ 1 000 ms; reduced-motion ≤ 100 ms; recarga/regreso/hash sin escena; pedido intacto; foco al `h1`.
- **Pruebas Playwright:** medición mediana de 5 corridas (normal y Slow 4G + CPU ×4); contextos nuevos vs mismo contexto; `sessionStorage` bloqueado; reduced-motion; Enter/Espacio; arrastre ≥ 72 px y < 72 px; hash; recarga; consola; 4 anchos.
- **Reversión:** restaurar los 5 archivos desde la copia/commit base.
- **Decisiones:** D-V1…D-V4 (`PROPUESTA_VAPORERA_COMBINED.md` §12).

## Bloque B — Usabilidad y accesibilidad (≈ 2 días)
- **Objetivo:** que cualquier cliente complete el pedido con claridad y sin barreras.
- **Hallazgos:** **UX-02**, **UX-04**, **UX-06**, **A11Y-01** (buena práctica), **A11Y-02**, **A11Y-03**, **CONTR-01**, **UX-08**.
- **Cambios concretos:** radios con tokens y `color-scheme: light` en el ticket; error de sucursal en línea con `role="alert"`; carrusel sin autoavance o con pausa (y nunca bajo reduce); `.wrap` sin 112 px fijos en móvil y titulares que envuelven (texto al 200 %); un solo estilo de foco (anillo 3 px tokenizado); enlaces de header/footer ≥ 44 px; scrim de la nota del banner; horarios con espacios de no separación.
- **Archivos:** `OrderSummary.vue`, `MenuBanner.vue`, `menu.css`, `banner.css`, `site.css`, `site-info.css`, `HomePage.vue` (horarios).
- **Skills:** Impeccable (`harden`, `adapt`, `clarify`), Emil (`mobile-native`), Playwright.
- **Dependencias:** Bloque A (cabecera). Aprobación del ajuste de `--red` solo si se cambiara (no se propone).
- **Riesgos:** desplazamientos de layout; el error en línea no debe alterar la validación nativa.
- **Aceptación:** estados de radio inequívocos; error persistente y anunciado; carrusel pausable por teclado; sin desborde con la fuente del navegador al 200 % (home y menú); foco único y visible; nota del banner ≥ 4,5:1 en el 95 % de píxeles.
- **Pruebas Playwright:** repetir las verificaciones de la Etapa 3 (fuente al 200 %, zoom 200/400 %, espaciado 2.5.8, contraste sobre foto, carrusel con y sin reduce); teclado completo del ticket; lector de pantalla (NVDA/VoiceOver, fuera de Playwright).
- **Reversión:** por archivo (copia/commit).
- **Decisiones:** si el carrusel conserva autoplay opcional o se elimina.

## Bloque C — Evolución del menú digital (Alternativa B) (≈ 4 días)
- **Objetivo:** consultar y pedir más rápido y con una carta más ordenada.
- **Hallazgos:** **UX-03**, **UX-05**, **TASTE-01** (+ índice sin posición activa, valor del `select`).
- **Cambios concretos:** categoría activa y enlaces directos; banner de 160–200 px con control manual y pausa; **anatomía única de fila** (foto o **sello 餃** en los 22 platillos sin foto); **chips** de opciones (9 platillos); **"Agregar" con contenedor → stepper** `[ − ] N [ + ]` por variante; dock con total; ticket con tokens, estado vacío con "Ver la carta", vista previa del mensaje leyendo `checkoutUrl` (sin tocar `useOrder.ts`).
- **Archivos:** `DishRow.vue`, `MenuCatalog.vue`, `MenuPage.vue`, `OrderSummary.vue`, `MenuBanner.vue`, `menu.css`, `banner.css`.
- **Skills:** Impeccable (`shape`, `layout`, `harden`, `polish`), Taste (jerarquía de platos), Emil (`animate`, `mobile-native`), Playwright.
- **Dependencias:** Bloques A y B; D5 y D6.
- **Riesgos (el más alto del plan):** totales/cantidades por nombre de variante, mensaje de WhatsApp, foco al sustituir "Agregar" por stepper, accesibilidad de `radiogroup`.
- **Aceptación:** mismo enlace de WhatsApp decodificado antes/después en una matriz (todas las categorías y opciones); totales correctos con cantidades altas; ≥ 2 filas de platillo en 390×844; cero desborde a 320; contrastes ≥ 4,5:1; rojo y negro dominantes en cabecera/banner.
- **Pruebas Playwright:** guion del flujo de pedido a 320/390/768/1440 + matriz de opciones, stepper por variante, quitar hasta 0, deshacer (si se aprueba), vista previa idéntica a la URL, teclado, `sessionStorage` bloqueado.
- **Reversión:** commit/copia por componente; si falla el stepper se conserva "Agregar" simple.
- **Decisiones:** D4, D5, D6, qué hacer con los 22 platillos sin foto (sello vs fotos que aporte el dueño).

## Bloque D — Evolución creativa de la página principal (Alternativa C) (≈ 4–5 días)
- **Objetivo:** que la home dé antojo, comunique la marca y lleve al menú.
- **Hallazgos:** **UX-07**, **UX-09**, **UX-10**, **TASTE-02** (+ mapa único para dos sucursales, `entrada-local.*`).
- **Cambios concretos (`PROPUESTA_HOME_FINAL.md`):** cabecera con CTA y hoja móvil; hero con luz, vapor de una pasada, hecho duro y CTA rojo + contorno; "De la carta" asimétrica con enlaces a `#dumplings/#ramen/#paquetes`; sección **"La casa"** (con la frase real solo si el dueño la aporta); riel de bambú; sucursales como tarjetas con mapa por sucursal y estado "abierto ahora" (decisión); footer de tres bloques; `@view-transition`.
- **Archivos:** `HomePage.vue`, `HomeFeaturedDishes.vue`, `homeMotion.ts`, `site.css`, `site-info.css`, `index.html`; (`branches.ts` solo lectura).
- **Skills:** Taste (composición, "momentos"), Impeccable (`layout`, `typeset`, `delight` con cuidado, `polish`), Emil (`choreograph`), Playwright. **No** `overdrive`.
- **Dependencias:** Bloque B (botones/foco) y, deseable, F-tokens; contenido del dueño (frase, fotos HD, fachadas, tercera sucursal).
- **Riesgos:** alterar el ritmo de color o perder el negro dominante; resolución de fotos; lógica de hora; peso del grano/riel.
- **Aceptación:** negro dominante y rojo como acento verificados en capturas; sin tarjetas huérfanas ni saltos de línea de precio de 320 a 1920; hecho duro visible a 390×844; mapa correcto por sucursal; ningún texto inventado; LCP no peor que la línea base (3,45 s lab).
- **Pruebas Playwright:** 8 resoluciones; navegación por teclado de la hoja; enlaces profundos abren su categoría (con el Bloque A); "abierto/cerrado" con fechas simuladas; contraste de texto sobre fotos (mismo procedimiento de la Etapa 3); reduced-motion.
- **Reversión:** secciones independientes: hero, carta, casa, sucursales, footer.
- **Decisiones:** D-H1…D-H4, D8, D9, D-C1 (rojo del rótulo).

## Bloque E — Animaciones y microinteracciones (≈ 2–3 días)
- **Objetivo:** movimiento con propósito, rápido y accesible.
- **Hallazgos:** **MOT-02**, **MOT-03**, **PERF-03** (+ reduced-motion global, `ease-in` en rótulo, tokens de easing).
- **Cambios concretos (`PROPUESTA_ANIMACIONES.md`):** retirar `dish-photo-in`; `:active scale(.97)` y transiciones de 140 ms en controles; sello rojo de confirmación; estados de chip/radio; línea eliminada del ticket; vapor a 30 fps o pausa a los 6–8 s; vapor del hero; reduced-motion con fundidos cortos; tokens `--ease-*` y duraciones.
- **Archivos:** `menu.css`, `steamer.css`, `steam.ts`, `site.css`.
- **Skills:** Emil (`animate`, `choreograph`, `animation-performance`), Playwright; **tú:** `/review-animations` al terminar.
- **Dependencias:** A (vaporera) y C (nuevos controles).
- **Riesgos:** regresiones de gesto; exceso de movimiento; CPU solo verificable en dispositivo.
- **Aceptación:** `getAnimations()` sin `transform` bajo reduce; sin `transition: all`; pulsación visible en 390 px; rAF en reposo ≤ la línea base (~60 fps hoy) y ≤ 30 fps tras el cambio; CLS ≤ 0,01.
- **Pruebas Playwright:** grabación a 0,25×; medición de rAF en reposo; reduced-motion; arrastre táctil emulado; CLS; prueba en teléfono real (D10).
- **Reversión:** una animación por commit/copia.
- **Decisiones:** D10; si se mantiene el sello rojo (C).

## Bloque F — Tipografía, tokens y rendimiento (≈ 2–3 días)
- **Objetivo:** un sistema consistente y ligero.
- **Hallazgos:** **TOK-01**, **PERF-01**, **PERF-02**, **ASSET-01**.
- **Cambios concretos (`PROPUESTA_SISTEMA_VISUAL.md`, `ESTUDIO_TIPOGRAFIA_CUERPO.md`):** consolidar los **108 hex** según los criterios (real / justificado / decorativo / semántico / efecto) a ≈ 30–40 literales justificados + tokens; **tipografía de cuerpo solo si apruebas D7** (WOFF2 local, subset latino, `size-adjust`, `tabular-nums`, CJK con pila propia); WOFF2 de Shojumaru/Chakra Petch (revisar el Reserved Font Name antes de convertir); variantes móviles de `steamer-basket/lid`; `preload` de la fuente display y de la imagen de cubierta; retirar o enlazar `entrada-local.mp4` (**no se elimina sin tu OK**); corregir `DESIGN.md` ("108", regla roja/negra) y `CLAUDE.md` si lo apruebas.
- **Archivos:** `site.css`, `menu.css`, `banner.css`, `steamer.css`, `site-info.css`, `index.html`, `menu.html`, `public/assets/*`, `DESIGN.md`, `CLAUDE.md`.
- **Skills:** Impeccable (`extract`, `typeset`, `optimize`, `polish`), Emil (`animation-performance`, `fix-layout-shift` si está disponible para el agente), Playwright (throttling).
- **Dependencias:** idealmente **adelantar la parte de tokens (TOK-01) justo después del Bloque B**, antes de C y D, para no migrar colores dos veces; la tipografía requiere D7.
- **Riesgos:** cambios sutiles de color; recompresión con pérdida; licencia de fuentes.
- **Aceptación:** diferencia de color imperceptible en capturas antes/después; ≤ 40 hex sin justificar; cubierta < 300 KB a 390 px; LCP lab en Slow 4G + CPU ×4 < 2,5 s (hoy 3,7 s en el menú); CLS ≤ 0,01; precios alineados con `tabular-nums` si se cambia de fuente.
- **Pruebas Playwright:** el guion de rendimiento de la Etapa 2 sobre una compilación temporal; diff visual; fuente del navegador al 200 %.
- **Reversión:** por archivo; fuentes y activos originales conservados.
- **Decisiones:** **D7** (Arial / Figtree / Zen Kaku Gothic New), D-C1, qué hacer con `entrada-local.mp4`, subtítulos del video.

## Bloque G — Pruebas finales (≈ 1–2 días)
- **Objetivo:** demostrar que nada se rompió y que la calidad subió.
- **Hallazgos:** los 25.
- **Cambios concretos:** ninguno en producto; informe de cierre con evidencias.
- **Archivos:** `docs/audits/ui-ux/…` (informe) y `docs/audits/scripts/`.
- **Skills:** Playwright; Impeccable (`audit` y `critique` de cierre); Emil (`/review-animations`, tú); Taste (revisión de identidad).
- **Dependencias:** A–F.
- **Riesgos:** falsos negativos por probar solo Chrome y emulación.
- **Aceptación:** 0 P0/P1; ≤ 2 P2 abiertos y justificados; Impeccable ≥ 17/20 (hoy 14/20); rojo y negro dominantes en 8 resoluciones; pedido idéntico a la línea base a 320/390/768/1440; consola sin errores.
- **Pruebas Playwright:** repetir Etapas 2 y 3 completas (responsive 8×2, flujo de pedido, teclado, contraste sobre fotos, texto al 200 %, carrusel, rendimiento con red lenta), más lector de pantalla y un teléfono real.
- **Reversión:** n/a (solo lectura); cualquier regresión vuelve al bloque responsable.
- **Decisiones:** cierre de pendientes (tercera sucursal, contenido real) y ejecución de la estrategia Git final.

---

## Orden recomendado
`0` (copia) → `A` → `B` → **`F` (solo tokens)** → `C` → `D` → `E` → `F` (tipografía y rendimiento) → `G`. Los bloques A y B se pueden aprobar y ejecutar solos para obtener el mayor beneficio con el menor riesgo.

## Resumen de esfuerzo (estimación gruesa, sin medir)
| Bloque | Días | Riesgo |
|---|---|---|
| 0 | 0,25 | Bajo |
| A | 1,5–2 | Medio |
| B | 2 | Bajo |
| C | 4 | **Alto** |
| D | 4–5 | Medio (depende de contenido del dueño) |
| E | 2–3 | Medio |
| F | 2–3 | Bajo–medio |
| G | 1–2 | Bajo |
| **Total** | **≈ 17–22** | |

## Decisiones abiertas consolidadas
D-0 (copia local) · D4 (lectura de `checkoutUrl`/`useOrder.ts`) · D5 (chips y stepper) · D6 (enlaces profundos) · **D7 (tipografía de cuerpo)** · D8 (copy real de "La casa") · D9 (tercera sucursal) · D10 (prueba en teléfono real) · D-C1 (rojo del rótulo) · D-H1…D-H4 · D-V1…D-V4 · D-G1 (qué servidor publica: ver `PLAN_RESPALDO_GIT.md`).
