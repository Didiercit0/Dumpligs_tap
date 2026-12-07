# Bloque D · Validación funcional

| Escenario | Resultado |
|---|---|
| Navegación por teclado | «Saltar al contenido» es la primera parada. La hoja móvil enfoca Menú, retiene Tab y Shift+Tab y devuelve el foco al botón con Escape. Al seguir «La cocina», el foco llega a `#cocina` y el destino queda debajo de la cabecera. |
| Anclas de escritorio | Ubicación queda debajo de la cabecera fija a 1440. |
| Enlaces a categorías | Dumplings, Ramen y Paquetes llegaron a su hash, abrieron la carta directamente y marcaron la categoría activa. Sus encabezados quedaron a 65–66 px desde el borde superior. |
| Movimiento reducido | Chrome emulado en modo reducido dejó el hero sin animaciones activas y con desplazamiento instantáneo. En modo normal, el vapor se inició y se retiró del DOM al terminar. |
| Mapas | Cada botón mantuvo el foco al abrirse. Se recibieron dos solicitudes al activar los mapas, una por sucursal. Sus búsquedas coincidieron con los destinos de «Cómo llegar». Se comprobó apertura y cierre con respuesta remota simulada. |
| Medios y enlaces | El video local de La casa reprodujo fotogramas en Chrome y conserva controles, póster y `preload="none"`. Aviso legal y Privacidad respondieron correctamente en local. |
| Pedido | El estado vacío bloqueó el envío, Fritos mostró $148, dos unidades sumaron $296 y el formulario señaló la sucursal faltante. Se seleccionó Laureles 1 y se añadió «Poca salsa de soya». |
| Persistencia y WhatsApp | Cantidad, selección de sucursal, instrucciones y total aparecieron en la vista previa exacta y persistieron tras recargar. Al quitar una unidad, el total pasó a $148. Se terminó la prueba antes de navegar a WhatsApp. |

[Hoja móvil con foco](screenshots/validacion-codex/390-hoja-navegacion.png) · [Vista previa](screenshots/validacion-codex/390-pedido-vista-previa.png)
