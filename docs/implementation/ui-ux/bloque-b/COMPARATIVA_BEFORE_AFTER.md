# Bloque B — Comparativa Before / After

Capturas en `screenshots/before/` y `screenshots/after/`. Mediciones y condiciones en `VALIDACION_FUNCIONAL.md`, `VALIDACION_ACCESIBILIDAD.md` y `PRUEBAS_RESPONSIVE.md`.

## 1. Selector de sucursal (UX-02)
| | Antes | Después |
|---|---|---|
| Radio sin marcar | **Disco oscuro relleno** (nativo, `color-scheme: dark`; parecía seleccionado) | **Anillo vacío** de 22 px, `#674a39` sobre `#fffdf7` (7,89:1) |
| Radio marcado | anillo con punto, 17 px, `accent-color` | anillo + punto `--deep` de 22 px; tarjeta con borde `--deep` y fondo `#f6e4d1` |
| Hover | ninguno | tinte `#f6ead5` + anillo `--deep` (solo puntero fino) |
| Foco | anillo verde 2 px en el `input` | anillo `--deep` 3 px en la tarjeta |
| Semántica | `<input type=radio>` nativo | **igual** (mismo `name`, flechas, Espacio, `required`) |
Capturas: `before/ticket-radios-unselected.png` → `after/ticket-radios-unselected.png`, `after/ticket-radios-selected-1.png`, `ticket-radios-selected-2.png`, `ticket-radio-focus.png`.

## 2. Validación de sucursal (UX-06)
| | Antes | Después |
|---|---|---|
| Aviso | Burbuja nativa "Selecciona una de estas opciones." que se cierra sola | **Mensaje persistente** junto al grupo con icono "!" y texto, `role="alert"` |
| Asistencia | sin vínculo con los radios | `aria-describedby="pickup-error"` |
| Foco | primer radio (nativo) | primer radio (explícito) |
| Estilo de tarjetas | sin cambio | tarjetas sin marcar con borde `--deep` |
| Desaparece | al cerrarse la burbuja | **al elegir sucursal** |
| Envío / `checkoutUrl` / mensaje | bloqueado por `required` | **igual** |
Capturas: `before/ticket-validation-native-bubble.png` → `after/ticket-validation-inline.png`, `after/ticket-validation-{320x568,…,1920x1080}.png`.

## 3. Botón "Agregar" (UX-03, parcial)
| | Antes | Después |
|---|---|---|
| Contenedor | ninguno (texto) | borde 2 px `--deep`, radio 8 px |
| Tamaño | 82×44, texto 13,3 px | 116×44, Chakra Petch 700 de 15 px |
| Contraste de texto | `#802e23` sobre crema | `--deep` sobre `#f6ecd9`: 5,94:1 |
| Presión | ninguna | `:active scale(.97)` 140 ms |
| Confirmación | solo cambia el texto | texto + **relleno `--deep`** con texto crema durante "✓ Agregado" |
| Estabilidad | — | ancho 116 y alto de fila 89 sin cambios al pulsar |
| Foco / hover | fondo `#ead8bd` | anillo 3 px `--deep`; hover relleno (solo puntero fino) |
Capturas: `before/add-button-390.png` / `before/add-button-1440.png` → `after/add-button-390.png`, `after/add-button-added-390.png`, `after/menu-{W}x{H}-dishes.png`.

## 4. Carrusel (UX-04)
| | Antes | Después |
|---|---|---|
| Avance | automático cada ~5 s (1/3→2/3→3/3 en 11 s) | **ninguno**: solo manual |
| Pausa | no existía; no se detenía con puntero | no hace falta |
| `prefers-reduced-motion` | seguía rotando | no rota |
| Controles | anterior / siguiente | anterior / siguiente en `role="group"` con nombre |

## 5. Texto ampliado (A11Y-02) — fuente del navegador al 200 %
| Página | Antes (`scrollWidth`/viewport) | Después |
|---|---|---|
| Home 390 / 320 | 511 / 390 y 511 / 320 (título "Dumplings" recortado) | 390 / 390 y 320 / 320 (título en una línea) |
| Menú: cubierta, carta, filas, ticket 390 / 320 | 486 / 390 y 486 / 320 (cabecera y banner fuera de pantalla; "DUMPLIN-GS" partido; nombre del ticket partido en 3–5 líneas) | 390 / 390 y 320 / 320; cabecera en dos filas; categoría completa; nombre del ticket legible con el control de cantidad debajo |
Capturas: `before/fontsize200_390-*` y `fontsize200_320-*` → `after/fontsize200_390-*` y `fontsize200_320-*`.

## 6. Otros
| Hallazgo | Antes | Después |
|---|---|---|
| A11Y-01 controles < 44 px (home 390) | 11 | **0** |
| A11Y-03 foco | anillos de 2 px (verde/rojo/crema), `auto` en "Información" | 3 px unificado en los controles del alcance |
| CONTR-01 nota del banner (p5) | 4,45–4,56 | 5,80–8,11 (22 muestras, 0 fallos) |
| UX-08 horarios | "p. / m." partido | "p.&nbsp;m." sin partir |

## 7. Lo que no cambia (verificado)
Valores de marca (`--ink`, `--red`, `--deep`, crema), Arial, Shojumaru, Chakra Petch, fotografías, productos y precios, totales y enlace de WhatsApp (mismo texto), `useOrder.ts`, `catalog.json`, `dist/`, `.openai/`, la secuencia de la vaporera y la cabecera del Bloque A (regresión comprobada).
