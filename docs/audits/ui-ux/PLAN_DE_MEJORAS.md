# Plan de mejoras (propuesta; nada implementado)

Esfuerzo: **S** ≈ < 2 h · **M** ≈ 2–6 h · **L** ≈ > 6 h (estimación gruesa de una persona que ya conoce el repo; sin medir). Los IDs remiten a `AUDITORIA_UI_UX.md`. Cada fase termina con la verificación Playwright a 320/390/1440, `npm run build` y el bloque "Skills usadas" (CLAUDE.md). Todo cambio visible necesita tu autorización (Etapa 3).

## Fase 1 — Bloqueantes de experiencia móvil (P1)
| Tarea | Hallazgo | Esfuerzo | Dependencias | Skills | Criterio de aceptación |
|---|---|---|---|---|---|
| Cabecera del menú sin desborde a 320 px | UX-01 | S | — | Impeccable (`adapt`) + Playwright | `scrollWidth === innerWidth` a 320/360/390; "Mi pedido N" en una línea; "Información" completo |
| Acortar y poder omitir la apertura de la vaporera | MOT-01 (+FLOW-01) | M–L | Decidir con el dueño cuánta escena mantener | Emil (`animate`) + Taste (criterio) + Playwright | Primer "+ Agregar" tocable ≤ 1 s; omitible con un toque; reduced-motion intacto; con pedido guardado abre directo |

## Fase 2 — Completar el pedido sin fricción (P2)
| Tarea | Hallazgo | Esfuerzo | Dependencias | Criterio de aceptación |
|---|---|---|---|---|
| Radios con estado claro | UX-02 | S | — | Sin marcar = anillo vacío, marcada = anillo + punto, contraste ≥ 3:1 |
| "+ Agregar" como botón reconocible y con `:active` | UX-03, MOT-03 | S–M | Fase 1 no necesaria | Contenedor visible, ≥ 44 px, respuesta táctil `scale(.97)` ≤ 160 ms |
| Mensaje de sucursal en línea | UX-06 | S | — | `role="alert"` visible bajo el `fieldset`, foco al primer radio |
| Pausa del carrusel | UX-04 | S | — | Botón de pausa por teclado; pausa con hover/touch/foco; sin rotación con reduced-motion |
| Banner del menú más bajo en móvil | UX-05 | S | Decisión de marca sobre las promociones | ≥ 2 filas de platillos visibles a 390×844 |
| Retirar la animación de fotos al hacer scroll | MOT-02 | S | — | Fotos visibles sin desplazamiento |

## Fase 3 — Accesibilidad y rendimiento (P2)
| Tarea | Hallazgo | Esfuerzo | Criterio de aceptación |
|---|---|---|---|
| Objetivos táctiles de enlaces del header/footer/nav | A11Y-01 | S | ≥ 44 px móvil (≥ 24 px siempre) |
| Título del hero ante texto al 200 % | A11Y-02 | S | Sin recorte ni scroll horizontal |
| Imágenes de cubierta ligeras para móvil y precarga de fuente | PERF-01, PERF-02 | M | Cubierta < 300 KB; LCP lab Slow 4G < 2,5 s con la misma configuración; CLS ≤ 0,01 |

## Fase 4 — Consistencia y pulido (P3)
UX-07 (rejilla a 768), UX-08 (horarios sin viudas), A11Y-03 (foco único), TOK-01 (tokens: crema/ticket, rojos de hover, tinta; **corregir** la cifra "≈50" de DESIGN.md por 108 tras tu aprobación), PERF-03 (vapor a 30 fps en reposo), ASSET-01 (retirar `entrada-local.mp4` o enlazarlo; confirmar subtítulos), TASTE-01 y TASTE-02 (opcionales y estéticos). Esfuerzo total: M. Dependencias: ninguna fuerte; TOK-01 conviene antes de tocar colores en otras tareas. Cierre: `/impeccable polish` y nueva auditoría (`/impeccable audit`) para comparar contra el 14/20 actual.

## Orden de implementación propuesto
1. UX-01 (rápido, P1, riesgo mínimo).
2. MOT-01 + FLOW-01 (mayor impacto en QR; requiere decisión de marca).
3. UX-02, UX-06, UX-03/MOT-03 (el camino hasta "Continuar en WhatsApp").
4. UX-04, UX-05, MOT-02.
5. A11Y-01/02, PERF-01/02.
6. Fase 4.

## Elementos existentes que debemos preservar
- Identidad: paleta tinta/crema/rojo, Shojumaru + Chakra Petch, wordmark en dos líneas, sello 饺子, eyebrows con raya, sello rojo con sombra dura, foto del hero ligeramente girada.
- Escena de la vaporera (se acorta, no se elimina), vapor, `prefers-reduced-motion` y su bloque global (se refina, no se retira).
- Fotografía real de platillos, banners y local; rejilla de tres platos con precio en el home.
- Ticket claro, verde de "Continuar en WhatsApp", mensaje y enlace de WhatsApp tal como están (verificados), persistencia en `sessionStorage` y sus reglas de limpieza, foco devuelto a la cubierta al vaciar el pedido.
- Estructura semántica (h1→h2→h3, landmarks, `lang`), enlaces "Saltar", `aria-label` de cantidades, `role="status"`.
- Mapa bajo demanda, pies de foto de la galería, datos de sucursales (sin tercera sucursal hasta recibir los datos), copy ("hechos en casa", "receta original china" hasta decidir lo abierto en PRODUCT.md).

## Recomendaciones descartadas por chocar con la marca
| Propuesta (origen) | Motivo del descarte |
|---|---|
| Sin pies de foto bajo imágenes (Taste, regla 1) | Los pies de la galería aportan contexto y son parte del tono; no hay problema de accesibilidad. |
| Páginas oscuras solo para tecnología; fondo claro/plano (Taste) | El fondo tinta es la identidad de Dumplings Tap. |
| Sustituir Shojumaru/Chakra Petch o adoptar los pares tipográficos de Taste | DESIGN.md los fija como identidad. Solo se propone dar identidad al cuerpo (Arial) si el dueño lo decide. |
| Sin efectos/escenas en negocios locales; "solo fotografías" (Taste, regla 8) | La vaporera es el rasgo diferencial; se ajusta su duración, no su existencia. |
| Quitar el giro de la foto del hero y el sello (Taste/detector `hard-offset-shadow`) | Rasgo de marca documentado. |
| Eliminar los eyebrows con raya (detector `kicker-above-heading`) | Dispositivo de marca consistente en todo el sitio. |
| Paleta no crema / sin halo radial (detector `cream-palette`, `radial-halo`) | Identidad visual; la escena depende del foco cálido. |
| Un único fondo plano con una sola sección por pantalla (Taste, reglas 3 y 4) | Reorganizaría la home completa: es un rediseño, no autorizado. |
| Reemplazar el estado "✓ Agregado" por un toast | El texto en el botón ya es retroalimentación válida; solo falta respuesta al presionar. |
| Eliminar toda la animación global bajo reduced-motion | Se propone sustituirla por fundidos cortos, no suprimirla. |
