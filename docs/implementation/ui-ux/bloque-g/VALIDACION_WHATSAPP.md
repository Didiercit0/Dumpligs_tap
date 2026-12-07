# Bloque G · Validación de WhatsApp

La navegación real generada por el formulario se interceptó antes de la salida a red. Playwright respondió con una página local de prueba. El host fue `wa.me` y el destino configurado `529624815616` para ambas sucursales. El cambio de sucursal actualiza nombre y dirección en el mensaje.

- **W01**, dos navegaciones interceptadas. Se verificó que el valor decodificado de `text` fuera idéntico a la vista previa y que la query coincidiera con `encodeURIComponent` aplicado al mensaje completo.
- Se comprobó el contenido de un pedido de prueba con promoción, nombre, opción, cantidad, subtotal, total y condición de martes a viernes. Se verificaron `×`, signo peso, acentos, saltos de línea, `&`, `+`, `#`, `?` y emoji.
- La primera ejecución valida que el bloque de instrucciones se omite al dejarlo vacío. La segunda usó una nota ficticia de dos líneas y conservó sus caracteres y salto.
- **O05** confirma que la validación en línea captura el intento sin sucursal, enfoca el primer radio y permite continuar después de elegirla.

Total de navegaciones reenviadas a WhatsApp: **0**. La cuenta, entrega y recepción externas quedan fuera de esta prueba local.
