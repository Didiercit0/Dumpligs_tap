# Bloque E · Reversión manual

La [comparativa](COMPARATIVA_BEFORE_AFTER.md), el [inventario de partida](INVENTARIO_ANIMACIONES.md) y las [capturas iniciales](screenshots/before/) registran los valores de referencia.

1. **Velo y traspaso.** En `SteamerBook.vue` devolver el disparador del velo a 200 ms. En `steamer.css` restaurar opacidad 1 y fundidos de 250/300 ms. `menu-in` y `head-in` partían de opacidad 0 y 6 px. Conservar el desbloqueo a 450 ms y los 700 ms de la mano y la tapa.
2. **Vapor.** En `steam.ts` devolver la emisión a la lectura geométrica por partícula y la limpieza del canvas completo. Restaurar el observador anterior que detenía la cadena tras el próximo frame. En `SteamerBook.vue`, devolver la inicialización a una comprobación al montar y retirar el listener de cambio si se requiere el comportamiento anterior. Mantener el mismo número de partículas, activos y escena.
3. **Cubierta y vista previa.** Si se requiere reproducir el estilo anterior, devolver los selectores de cubierta de `site.css` y `steamer.css` a descendientes. Restaurar también las anulaciones de la vista previa para que ninguna regla de escenario alcance el ticket.
4. **Menú.** Si se quiere recuperar el movimiento anterior, volver a `count-pop` con su clave en `MenuPage.vue`, el escalado de números y el bloque de animaciones de cantidad en `menu.css` y `DishRow.vue`. Restaurar por separado el efecto de miniaturas `dish-photo-in` en `steamer.css`.
5. **Portada.** Para volver al panel anterior, retirar `navImmediate` y `toggleNav` de `HomePage.vue`, y `.nav-sheet.is-immediate` de `home.css`. Las secciones vuelven a 480 ms, 14 px y opacidad .55 en `site.css`. Sus segundos elementos tenían 100 ms adicionales.
6. **Comprobación.** Abrir la vaporera desde una sesión nueva, probar gesto, atajo, categorías, ticket y vista previa, y volver a ejecutar TypeScript y la compilación temporal.
