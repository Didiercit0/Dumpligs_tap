# Bloque F · Reversión manual

Usar las [capturas Before](screenshots/before/) y el [inventario](INVENTARIO_RECURSOS.md) como referencia.

1. **Portada.** Retirar la precarga responsiva en `index.html` y devolver a la foto principal el `sizes` previo. Restaurar el atributo fijo `poster` en `HomePage.vue` y retirar el observador de video. En destacados, devolver la imagen de origen como único `src` y conservar las dimensiones.
2. **Carta.** En `MenuBanner.vue` restaurar el montaje inicial de todas las imágenes y la clase de visibilidad basada directamente en el índice. Retirar el mapa de fotos solicitadas y su manejador de carga.
3. **Vaporera.** En `SteamerBook.vue` retirar los atributos `srcset` y `sizes` de las tres imágenes. Restaurar el montaje del canvas y del grupo de imágenes en el modo directo y retirar la liberación de canvas añadida al cambiar a `instant`. Conservar el código de apertura, sus estados y curvas del Bloque E.
4. **CSS.** Cambiar las declaraciones refactorizadas a su valor original según [el mapa de colores](CONSISTENCIA_TOKENS.md). El banner anterior usaba `minmax(0,1fr) auto` en móvil. Los chips usaban `min(5.25rem,28vw)` y el grupo de cuatro usaba `calc(50% - 4px)` como base en móvil. Las reglas prefijadas de la cubierta se conservan.
5. **Recursos.** Los originales siguen en su ubicación. Las seis derivadas pueden quedar sin referencia. Su permanencia o retiro queda sujeto a autorización.
6. **Verificación.** Ejecutar TypeScript, compilar a TEMP y repetir portada, hoja móvil, primera apertura, hash, ticket y reproducción local.
