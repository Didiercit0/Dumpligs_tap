# Bloque B — Pruebas responsive

Vite propio (`localhost:5185`), Chrome (Playwright), contexto nuevo por resolución. Cada resolución: cubierta, carta abierta, filas de platillos con el botón "Agregar", ticket con un producto, intento de envío sin sucursal (validación) y selección de sucursal. Capturas en `screenshots/before/` y `screenshots/after/`.
**Observadas visualmente (con el visor de imágenes):** después: `ticket-validation-320x568`, `menu-390x844-dishes`, `menu-1440x900-dishes`, `ticket-selected-390x844`, `banner-390`, `home-390-footer`, `fontsize200_390-home`, `fontsize200_320-menu-cover`, `fontsize200_390-menu-dishes`, `fontsize200_320-ticket`; antes: `ticket-radios-unselected`, `fontsize200_390-home`, `fontsize200_390-menu-dishes`, `fontsize200_390-ticket`. **Solo medidas, sin inspección a ojo:** las capturas de 360, 430, 768, 1024 y 1920 px (`menu-*-dishes`, `menu-*-opened`, `ticket-validation-*`, `ticket-selected-*`).

## 1. Resultados por resolución (después)
| Resolución | `scrollWidth` cubierta / carta / ticket | "Agregar" (tamaño; dentro de la fila; dentro del viewport; solapa el selector) | Feedback | Validación (mensaje; visible sin scroll; foco al 1.er radio) | Mensaje desaparece | Errores consola / solicitudes fallidas |
|---|---|---|---|---|---|---|
| 320×568 | 320 / 320 / 320 | 116×44; sí; sí; no | "✓ Agregado" | sí; **sí**; sí | sí | 0 / 0 |
| 360×740 | 360 / 360 / 360 | 116×44; sí; sí; no | ✓ | sí; sí; sí | sí | 0 / 0 |
| 390×844 | 390 / 390 / 390 | 116×44; sí; sí; no | ✓ | sí; sí; sí | sí | 0 / 0 |
| 430×932 | 430 / 430 / 430 | 116×44; sí; sí; no | ✓ | sí; sí; sí | sí | 0 / 0 |
| 768×1024 | 768 / 768 / 768 | 116×44; sí; sí; no | ✓ | sí; sí; sí | sí | 0 / 0 |
| 1024×768 | 1024 / 1024 / 1024 | 116×44; sí; sí; no | ✓ | sí; sí; sí | sí | 0 / 0 |
| 1440×900 | 1440 / 1440 / 1440 | 116×44; sí; sí; no | ✓ | sí; sí; sí | sí | 0 / 0 |
| 1920×1080 | 1920 / 1920 / 1920 | 116×44; sí; sí; no | ✓ | sí; sí; sí | sí | 0 / 0 |
**Corrección durante la prueba:** la primera versión colocaba el mensaje de error *debajo* de las tarjetas de sucursal; a 320×568 quedaba bajo el pliegue (`inView: false`). Se movió justo bajo el título del grupo y se repitió la prueba en las 8 resoluciones (resultado anterior).

## 2. Texto ampliado y zoom (antes → después)
| Modo | 390 px | 320 px |
|---|---|---|
| Fuente predeterminada al 200 % — home | 511 → **390** (sin desborde) | 511 → **320** |
| …cubierta del menú | 486 → **390** | 486 → **320** |
| …carta abierta / filas / ticket | 486 → **390** | 486 → **320** |
| Zoom del navegador 200 % (ventana 640 px CSS) | sin desborde → sin desborde (home, cubierta, carta, filas, ticket) | — |
| Zoom del navegador 400 % (ventana 320 px CSS) | sin desborde → sin desborde | — |
Detalle y procedimiento en `VALIDACION_ACCESIBILIDAD.md` §4. Observado: a 200 % la cabecera del menú pasa a dos filas (por diseño, `flex-wrap`), la cubierta crece (ya no recorta) y el botón "Ir directo a la carta" queda debajo de la indicación sin solaparla; en el ticket el control de cantidad baja bajo el nombre.

## 3. Cabecera y vaporera (regresión del Bloque A, 16 anchos)
Barrido 320, 328, 336, 344, 352, 360, 376, 380, 384, 390, 414, 430, 768, 1024, 1440 y 1920 px: **0 desbordes**, "Mi pedido N" de 48 px de alto en todos, cabecera de 64 px en todos. Ver `VALIDACION_FUNCIONAL.md` §5.

## 4. Home (A11Y-01, A11Y-02, UX-08)
Controles < 44 px: 390 → 0 (antes 11), 768 → 0, 1440 → 0. Horarios con espacio de no separación ("p.&nbsp;m.") en las dos sucursales en los tres anchos. Con fuente al 200 % el hero deja de desbordar (el título cabe en una línea) y la navegación pasa a varias filas.

## 5. Observaciones de diseño en las capturas revisadas
- **390×844:** "+ Agregar" claramente identificable como botón (contorno rojo profundo, 116×44), precio y botón alineados; selector y botón comparten fila.
- **1440×900:** el botón queda al extremo derecho de cada columna de platillos; el contenedor visible mejora su hallazgo (lejos del nombre: el reordenamiento por fila es del Bloque C).
- **Ticket:** sucursal sin marcar = anillo vacío; marcada = anillo + punto y tarjeta con borde rojo profundo; a 320 px la validación aparece arriba, con icono y texto, y el dock flotante tapa parcialmente la segunda tarjeta (preexistente).

## 6. Limitaciones
Solo Chromium; capturas de 360, 430, 768, 1024 y 1920 px medidas pero no vistas; zoom emulado con métricas de dispositivo (no el zoom real del navegador); sin dispositivo físico.
