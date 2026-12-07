# Bloque A — Validación funcional y técnica

Chrome (Playwright), Vite propio en el puerto 5184, contextos aislados. **El envío a WhatsApp se interceptó (`page.route`) y se abortó: no se navegó a `wa.me` ni se envió nada** (esa única "solicitud fallida" es el aborto intencional y se excluye del recuento). Ningún dato comercial se modificó; no se accedió a producción.

## 1. Flujo del pedido (390×844)
| # | Prueba | Resultado |
|---|---|---|
| 12 | Información del establecimiento: menú desplegable | 4 enlaces ("Volver al inicio", "Dónde encontrarnos", "Aviso legal", "Privacidad y cookies") de 44 px dentro del viewport; Escape cierra | **PASS** |
| 13 | Apertura del ticket ("Mi pedido") | `#pedido` en la URL; el ticket queda visible (tras ≈ 2,5 s: `scroll-behavior: smooth` tarda más de 0,5 s en la página larga) | **PASS** |
| 14 | Agregar un producto | Botón muestra "✓ Agregado"; cabecera "Mi pedido 2" tras 2 productos | **PASS** |
| 15 | Cambiar cantidades | `+` → cantidad 2 y total $407; `−` → cantidad 1 y total $278 | **PASS** |
| 16 | Eliminar producto | Al llegar a 0 la línea sale; con el pedido vacío: "Tu vaporera está vacía. Abre la carta y elige tus platos.", botón deshabilitado, almacén `[]`; **el foco pasa a `menu-title`** (nuevo comportamiento, ver §3) | **PASS** |
| 17 | Persistencia del pedido | Tras recargar: pedido y sucursal idénticos (`orderKept`, `pickupKept`) | **PASS** |
| 18 | Selección de sucursal | `laureles-1` queda marcada | **PASS** |
| 19 | Mensaje/enlace de WhatsApp | 1 petición interceptada: "Hola, Dumplings Tap. Quisiera pedir: / 1 × Dumplings de puerco · 12 piezas · Al vapor · $129 / 1 × Dumplings de pollo · 12 piezas · Al vapor · $149 / Total: $278 MXN / Recoger en sucursal: Laureles 1": formato idéntico al de la línea base; total = $129 + $149 | **PASS** |
Totales y mensaje no podían cambiar (no se tocó `useOrder.ts`); se confirmó que siguen igual.

## 2. Comprobaciones transversales
| Comprobación | Resultado |
|---|---|
| Errores de consola (advertencias y errores) | **0** en todos los contextos (cabecera, escenarios, 8 resoluciones, táctil) |
| Solicitudes fallidas / respuestas ≥ 400 | **0** (excluido el aborto intencional de `wa.me`) |
| Desbordes horizontales | **0** en 8 resoluciones, cerrado y abierto, y en 40 anchos (320–440 px) |
| Estabilidad de la cabecera | 64 px de alto en todos los anchos; sin salto al abrir |
| Accesibilidad de controles | "Información" 44×44 (icono) con nombre accesible; "Ir directo a la carta" 176×44; "Mi pedido" 48 px; foco visible (anillo propio de la cubierta, punteado en el botón, `auto` en "Información") |
| Teclado | Enter abre y el foco llega al `h1`; Tab tras abrir va a "Ver promociones"; Enter sobre "Ir directo" abre sin escena |
| Contrastes del botón nuevo | Texto `#f8e6cc` sobre fondo de la escena 13,65:1 a 15,95:1; borde `#a15d46` 3,31–3,87:1 (≥ 3:1, WCAG 1.4.11); anillo de foco `#f2c592` 10,47:1; hover `#241811` sobre `#f8e6cc` 14,16:1. Es una comprobación por cálculo con los colores del CSS, no una medición sobre píxeles reales |

## 3. Cambio de comportamiento a tener en cuenta
Con la cubierta oculta (modo directo) `focusCover()` —que usa el pedido al vaciarse para devolver el foco— envía el foco al `h1` de la carta en lugar de a la cubierta, que no existe en ese modo. Antes el foco iba a la cubierta cerrada. No hay pérdida de foco, pero el destino cambió.

## 4. Verificaciones técnicas
| Verificación | Resultado |
|---|---|
| `package.json` | scripts `dev`, `build` (`vue-tsc --noEmit && vite build`), `preview` |
| `vue-tsc --noEmit` | **PASS** (código de salida 0, sin mensajes) |
| `vite build` | **PASS** — ejecutado a un **directorio temporal** (`--outDir` fuera del proyecto, `--emptyOutDir`) y borrado después; 56 módulos; `menu` JS 19,04 kB (gzip 7,71) y CSS 21,14 kB (gzip 5,79) |
| `npm run build` | **No ejecutado** a propósito (escribiría en `dist/`) |
| `dist/` | **Intacto**: `dist/index.html` conserva la fecha 2026-12-03 18:19:03 antes y después |
| Detector de Impeccable (`detect src`) | 3 hallazgos `bounce-easing`, **los mismos preexistentes** (`steamer.css` 247, 251 y 415; antes 204, 208 y 341). Los hooks de edición no reportaron nada en los 5 archivos de UI modificados |
| Dependencias / configuración de alojamiento | Sin cambios |
Hooks: ningún hallazgo atribuible a los cambios del bloque; los 3 existentes son anteriores (animación de caída de la vaporera y `count-pop`), no se amplió el alcance ni se suprimió nada.

## 5. Resumen de estados
PASS: 19/19 escenarios solicitados con evidencia (los 19 se ejecutaron). BLOCKED: ninguno. FAIL: ninguno. Desviación documentada: carta operable 477 ms frente al objetivo de ≈ 450 ms.

## 6. Limitaciones y regresiones posibles
Solo Chromium y sin dispositivo físico; gesto táctil sintetizado; no se probó restauración de scroll al recargar en modo directo, bfcache ni `#pedido` con la escena en curso; el servidor de desarrollo no representa el rendimiento de producción; el modo directo oculta la cubierta con `display: none` (si más adelante se quisiera volver a ver la vaporera en la misma sesión habría que añadir un control).
