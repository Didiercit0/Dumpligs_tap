# Pruebas funcionales del flujo de pedido

Playwright (Chrome, 390×844, sesión aislada) contra `localhost:5181`. La navegación a `wa.me` se **interceptó y abortó** (`page.route`) para leer la URL sin salir del sitio ni enviar nada; el único "request failed" registrado es ese aborto intencional. No se tocaron datos comerciales ni se accedió a producción.

| # | Escenario | Resultado | Estado |
|---|---|---|---|
| 1 | Acceso desde home ("Armar mi pedido") | Navega a `/menu.html` | PASS |
| 2 | Acceso directo a `menu.html` (QR) | Carga la cubierta; 0 errores de consola | PASS |
| 3 | Abrir la vaporera (clic en la cubierta) | Abre; **2 467 ms** hasta carta utilizable; el foco llega al `h1` | PASS con hallazgo MOT-01 |
| 4 | Consultar categorías/platillos | 39 platillos; 7 categorías en el índice; encabezados h1→h2→h3 | PASS |
| 5 | Opciones del platillo | `selectOption` cambia el precio mostrado (p. ej. "Fritos · $148") | PASS |
| 6 | Agregar productos | "✓ Agregado" 900 ms; contador del header y dock "Revisar mi pedido · N" | PASS |
| 7 | Cantidades +/− | 2→3→1 con subtotales correctos | PASS |
| 8 | Eliminar productos | Llegar a 0 quita la línea; con el pedido vacío se limpian sucursal e indicaciones y el foco vuelve a la cubierta | PASS |
| 9 | Pedido vacío | "Tu vaporera está vacía. Abre la carta y elige tus platos."; botón deshabilitado; dock oculto | PASS |
| 10 | Subtotales y total | 148×2 + 149 = **$445**; con 3×148 + 149 = **$593**; con 1×148 + 149 = **$297** — todos correctos | PASS |
| 11 | Sucursales | 2 radios: Laureles 1 y Plaza Kafeto (la tercera sucursal no existe en los datos y no se inventó) | PASS |
| 12 | Continuar sin sucursal | No navega (0 solicitudes a wa.me); burbuja nativa "Selecciona una de estas opciones." | PASS con hallazgo UX-06 |
| 13 | Mensaje/enlace de WhatsApp | URL a `wa.me/529624815616?text=…` con saludo, líneas `1 × … · $148`, total, sucursal + dirección, indicaciones (`&` bien codificado) y "¿Me confirman la disponibilidad?" | PASS |
| 14 | Recarga | El pedido, la sucursal y las indicaciones persisten (sessionStorage); la carta vuelve a cerrarse | PASS con hallazgo FLOW-01 |
| 15 | Teclado | Ver abajo | PASS con observaciones |
| 16 | Consola/red | 0 errores, 0 advertencias; sin respuestas ≥ 400 | PASS |

Mensaje decodificado (pedido de prueba):
```
Hola, Dumplings Tap. Quisiera pedir:
1 × Dumplings de puerco · 12 piezas · Fritos · $148
1 × Dumplings de pollo · 12 piezas · Al vapor · $149

Total: $297 MXN

Recoger en sucursal: Laureles 1
Calle Mangos #10, entre Palmas y Naranjos, Los Naranjos.

Indicaciones para el pedido: Poca salsa & chile aparte
¿Me confirman la disponibilidad?
```

## Teclado
- Orden en la cubierta: enlace "Saltar a la carta" → logo → "Mi pedido" → "Información" → cubierta (vaporera) → (un contenedor de 390×920 sin anillo visible) → de nuevo "Saltar". El **contenedor intermedio sin anillo** se registró pero no se identificó su origen (hipótesis; revisar `.menu-main`/`details`).
- La cubierta muestra un anillo punteado propio al recibir el foco (`kbd-390-cover-focus.png`). **Enter** abre la carta (`event.detail === 0`), el foco va al `h1`, `scene-lock` se libera.
- Con la carta abierta el orden es lógico: "Ver promociones" → anterior/siguiente → 7 categorías → select y "Agregar" de cada platillo. Anillos visibles (2–3 px propios; `outline: auto` en "Agregar" e "Información": A11Y-03).
- Al quitar la última línea del ticket el foco regresa a la cubierta (`emptyFocus`), sin pérdida de foco.
- **No probado:** recorrido completo por teclado del ticket (radios con flechas, textarea, envío con Enter), lector de pantalla.

## Límites
Solo se probó el flujo a 390 px; falta repetirlo a 320 y 1440. El envío real a WhatsApp no se ejecutó. La sesión se limpió con `sessionStorage.clear()` al inicio.
