# Bloque D · Reversión manual

Para retirar únicamente el trabajo de Codex y recuperar el estado con el que llegó el Bloque D, usar la [comparativa](COMPARATIVA_BEFORE_AFTER.md) y las capturas históricas de [after](screenshots/after/) como referencia visual.

1. En `src/pages/HomePage.vue`, retirar `followSheetLink` y la observación de la altura de la cabecera. Restaurar el manejador anterior de la hoja, que cerraba al activar un enlace. Quitar el `tabindex="-1"` introducido en las anclas y devolver el vapor a su inicialización inicial.
2. En la misma página, restaurar el bloque «La cocina / De nuestra cocina a tu mesa» encima de la galería. Conservar los tres medios y sus pies. Retirar el riel añadido antes de Pedidos. En las sucursales, devolver el botón a «Mostrar mapa» de una sola apertura y montar el iframe directamente al activarlo.
3. En `src/styles/home.css`, retirar las reglas nuevas de altura y capa de la cabecera, la compactación adicional del hero, la composición de La casa y los ajustes de texto ampliado de pie y tarjetas. Restaurar las columnas anteriores del pie y la galería clara con sus marcos. Mantener la grilla asimétrica de destacados ya recuperada.
4. En `src/pages/HomeFeaturedDishes.vue`, retirar los campos de dimensiones por fotografía y devolver a la miniatura sus dimensiones compartidas anteriores (`width="720" height="540"`).
5. Verificar la portada, un enlace a categoría y el pedido desde el servidor de pruebas. Ejecutar TypeScript y compilar a un directorio temporal. `AGENTS.md`, las notas y las capturas son independientes del sitio.
