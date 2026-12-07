# Bloque G · Reversión manual

El único cambio de aplicación está en `src/features/menu/OrderSummary.vue`. Para revertir G-01, retirar la referencia `browse`, el atributo `ref="browse"` del enlace «Ver la carta» y la rama que enfoca el enlace tras borrar la última línea. Conservar la rama que enfoca una línea vecina y el evento `emptyFocus` original.

Después, ejecutar TypeScript y compilar a TEMP. Repetir O03 desde `#pedido` y comprobar que O01, O04, O05 y W01 siguen funcionando. Los informes y capturas son independientes de la aplicación.
