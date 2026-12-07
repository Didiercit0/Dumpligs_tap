# Bloque C — Comparativa Before / After

Capturas «before»: `screenshots/before/`; «after»: `screenshots/after/`.

| Before | After | Why |
|---|---|---|
| Banner de ~330–350 px en móvil; primer platillo a 494–516 px | Banner compacto de 205–211 px; primer platillo a 384–401 px | La carta debe alcanzarse sin superar un póster |
| Enlaces de categoría sin estado activo | Pestaña activa con relleno `--deep`, sincronizada con scroll y hash, centrada en la tira | Orientación en una carta de 39 platillos |
| Opciones en `<select>` | Chips con precio por opción (radios nativos) | Elegir variante en un toque y ver el precio antes de agregar |
| Botón «Agregar» siempre igual; cantidades solo en el ticket | `[−] N [+]` por variante en la propia fila | Ajustar sin saltar al ticket |
| Reserva de espacio de foto en platillos sin imagen | La fila no reserva espacio; sin sellos ni imágenes generadas | Alineación limpia, sin inventar contenido |
| Estado vacío solo con texto | Texto + botón «Ver la carta» | Salida clara |
| Botón flotante `fixed`, tapaba el final de la carta | `sticky`, con etiqueta, conteo y total; no cubre contenido ni a 200 % de fuente | Que el total esté a la vista sin estorbar |
| Sin forma de revisar el texto a enviar | `<details>` «Ver el mensaje que se enviará», idéntico al enviado | Confianza antes de salir a WhatsApp |
| Sin respuesta táctil en controles de cantidad | `:active scale(.97)` 140 ms ease-out, solo en controles modificados; nada con reduced-motion | Retroalimentación sin animar acciones frecuentes de lista |

## Tabla Emil (movimiento)

| Before | After | Why |
|---|---|---|
| Sin transición en el nuevo control de cantidad | `transform 140ms cubic-bezier(.23,1,.32,1)` en `:active` | Respuesta inmediata |
| Valor de cantidad estático | Pequeño `pop` de opacidad/escala al cambiar (`:key`), omitido con reduced-motion | Confirma el cambio sin mover el layout |
| Chip sin transición de estado | Cambio de fondo/borde 140 ms | Solo propiedades baratas, sin `transition: all` |
| Escala desde 0 / `ease-in` | Ninguna | Regla Emil respetada |
