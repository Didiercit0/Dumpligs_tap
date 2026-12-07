# Bloque G · Flujo de pedidos

Se comparó el DOM, categoría por categoría, con `catalog.json`: siete secciones, 39 filas, 17 con foto y 22 sin foto, con nombres, descripciones, precios, rutas de foto y opciones coincidentes. Cada hash se abrió desde otra página para probar la entrada profunda inicial.

| Caso | Flujo | Comprobación |
|---|---|---|
| O01 · A | Ramen mixto sin opciones ×2 | Importe $378, contador de dos unidades, sucursal y vista previa. |
| O02 · B | Puerco al vapor y frito | Variantes independientes. Tres al vapor y dos fritas al final, total $683. |
| O03 · C | Dos variantes y ramen. Restar desde la carta y quitar desde el ticket | Tres líneas bajan a cero. En `#pedido` se conserva el estado vacío, checkout deshabilitado y foco visible en «Ver la carta». Enter regresa al título. |
| O04 · D | Recarga y regreso desde portada | Pedido, nota y Plaza Kafeto persisten en la pestaña. Borrar solo la marca de la escena vuelve a presentar la cubierta, con pedido intacto. |
| O05 · E | Intentar continuar sin sucursal | Alerta y foco en el primer radio. Seleccionar sucursal limpia el error y habilita la vista previa. |
| W01 · F | Laureles 1 y cambio a Plaza Kafeto | El destino de WhatsApp coincide con la configuración común y la dirección en el mensaje refleja la sucursal seleccionada. |

M03 confirma el hit test del último producto con pedido y permite alcanzarlo pese al botón sticky. La prueba de almacenamiento bloqueado comprueba los límites de persistencia: se puede pedir en memoria y el carrito vuelve a cero al recargar.

[Ticket sencillo](screenshots/390-ticket-simple.png) · [Estado vacío](screenshots/390-ticket-vacio.png) · [Validación de sucursal](screenshots/390-error-sucursal.png) · [WhatsApp](VALIDACION_WHATSAPP.md)
