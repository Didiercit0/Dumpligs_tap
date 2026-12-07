# Bloque F · Revisión de CSS

| Hallazgo | Comprobación | Resultado |
|---|---|---|
| Repeticiones en valores de color | Recuento de declaraciones vía PostCSS y comparación del rol de sus selectores. | 26 usos directos menos sin cambio en los 111 colores distintos. [Tokens](CONSISTENCIA_TOKENS.md) |
| Declaración idéntica repetida en una misma regla | Recorrido de reglas y comparación de propiedad, valor e importancia. | Cero repeticiones exactas detectadas dentro de la misma regla. |
| Solapamiento entre reglas base, carta y portadas | Se inspeccionaron selectores compuestos, estados, condiciones de movimiento y media queries. | Se conservan las capas de estilos por superficie. Un mismo selector entre breakpoints no implica redundancia. |
| Antigua familia `.choose` y variantes de selectores de pedido | Se revisaron las clases de Vue, componentes de variante, ticket y enlaces legales. Las coincidencias por nombre no son prueba suficiente de desuso global. | Candidatas para una limpieza específica futura. Este bloque conserva las reglas. |
| Cubierta y vista previa | El selector directo `.menu-book > summary` se conserva. El ticket conserva su regla de foco. | La vista previa se abrió con teclado y mantuvo 44 px de altura, fondo y borde en Playwright. |
| Choques con texto ampliado | Se compararon rectángulos de enlace y flechas del banner y cajas de texto frente al borde de cada chip. | A 200 %, el banner pasa a una sola columna cuando falta espacio. Los chips reordenan sus filas según su ancho mínimo en rem. No se vieron choques o etiquetas fuera del chip en seis anchos verificados. |
| CSS de carga | Resource Timing marcó dos hojas bloqueantes en cada superficie. El CSS base y la hoja específica son necesarios para la primera vista. | Se priorizaron imágenes y solicitudes evitables. Se conserva el orden de las hojas para evitar un render sin estilos. |

Se revisaron también las clases que asigna Vue y las condiciones de la escena, el banner, los chips, la hoja móvil y el ticket. No se retiraron reglas basándose en cobertura de una sola ruta.
