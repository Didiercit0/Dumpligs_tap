# Bloque C — Validación funcional (Playwright, contextos nuevos, 390×844 salvo indicación)

Servidor propio de Vite en el puerto 5186. Todo `wa.me` se interceptó y abortó: no se envió ningún mensaje. Consola: 0 errores/advertencias; red: 0 solicitudes fallidas ni ≥400.

| # | Prueba | Resultado |
|---|---|---|
| 1 | Navegación por categorías: clic en cada una de las 7 → hash, destino a 65 px del borde, pestaña activa visible en la tira | PASA (Promos queda a 297 px por ser el último bloque y no haber más scroll; activa correctamente) |
| 2 | Estado activo sigue al scroll (saltos instantáneos a cada sección) | PASA 7/7 |
| 3 | Entrada por hash `#ramen`, `#bebidas`, `#promos` (menú abierto sin portada, categoría activa) | PASA |
| 4 | Banner manual: sin autoplay en 6.5 s; siguiente/anterior funcionan | PASA |
| 5 | Agregar platillo sin opciones → pasa a `[−] 1 [+]`, mismo tamaño (132×44), foco en «+» | PASA |
| 6 | Platillo con opciones: primera opción seleccionada por defecto, precio de la opción | PASA |
| 7 | Cambiar de variante muestra «+ Agregar» (cantidad 0) y precio de esa variante | PASA |
| 8 | Incrementar una variante no altera la otra (Fritos ×2, Al vapor ×1) | PASA |
| 9–10 | Reducir a 0 → vuelve a «+ Agregar», foco en el botón, línea desaparece del ticket | PASA |
| 11 | Sincronía fila ↔ ticket ↔ contador del encabezado | PASA |
| 12 | Subtotales y total (p. ej. $189 + $129 = $318) | PASA |
| 13 | Estado vacío: texto, botón «Ver la carta», «Continuar» deshabilitado, flotante oculto | PASA |
| 14 | «Ver la carta» → `#menu-title`, h1 visible y con foco | PASA |
| 15 | Elegir sucursal (radios, Bloque B) | PASA |
| 16 | Sin sucursal: mensaje en `role="alert"`, foco al radio, `aria-describedby` | PASA |
| 17 | Persistencia tras recargar (sessionStorage), carta abierta, cantidades por variante | PASA |
| 18 | Vista previa visible solo con pedido; abre/cierra | PASA |
| 19 | Vista previa == mensaje real (322 = 322 caracteres, saltos de línea, `×`, `·`, `&`) con la URL interceptada | PASA (coincidencia exacta) |
| 20 | Teclado: flechas en chips, Tab → «Agregar», Enter agrega y mueve foco a «+», Espacio suma, − hasta 0 devuelve foco | PASA |
| 21 | Táctil (`hasTouch`): chips, agregar, +, −, pestaña; objetivos ≥ 41–52 px (chips 111×52, − / + 41–44) | PASA (ver nota) |
| 22 | `prefers-reduced-motion: reduce`: animaciones `none`, transiciones `0s` | PASA |
| 23 | Fuente 200 % (320 y 390): sin desbordamiento horizontal, controles dentro de la fila | PASA |
| 24 | Último platillo no queda tapado: el botón flotante es `sticky` y ocupa su propio espacio; último platillo operable | PASA (ver nota) |
| 25 | Regresión Bloque A: encabezado 64 px, sin desbordamiento en 13 anchos | PASA |
| 26 | Regresión vaporera: animaciones de portada y apertura presentes, operable a ~480 ms, bandera de escena, recarga directa | PASA |
| 27 | Regresión Bloque B: radios, validación, foco, horas con espacio duro, `color-scheme`, carrusel sin autoplay, home sin objetivos < 44 px | PASA |

Notas:
- Prueba 21: los botones − / + del control miden 41–44 px de ancho (alto 44). El ancho de 41 px queda dentro del control agrupado de 132 px; se deja registrado como mejora posible para un bloque posterior (no se cambió el diseño aprobado).
- Prueba 24: con el botón visible, la geometría de «solapamiento» medida en los extremos del scroll es transitoria (el elemento sticky flota sobre la fila mientras se recorre); al llegar al final de la página el botón se oculta porque el ticket entra en vista y la fila nunca queda inaccesible.
