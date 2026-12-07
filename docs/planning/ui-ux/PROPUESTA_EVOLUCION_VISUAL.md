# Propuesta de evolución visual — Dumplings Tap (Etapa 3)

Fecha: 2026-12-04 · Solo planificación. No se modificó código, CSS, componentes, `catalog.json`, `dist/` ni `.openai/`. Documentos hermanos: `PROPUESTA_HOME.md`, `PROPUESTA_MENU_DIGITAL.md`, `PROPUESTA_ANIMACIONES.md`, `ALTERNATIVAS_DE_DISENO.md`, `PLAN_IMPLEMENTACION.md`. Evidencias previas: `../../audits/ui-ux/` (informes y `screenshots/`) y las nuevas capturas en `../../audits/ui-ux/screenshots/etapa3/`.

## 1. Verificaciones pendientes (completadas)

| Pendiente | Procedimiento | Resultado |
|---|---|---|
| Capturas 360, 430, 1024, 1920 | Observadas una por una (home y menú abierto) | Sin desbordes nuevos. Hallazgos nuevos: en 1024 la tarjeta "Fideos con dumplings" baja "Desde $139" a una tercera línea mientras las otras llevan el precio a la derecha (**UX-09**); el botón "Mostrar mapa" es gris neutro fuera de la paleta (**UX-10**); en filas con foto el precio queda alineado arriba y el nombre centrado. A 1920 el contenido se mantiene en 1 240 px: correcto. |
| Contraste sobre fotos | Se ocultó cada texto, se capturó el fondo real tras él y se calculó la razón por píxel contra el color del texto (36 muestras: cubierta, banner en sus 3 diapositivas a 390 y 1440, hero del home) | 34/36 cumplen con el percentil 5 del fondo. La nota **"Válidas de martes a viernes"** (16 px) queda justo bajo 4,5:1 en sus píxeles más claros: p5 4,45–4,56, mínimo 2,71–3,37 (**CONTR-01**, P3). Es una métrica propia de peor caso, no el método normativo de WCAG. |
| Texto al 200 % | (a) Zoom de navegador 200 % (viewport 640 CSS px, dpr 2) y 400 % (320 px); (b) **tamaño de fuente predeterminado del navegador al 200 %** (`Page.setFontSizes`, raíz 32 px) a 390 px | (a) Home sin desborde a 200 % y 400 %; menú desborda a 400 % por UX-01 (335/320). (b) **Confirmado:** home 511/390 y menú 567/390; "DUMPLINGS MIXTOS" y el h1 se cortan y "Dumplings" se parte a media palabra en el encabezado de categoría (`etapa3/menu-390-textonly200.png`). **A11Y-02 queda comprobado (C).** |
| Objetivos táctiles (WCAG 2.2 AA 2.5.8) | Cálculo del criterio de espaciado (círculo de 24 px centrado en cada objetivo < 24 px frente a otros objetivos) en home 320/390/768/1440 y menú abierto 390/1440 | Los 4–8 objetivos < 24 px por página **cumplen la excepción de espaciado**; ninguno falla. **A11Y-01 deja de ser incumplimiento AA** y pasa a buena práctica de 44 px (P3). |
| Carrusel automático | Observación en ejecución a 390 | **Confirmado (C):** avanza sin interacción (1/3 → 2/3 → 3/3 → 1/3 a ≈ 4–5 s por paso), **no se pausa con el puntero**, solo tiene "anterior/siguiente" (sin pausa) y **sigue rotando con `prefers-reduced-motion: reduce`**. UX-04 queda comprobado (criterio WCAG 2.2.2, nivel A). |
| Pedido a 320, 768 y 1440 | Flujo abreviado: agregar (con opción), cantidades, total, sucursal obligatoria, mensaje de WhatsApp interceptado, recarga, vaciar | PASS en los tres anchos: total $485 = suma de líneas en todos; sin sucursal no navega; mensaje correcto con Plaza Kafeto; sesión persiste y la carta vuelve a cerrarse (FLOW-01). A 320 persiste el desborde de 335 px (UX-01). Sin errores de consola. |
| ¿`dist/` corresponde al código fuente? | Sin build ni escritura: fechas y búsqueda de marcas en el bundle | `dist/` es del 2026-12-03 18:19; el último archivo de `src` se editó a las 18:18 (`steamer.css`, `DishRow.vue`). El bundle contiene 12 cadenas/clases de archivos fuente recientes (`order-dock`, `dish-photo-in`, "Tu vaporera está vacía", etc.). **Conclusión: coincide en la práctica, no verificado byte a byte** (eso exigiría compilar a un directorio temporal, no autorizado). |
| Estado de Git (hallazgo nuevo) | `git status` con `-c safe.directory` | **`src/`, `index.html`, `menu.html`, `package.json`, `vite.config.ts` y `build/` no están rastreados por Git.** El único commit (`8dd1f4f`, 2026-12-02, "Update Site source") contiene un sitio estático anterior; `dist/` del repositorio es de esa versión y `.openai/hosting.json` aparece eliminado. **El código Vue actual no tiene copia de seguridad en Git.** Ver "Decisión D1". |

### Registro de hallazgos actualizado (25)
| P0 | P1 | P2 | P3 |
|---|---|---|---|
| 0 | 2 | 10 | 13 |

Cambios respecto a la Etapa 2: **A11Y-01** baja de P2 a P3 (cumple 2.5.8 por espaciado); **A11Y-02**, **UX-04** pasan a "comprobado"; nuevos P3: **CONTR-01** (nota del banner), **UX-09** (precio que cae a otra línea a 1024), **UX-10** (botón de mapa gris). Los informes de `docs/audits/ui-ux/` no se editaron; este documento es la referencia vigente.

## 2. Uso de las skills en esta etapa (sin simular)

| Skill | Cómo se usó |
|---|---|
| `design-taste-frontend` | Invocada con la herramienta Skill. Criterio, no scripts: la regla del "place" (fotografía primero, un hecho duro en la primera pantalla, un CTA por pantalla, barra de acción móvil, "momentos" tipográficos o fotográficos, sin efectos de shader en negocios locales). Se descartó lo que choca con DESIGN.md (ver `PLAN_IMPLEMENTACION.md`, "Descartado"). |
| `impeccable` | Invocada (`critique`). Se aplicó la **vía de solo lectura** del propio procedimiento: Assessment A en este contexto y Assessment B como detector (`detect`, ya ejecutado en la Etapa 2 sobre `src` y ambas páginas a 390 y 1440). No se lanzaron sub-agentes ni se persistió el snapshot (escribiría en `.impeccable/`). Banner del procedimiento: `⚠️ DEGRADED: single-context (delegated read-only run)`. No se activó live mode. |
| `emil-design-eng` | Invocada. Marco de decisión (¿anima? propósito → easing → duración), curvas `--ease-out`, `--ease-in-out`, `--ease-drawer`, regla "nunca `ease-in`", `scale(.97)` en `:active`, formato Before/After. |
| `animate`, `choreograph`, `mobile-native` (complementarias de Emil) | Invocadas con la herramienta Skill. `animate`: gate de frecuencia, curvas y duraciones; `choreograph`: una entrada por contenedor, sin stagger uniforme ni en superficies frecuentes (aplicado a la apertura de la vaporera); `mobile-native`: `touch-action`, `100dvh`/`svh`, `:active`, `overscroll-behavior`, tamaño de entrada ≥ 16 px y la regla "probar en hardware real". |
| `playwright-cli` | Invocada. Sesión aislada, `run-code`, emulación de zoom por CDP, tamaño de fuente predeterminado, captura de fondos para contraste, observación del carrusel y pruebas de pedido. |
| `review-animations` | **No invocable por el agente.** Comando exacto para ti: `/review-animations` (solo cuando exista código nuevo de animación, es decir, al terminar el Bloque E de la Etapa 4, apuntando a `src/features/menu/steamer.css` y `SteamerBook.vue`). Antes no tiene un diff que revisar. |
| `improve-animations` / `find-animation-opportunities` | No se invocaron: no aportan sobre el inventario ya levantado. Opcionales: `/improve-animations` para un plan de motion posterior a la Etapa 4. |

## 3. Crítica de Impeccable (Assessment A, inline) — `critique` home + menú

**Especificidad:** pasa. La escena de la vaporera, el wordmark en dos líneas con sello 饺子 y el ticket con voz de la casa no podrían servir sin cambios a otro producto. Riesgo de deriva hacia lo genérico: la rejilla de 3 tarjetas, el bloque rojo final y los botones de texto del menú.

| Heurística | Pts | Qué la acerca al siguiente punto |
|---|---|---|
| 1 Visibilidad del estado | 3 | Sin categoría activa en el índice; solo un destino de error nativo (UX-06) |
| 2 Lenguaje del mundo real | 4 | "Tu vaporera está vacía", "Mi pedido": claro y con voz |
| 3 Control y libertad | 3 | No se puede omitir la escena (MOT-01); no hay deshacer al quitar |
| 4 Consistencia | 2 | Cuatro lenguajes de botón; radios; focos (UX-02, UX-03, A11Y-03, UX-10) |
| 5 Prevención de errores | 3 | Botón deshabilitado si está vacío; sucursal obligatoria; falta guiar antes del clic |
| 6 Reconocimiento | 3 | Opciones ocultas tras un `select` (el precio de cada opción no se ve sin abrirlo) |
| 7 Eficiencia | 2 | 2,47 s forzados, ida al ticket para cambiar cantidades, índice sin posición |
| 8 Estética y minimalismo | 3 | Banner alto en móvil (UX-05); aire sobrante en home |
| 9 Recuperación de errores | 2 | Burbuja nativa efímera (UX-06) |
| 10 Ayuda | 3 | "Tu mensaje estará listo para revisarlo y enviarlo" ayuda; falta vista previa |
| **Total** | **28/40** | Bueno; el margen está en eficiencia y consistencia |

**Carga cognitiva (8 ítems):** 2 fallos → moderada. *Chunking*: 39 platillos en 7 secciones sin posición actual; *decisiones*: cada fila tiene selector + botón.
**Viaje emocional:** pico en la vaporera y en la foto del hero; **valle** en los 2,5 s de espera y en la primera fila de la carta (acción débil); cierre débil porque el "final" es un botón que sale a WhatsApp sin confirmar qué se enviará.
**Personas:** (1) *cliente en mesa con QR, 390 px, sol y prisa* → pierde 2,5 s y no ve las categorías hasta pasar el banner; (2) *cliente a distancia que compara precios* → el `select` oculta precios, el banner promociona antes de listar; (3) *usuario de teclado/lector* → buena base (foco al h1, anillo propio en la cubierta); falta pausar el carrusel y anunciar el error de sucursal; (4) *usuario con texto grande* → se rompe el layout (A11Y-02).

## 4. Dirección creativa: "El vapor como hilo"
Conservar lo reconocible (tinta, crema, rojo, Shojumaru, fotos reales, vaporera, ticket) y darle **una idea unificadora** que ya vive en el sitio: *el vapor*. Todo lo nuevo debe poder explicarse como "vapor, calor de cocina, papel de ticket, cesta de bambú":
1. **Home:** el vapor sube por primera vez sobre el plato del hero (sutil, una vez), y las secciones se separan con un "riel de bambú" (activo existente) en lugar de cortes secos.
2. **Menú:** la vaporera sigue siendo la puerta, pero rápida y omitible; dentro, la carta se comporta como **mostrador**: índice con posición, filas consistentes (foto o sello 餃), acciones claras y un **sello rojo** (el sello del hero) como confirmación al agregar.
3. **Ticket:** papel claro con borde de ticket y total en Shojumaru/Chakra, vista previa del mensaje de WhatsApp.
4. **Sistema:** un solo lenguaje de botones (rojo sólido principal, contorno secundario, verde WhatsApp para salir), tokens para crema/ticket/rojos, un solo foco.

Guardarraíles: nada de gradientes decorativos nuevos, nada de tarjetas de vidrio, ni estética SaaS; sin cambiar copy factual ni inventar datos (la tercera sucursal sigue pendiente).

## 5. Decisiones que requieren tu aprobación
| # | Decisión | Mi recomendación |
|---|---|---|
| D1 | **Respaldo del código:** `src/` y los HTML no están en Git. Antes de la Etapa 4 hay que crear un commit base (lo harías tú o autorizarías uno explícito) o una copia | Commit base en una rama (`baseline-vue`) antes de cualquier cambio |
| D2 | Dirección visual: **A conservadora / B evolución / C creativa** | **B**, con piezas selectas de C en la home (ver `ALTERNATIVAS_DE_DISENO.md`) |
| D3 | Vaporera: V1 "destapar rápido", V2 "cubierta como cabecera", V3 "completa la primera vez, directa después" | **V1 + V3 combinadas**; V2 solo si quieres rediseñar el menú |
| D4 | ¿Se puede exponer el texto del mensaje de WhatsApp desde `useOrder.ts` (computed adicional, sin cambiar el enlace) para la vista previa? | Sí; es lectura, pero toca el archivo de lógica del pedido |
| D5 | Selector → chips de opciones y stepper inline en cada fila | Sí para ≤ 4 opciones; `select` si hay más |
| D6 | Enlaces profundos a categorías (`menu.html#ramen`) que saltan la vaporera (útiles para QR por mesa/categoría) | Sí |
| D7 | Cuerpo tipográfico (hoy Arial): ¿se mantiene o se asigna una fuente con identidad? | Mantener hasta decidir; no tocar en Bloques A–B |
| D8 | Copy: "hecho en casa / receta original china" repetido; "La cocina" sin contenido propio | Que el dueño aporte texto real; no inventar |
| D9 | Datos de la tercera sucursal | Esperar datos; la estructura (`branches.ts`) ya admite N |
| D10 | Vista previa de animaciones: ¿grabamos antes/después en teléfono real? | Sí, antes de cerrar el Bloque E |
