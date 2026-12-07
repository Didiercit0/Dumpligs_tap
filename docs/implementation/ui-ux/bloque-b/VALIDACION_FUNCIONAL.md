# Bloque B — Validación funcional y técnica

Chrome (Playwright), Vite propio (`localhost:5185`), contextos aislados. **Los envíos a WhatsApp se interceptaron y abortaron (`page.route`): no se navegó a `wa.me` ni se envió nada.** Esa única solicitud "fallida" es el aborto intencional y se excluye del recuento. Sin acceso a producción; datos comerciales intactos.

## 1. Pruebas funcionales solicitadas (18)
| # | Prueba | Evidencia | Resultado |
|---|---|---|---|
| 1 | Selección de cada sucursal | Laureles 1 y Plaza Kafeto: al elegir una, queda `checked`, anillo + punto, borde `--deep`; la otra vuelve a vacío | **PASS** |
| 2 | Continuar sin sucursal | 0 peticiones a `wa.me`; el envío sigue bloqueado por `required` | **PASS** |
| 3 | Aparece el mensaje | `role="alert"`, texto "Elige la sucursal donde vas a recoger tu pedido." + icono "!", dentro del `fieldset`, `aria-describedby` en los radios, foco en el primer radio, tarjetas sin marcar con borde `--deep` | **PASS** |
| 4 | Desaparece al corregir | Con cada sucursal elegida: mensaje y `aria-describedby` eliminados | **PASS** |
| 5 | Teclado | Flecha abajo/arriba en el grupo; foco con anillo de 3 px `--deep` en la tarjeta; Espacio/flechas seleccionan | **PASS** |
| 6 | Estados de selección y foco | sin marcar / marcada / hover (tinte `#f6ead5` + anillo `--deep`) / foco / validación comprobados; *disabled* no aplica | **PASS** |
| 7 | Agregar productos | "✓ Agregado" con relleno `--deep` 900 ms y vuelta a "+ Agregar"; contador de cabecera correcto | **PASS** |
| 8 | Producto con opciones | "Dumplings de puerco · Fritos" ($148) y "Al vapor" ($129) quedan como líneas distintas | **PASS** |
| 9 | Modificar cantidades | `+` → ×2 y total $555; `−` → ×1 y total $426 | **PASS** |
| 10 | Eliminar productos | hasta 0: "Tu vaporera está vacía…", botón deshabilitado, almacén `[]` | **PASS** |
| 11 | Persistencia | tras recargar: contador, total y sucursal idénticos; la carta abre directa (Bloque A) | **PASS** |
| 12 | Totales | 129 + 148 + 149 = **$426** (también $278 con 129 + 149) | **PASS** |
| 13 | Enlace de WhatsApp | 1 petición interceptada: "Hola, Dumplings Tap. Quisiera pedir: / 1 × Dumplings de puerco · 12 piezas · Al vapor · $129 / 1 × … · Fritos · $148 / 1 × Dumplings de pollo … · $149 / Total: $426 MXN / Recoger en sucursal: Laureles 1 / Calle Mangos #10… / ¿Me confirman la disponibilidad?" — **formato idéntico al del Bloque A** (no se tocó `useOrder.ts`) | **PASS** |
| 14 | Carrusel | 11 s sin interacción: sin cambios; "siguiente"/"anterior" y Enter con foco en el botón cambian la diapositiva | **PASS** |
| 15 | `prefers-reduced-motion` | carrusel no avanza solo en 6,5 s; manual funciona; transición del botón Agregar `0s` | **PASS** |
| 16 | Regresión cabecera (A) | sin desborde en 16 anchos; "Mi pedido N" 48 px; cabecera 64 px | **PASS** |
| 17 | Regresión vaporera (A) | carta operable a **477 ms** (medido dentro de la página); tras abrir: abierta, sin `scene-lock`, marca `"1"`; "Ir directo a la carta" abre y el foco llega a `menu-title` | **PASS** |
| 18 | Acceso tras recargar | recarga abre la carta directa, `summary` oculto, contador y sucursal conservados | **PASS** |
Táctil (`touchscreen.tap`, contexto con `hasTouch`): tocar "+ Agregar" → "Mi pedido 1"; tocar "Continuar" sin sucursal → mensaje; tocar la tarjeta de Plaza Kafeto → `plaza-kafeto` y mensaje fuera. **PASS** (táctil emulado, no físico).

## 2. Otras comprobaciones
| Comprobación | Resultado |
|---|---|
| Estabilidad del layout al agregar | Ancho del botón 116 px antes y después; alto de la fila 89 px antes y después (sin desplazamiento) |
| Consola | 0 errores/advertencias en todos los contextos (flujo, persistencia, táctil, carrusel, home 390/768/1440, 8 resoluciones) |
| Solicitudes fallidas | 0 (excluyendo el aborto intencional de `wa.me`) |
| Desbordes | 0 en 8 resoluciones, cerrado/abierto/ticket; 0 con fuente al 200 % en 390 y 320 px; 0 con zoom 200/400 % |
| Contraste del texto del banner sobre foto | 22 muestras, 0 fallos (p5 de la nota 5,80–8,11) |

## 3. Verificaciones técnicas
| Verificación | Resultado |
|---|---|
| `vue-tsc --noEmit` | **PASS** (salida 0, sin mensajes; ejecutado varias veces durante el bloque y al final) |
| `vite build` | **PASS** a un **directorio temporal** (`--outDir` fuera del proyecto, `--emptyOutDir`), borrado después; `menu` JS 18,91 kB (gzip 7,66) y CSS 23,08 kB (gzip 6,10); `site` CSS 11,63 kB; `home` JS 8,81 kB |
| `npm run build` | **No ejecutado** a propósito (escribiría en `dist/`) |
| `dist/` | **Intacto**: `dist/index.html` conserva 2026-12-03 18:19:03 antes y después |
| Detector de Impeccable (`detect src`) | 3 hallazgos `bounce-easing`, **los mismos preexistentes** (`steamer.css`, líneas 250, 254, 418; antes 247, 251, 415; solo cambió el número de línea). Hooks de edición: sin hallazgos deterministas; tras 6 ediciones por archivo el propio hook anunció que suprimía más avisos (no fue una supresión mía) |
| Dependencias / publicación | Sin cambios; no se tocó `package.json`, `vercel.json` ni `.openai/` |

## 4. Resumen
**PASS:** 18/18 pruebas funcionales y las de regresión. **FAIL / BLOCKED:** ninguno. Hallazgo durante la prueba (corregido): el mensaje de error quedaba bajo el pliegue a 320×568.

## 5. Regresión del Bloque A (detalle)
- Cabecera: barrido en 16 anchos sin desbordes; icono de menú < 380 px; "Información" con texto desde 384 px.
- Vaporera: operable 477 ms (en el Bloque A: 477–478); recarga directa; "Ir directo a la carta" operativo. `steamer.css` se tocó solo para reservar la franja del botón y pasar la cubierta a `min-height` (justificación: texto ampliado); la secuencia de animación no cambió.

## 6. Limitaciones
Solo Chromium; táctil emulado; no se probó Safari/iOS ni lector de pantalla; el servidor de desarrollo no representa el rendimiento de producción.
