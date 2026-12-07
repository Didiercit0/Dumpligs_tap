# Bloque C — Pruebas responsive (8 resoluciones)

Capturas en `screenshots/after/` (`s-<WxH>-menu|controls|paquetes|ramen|dock.png`, `e-<WxH>-empty|ticket-top|validation|preview.png`, `font200-*`, `qty-*`, `ticket-*`, `nav-*`).

| Resolución | Scroll horizontal | Altura banner | 1.er platillo (px) | Platillos en pliegue | Controles/chips dentro de fila | Botón flotante | Estado vacío | Consola/red |
|---|---|---|---|---|---|---|---|---|
| 320×568 | No | 205 | 401 | 1 | Sí | 188×55, visible | Sí + botón | 0 / 0 |
| 360×740 | No | 194 | 368 | 2 | Sí | 206×59 | Sí | 0 / 0 |
| 390×844 | No | 211 | 384 | 2 | Sí | 206×60 | Sí | 0 / 0 |
| 430×932 | No | 224 | 398 | 3 | Sí | 206×60 | Sí | 0 / 0 |
| 768×1024 | No | 320 | 528 | 3 | Sí | 206×60 | Sí | 0 / 0 |
| 1024×768 | No | 348 | 586 | 2 | Sí | 206×60 | Sí | 0 / 0 |
| 1440×900 | No | 464 | 707 | 2 | Sí | 206×60 | Sí | 0 / 0 |
| 1920×1080 | No | 464 | 707 | 4 | Sí | 206×60 | Sí | 0 / 0 |

Línea base (Bloque B) a 320 y 390 px: primer platillo en 516 y 494 px; 0 y 3 platillos en pliegue.

Fuente 200 %: 320 y 390 px sin desbordamiento; botón flotante 55 y 61 px de alto (antes del ajuste, 173 y 97 px).

Observaciones visuales: chips en 3 columnas (2×2 con cuatro) a 320–430; en ≥ 640 px los chips se limitan a 9 rem y se alinean a la izquierda; la carta a ≥ 1024 px usa dos columnas con control a la derecha de cada fila.
