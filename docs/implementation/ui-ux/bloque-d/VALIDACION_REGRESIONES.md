# Bloque D · Validación de regresiones

| Bloque | Comprobación |
|---|---|
| A | Carta de 320 px sin desborde. La primera entrada ordinaria mostró la vaporera cerrada. Enter activó `lid-off`, `hand-reach` y el canvas de vapor. La escena liberó el scroll. La recarga y los enlaces profundos evitaron la repetición. «Ir directo a la carta» abrió el menú y el deslizamiento emulado funcionó con movimiento reducido. |
| B | Controles de tamaño verificado, uso de teclado, error persistente por sucursal faltante, foco conservado y botones manuales anterior/siguiente del destacado de la carta. |
| C | Categoría activa, fichas de menú, variante Fritos con precio derivado, incrementos, resta y ticket con subtotal, instrucciones y vista previa persistentes. |

[Vaporera cerrada](screenshots/validacion-codex/390-vaporera-cerrada.png) · [Escena en curso](screenshots/validacion-codex/390-vaporera-durante.png) · [Pedido verificado](screenshots/validacion-codex/390-pedido-vista-previa.png)

## Integridad

SHA-256 idéntico antes y después en `SteamerBook.vue`, `steamer.css`, `sceneState.ts`, `useOrder.ts`, `catalog.json` y `branches.ts`. La lógica Combined, los movimientos originales de los dumplings, la mano, la tapa, el vapor y los recursos de la escena se preservaron. La compilación temporal confirmó que las entradas multipágina siguen resolviendo.

En una vista estable se registraron 32 respuestas locales, todas por debajo de HTTP 400, con cero imágenes fallidas. No aparecieron errores o advertencias de consola ni excepciones de página. Al navegar rápido o pausar el video, Chrome registró cancelaciones `net::ERR_ABORTED` de imágenes diferidas o del MP4. Las imágenes se decodificaron correctamente y se confirmó reproducción del MP4. Las pruebas no cubren producción, dispositivo físico ni un envío real de WhatsApp.
