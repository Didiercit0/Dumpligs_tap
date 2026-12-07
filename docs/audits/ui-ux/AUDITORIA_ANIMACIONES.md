# Auditoría de animaciones (Emil Kowalski) — Dumplings Tap

Skills aplicadas: `emil-design-eng` (marco de decisión, formato Before/After) y `animation-performance` (diagnóstico de fotogramas). `review-animations` es una skill reservada al usuario (el harness impide invocarla desde Claude); no se simuló su flujo. Los hallazgos usan los IDs de `AUDITORIA_UI_UX.md`. Todo "After" es una **propuesta documentada, no implementada**.

## Principio rector
- **Home** (Persuade, se ve una vez): puede ser expresiva. La entrada del wordmark, el plato y el sello (380–780 ms, curva `cubic-bezier(.22,.75,.24,1)`) están bien dosificadas y respetan `prefers-reduced-motion`.
- **Menú** (Operate, se usa varias veces por visita, desde un QR): rapidez primero. El teatro de la vaporera es la seña de identidad y se conserva, pero no puede costar 2,5 s por visita.

## Inventario y verificación

| Elemento | Archivo | Driver / propiedades | Duración · curva | Veredicto |
|---|---|---|---|---|
| Foco de escena | `steamer.css` `stage-light` | CSS · `filter: brightness`, `background-color` | 1,4 s ease-out | Una sola vez; filter sobre toda la cubierta (pintura). P3 |
| Caída de la vaporera | `steamer-drop` | CSS · transform/opacity | 1,1 s + 0,25 s de retraso · `(.3,1.35,.5,1)` rebote | Expresivo; retrasa la lectura del gesto en primera pantalla |
| Tapa vibrando | `lid-rattle` | CSS · transform | 3,6 s infinito | Decorativo y barato; vuelve a la tapa un reclamo constante |
| Vapor | `steam.ts` | JS rAF + canvas | 60 fps medidos en reposo | Se detiene fuera de pantalla; PERF-03 |
| Apertura | `lid-off` + velo + `reveal` | CSS + timers | 1,65 s + 0,76 s; utilizable a **2 467 ms** | **MOT-01 (P1)** |
| Entrada de carta | `menu-in`, `head-in` | CSS · transform/opacity | 0,65 s y 0,8 s tras el reveal | Suma ~0,8 s a MOT-01 |
| Fotos de platillo | `dish-photo-in` | CSS scroll-driven (`view()`) · transform/opacity | lineal con el scroll | **MOT-02 (P2)** |
| Agregar | `DishRow.vue` | Texto "✓ Agregado" 900 ms + `count-pop` | sin transición | Claro pero sin respuesta al presionar (MOT-03) |
| Contador | `.count-pop` | CSS · bounce | no se leyó su duración | Detector `bounce-easing`; elemento pequeño, riesgo bajo |
| Dock "Revisar mi pedido" | `cart-appear` | CSS · opacity/transform | 0,25 s ease-out | Correcto |
| Banner destacados | `banner-feature-in` | CSS · opacity/transform | 0,4 s ease; auto cada 5 s | Ver UX-04 |
| Etiqueta/guía de escena | `.scene-eyebrow, .touch-cue` | transition `translate` + `opacity .56s ease-in` | 0,65 s / 0,56 s | `ease-in` en opacidad; P3 |
| Botones del home | `site.css` | `translate` 160 ms; hover -2 px / active 1 px | 160 ms | Bien y con `@media(hover:hover)` |
| Controles del menú | `menu.css` | ninguna | — | **MOT-03 (P2)** |

## Formato Before/After requerido

| Before | After (propuesta) | Why |
|---|---|---|
| `later(2380, reveal)` con `scene-lock` hasta ese momento (2,47 s hasta usar la carta) | Revelar la carta bajo el velo hacia ~900 ms; `lid-off` a ≈ 0,9 s con su meseta recortada; permitir cerrar el bloqueo en cuanto aparezca la carta | Un gesto que se repite a diario debe ser < 300 ms de espera percibida; la escena es un lujo de primera visita. |
| Sin forma de omitir la escena | Un toque durante la animación la termina; `sessionStorage` "vista" → apertura directa en visitas y recargas | Frecuencia alta: el teatro solo gana a la primera vez. Resuelve también FLOW-01. |
| `menu-in .65s` + `head-in .8s` tras el reveal | Un único fundido ≤ 200 ms o ninguno | El contenido no debe seguir apareciendo después de ser utilizable. |
| `.dish-main img { animation: dish-photo-in; animation-timeline: view() }` | Retirar | Movimiento en la superficie más frecuente; no aporta información. |
| `.add-dish`, `.qty button`, `.choose button` sin `:active` ni `transition` | `transition: transform 140ms cubic-bezier(.23,1,.32,1)` y `:active { transform: scale(.97) }` | Un botón debe sentirse escuchado al presionar; usa solo `transform`. |
| `opacity .56s ease-in` en `.scene-eyebrow, .touch-cue` | `ease-out` (p. ej. `cubic-bezier(.23,1,.32,1)`) | `ease-in` arranca lento y se siente pesado. |
| `steamer-drop` `cubic-bezier(.3,1.35,.5,1)` 1,1 s + 0,25 s de retraso | Mantener el rebote, bajar a ≈ 0,7 s sin retraso | Es seña de marca; que no retrase el primer toque posible. |
| Caja de vapor `requestAnimationFrame` a 60 fps constantes | 30 fps en reposo o detener a los 6–8 s | Menor carga CPU/batería; el vapor sigue percibiéndose. |
| `setInterval` de 5 s sin control | Pausa con hover/touch/foco y botón; sin rotación con reduced-motion | Contenido en movimiento no debe competir con la lectura de precios. |

## Rendimiento de las animaciones (animation-performance)
- **Propiedades:** casi todo es `transform`/`opacity` (nivel compuesto). Excepciones: `stage-light` anima `filter`/`background-color` una sola vez; `translate`/`rotate` individuales en la tapa. Sin `transition: all` ni `will-change` en `menu.css`, `banner.css` y `site.css` (grep; `steamer.css` no se revisó para `will-change`).
- **Main thread:** el único driver JS es el canvas de vapor (rAF) y el carrusel (`setInterval`). Los timers de la apertura (`later()`) corren en el hilo principal pero solo programan cambios de clase.
- **Medido (lab):** con CPU ×4 y Slow 4G se registraron 2 tareas largas (89 ms y 52 ms) durante la carga/apertura; sin `layout-shift` al abrir (CLS delta 0). Fluidez de fotogramas **no se midió con un perfil de GPU**; falta grabación en un teléfono real.
- **Reduced motion:** `prefers-reduced-motion: reduce` → 0 animaciones activas, carta utilizable en 76 ms, canvas sin crear. El bloque global `animation: none !important; transition: none !important` es drástico: elimina también transiciones útiles de estado (p. ej. el fundido de "✓ Agregado"); sustituir por fundidos cortos de opacidad.

## Layout shift
CLS 0,0308 en el menú y 0,0053 en el home; origen: cambio de fuente en cabecera. Sin desplazamientos al agregar, subir/bajar cantidades ni abrir la carta.

## Qué se preserva
Escena de la vaporera, sello 饺子, `prefers-reduced-motion`, velo de vapor, entrada del hero del home, `count-pop` (con menor rebote), `cart-appear`.
