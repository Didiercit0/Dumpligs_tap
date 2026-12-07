# Bloque G · Registro de defectos

| ID | Prioridad | Reproducción | Causa | Corrección y confirmación |
|---|---|---|---|---|
| G-01 | P2 | Agregar productos, abrir `#pedido`, quitar la última línea. A 390 px el título al que saltó el foco quedó a y≈−5691 mientras el ticket vacío permanecía abierto. | `OrderSummary` emitía siempre `emptyFocus` al borrar la última línea. La carta enfocaba el título remoto con `preventScroll`. | Se enfoca «Ver la carta» cuando el enlace está renderizado y se lo trae al viewport de inmediato. Se mantiene el fallback con el ticket oculto. El reensayo de teclado registró anillo sólido y rectángulo vertical 793–837 px en un viewport de 844 px. Enter volvió al título. |

[Estado vacío inicial](screenshots/390-ticket-vacio-before.png) · [Foco tras corregir](screenshots/390-ticket-vacio.png)

Durante el primer ensayo, tres afirmaciones del guion indicaron FAIL. Se ajustaron la comprobación del contenido válido de `robots.txt`, la entrada a cada hash desde otra página y la apertura explícita de `#pedido` antes de probar el vacío. Esta última reveló el problema real de foco G-01. El ticket vacío fuera de `#pedido` se oculta por diseño.

Se conservan dos avisos estáticos de rebote intencional en la vaporera. No se detectaron P0 ni P1 en el alcance local. El uso de un recurso defectuoso y el fallo de Maps fueron inyecciones de prueba.
