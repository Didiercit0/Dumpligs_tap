# Resumen ejecutivo — Auditoría UI/UX y Design Engineering (Etapa 2)

Dumplings Tap · 2026-12-04 · Solo lectura: no se modificó código, CSS, componentes, catálogo ni lógica del pedido.

## Veredicto
Identidad fuerte y propia; el flujo de pedido funciona de punta a punta y calcula bien. Los problemas reales son pocos y concretos: **la apertura de la vaporera obliga a esperar 2,5 s**, **la cabecera del menú desborda a 320 px**, y la **acción "+ Agregar" y el selector de sucursal comunican poco**. Impeccable: **14/20 (Bueno)**.

## Hallazgos por prioridad (22)
| P0 | P1 | P2 | P3 |
|---|---|---|---|
| 0 | 2 | 11 | 9 |

- **P1:** UX-01 desborde del menú a 320 px (WCAG 1.4.10); MOT-01 apertura de 2 467 ms.
- **P2:** UX-02 radios ambiguos · UX-03 "+ Agregar" sin peso · UX-04 carrusel sin pausa (WCAG 2.2.2) · FLOW-01 recarga cierra la carta · UX-05 banner domina la primera pantalla · MOT-02 animación al hacer scroll · MOT-03 sin `:active` · A11Y-01 objetivos de 23 px · A11Y-02 texto al 200 % · UX-06 error solo nativo · PERF-01 peso/LCP de la cubierta.
- **P3:** UX-07, UX-08, PERF-02, PERF-03, TOK-01, ASSET-01, A11Y-03, TASTE-01, TASTE-02.

## Fortalezas
Marca inconfundible (Shojumaru, sello 饺子, vaporera); fotografía real; ritmo oscuro/crema/rojo; ticket claro; semántica y foco bien resueltos; cero errores de consola; sin desborde a ≥ 360 px; `prefers-reduced-motion` funcional (carta utilizable en 76 ms).

## Problemas del home
Tarjeta huérfana a 768 (UX-07); objetivos de 23 px en nav/footer (A11Y-01); título que se corta con texto al 200 % (A11Y-02); horarios con viudas (UX-08); mensaje "hecho en casa" repetido (TASTE-02, estético).

## Problemas del menú digital
Apertura de 2,5 s (MOT-01) y recarga que vuelve a cerrar la carta (FLOW-01); cabecera desbordada a 320 (UX-01); "+ Agregar" débil (UX-03); radios ambiguos (UX-02); banner alto en móvil (UX-05); carrusel automático (UX-04); sin respuesta al presionar (MOT-03).

## Resultados funcionales
16 escenarios: todos funcionan. Totales correctos ($445 / $593 / $297), persistencia en recarga, validación de sucursal, mensaje de WhatsApp correcto (interceptado, **no enviado**). Detalle en `PRUEBAS_FLUJO_PEDIDO.md`.

## Responsive
Solo 320 px desborda (menú: 335 px). Detalle por resolución en `PRUEBAS_RESPONSIVE.md`.

## Accesibilidad (referencia WCAG 2.2 AA, no declaración de cumplimiento)
Sin fallos de contraste medibles en texto sobre fondo sólido (el texto sobre fotos no se midió). Incumplimientos probables: 1.4.10 (UX-01, comprobado), 2.2.2 (UX-04, en código). A revisar: 2.5.8 (A11Y-01), 1.4.4 (A11Y-02). La prueba automática y manual limitada **no demuestra conformidad completa**; faltan lector de pantalla, recorrido por teclado del ticket y dispositivos reales.

## Animaciones
Coherentes y mayormente en `transform`/`opacity`. Cambios propuestos en Before/After: acortar y poder omitir la apertura, quitar la animación por scroll de las fotos, añadir `:active`, `ease-out` en opacidad, 30 fps o pausa del vapor, pausa del carrusel.

## Orden de implementación sugerido
UX-01 → MOT-01/FLOW-01 → UX-02/UX-06/UX-03/MOT-03 → UX-04/UX-05/MOT-02 → A11Y-01/02 + PERF-01/02 → P3. Plan completo en `PLAN_DE_MEJORAS.md`.

## Skills utilizadas
- **playwright-cli**: invocada en la Etapa 1.1 y aplicada en esta (sesión aislada, run-code, capturas, emulación de red/CPU y reduced-motion).
- **impeccable**: invocada explícitamente en esta etapa (`audit`), con su `reference/audit.md` y el detector (`detect` sobre `src` y sobre ambas páginas a 390 y 1440). No se activó live mode ni se guardó el reporte.
- **emil-design-eng** y **design-taste-frontend**: invocadas en la Etapa 1.1; sus instrucciones seguían cargadas en esta sesión y se aplicaron sin volver a invocarlas. Taste solo como criterio, sin scripts.
- **animation-performance** (complementaria de Emil): invocada en esta etapa. **review-animations** no pudo invocarse (solo el usuario puede lanzarla); su flujo no se simuló.

## Evidencias
`docs/audits/ui-ux/`: este resumen, `AUDITORIA_UI_UX.md` (registro completo), `AUDITORIA_DIRECCION_ARTISTICA.md`, `AUDITORIA_ANIMACIONES.md`, `PRUEBAS_RESPONSIVE.md`, `PRUEBAS_FLUJO_PEDIDO.md`, `AUDITORIA_RENDIMIENTO.md`, `PLAN_DE_MEJORAS.md` y `screenshots/` (capturas de 8 resoluciones × 2 páginas, estados abierto/cerrado y del flujo).

## Limitaciones
- Capturas de 360, 430, 1024 y 1920 generadas pero no inspeccionadas a ojo; todas las demás sí.
- Solo Chrome; sin dispositivos físicos, Safari ni Firefox; sin lector de pantalla.
- Rendimiento: mediciones de laboratorio de una sola ejecución; no son datos de usuarios reales.
- Contraste: no se midió el texto sobre fotografías (banner, sello del hero).
- Flujo de pedido probado solo a 390 px.
- La tercera sucursal sigue sin datos; no se inventó nada.
- `dist/` y `.openai/` aparecen modificados/eliminados en `git status` (consultado con `-c safe.directory`, sin cambiar la configuración); no los toqué ni ejecuté `build`, pero no pude confirmar cuándo cambiaron.
