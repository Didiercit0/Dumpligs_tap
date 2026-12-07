# Bloque A — Pruebas responsive

Servidor propio de Vite (`localhost:5184`; el del usuario en 5173 no se tocó). Chrome (Playwright), contextos aislados, sin límites de red salvo donde se indica. Capturas en `screenshots/before/` y `screenshots/after/`. **Observadas visualmente:** `after/menu-320x568-cover`, `menu-320x568-opened`, `menu-320-info-open`, `menu-390x844-cover`, `menu-768x1024-cover`, `menu-1440x900-cover` y el pase de fotogramas de 390 px; `before/menu-320x568-info-open` y `menu-390-opening-t450`. **Medidas pero no inspeccionadas a ojo:** `cover`/`opened` de 360, 430, 1024 y 1920 px y los recortes de cabecera de las 8 resoluciones (las medidas de geometría sí se registraron).

## Línea base (antes)
| Medida | Resultado |
|---|---|
| `scrollWidth` a 320 / 328 / 336 / 344 / 352 / 360 / 375 / 390 / 414 / 430 | **335** / **335** / 336 / 344 / 352 / 360 / 375 / 390 / 414 / 430 (desborde en 320 y 328) |
| Cabecera 320 | marca 12–160; "Mi pedido 0" 166–237 y **56 px de alto (2 líneas)**; "Información" 241–**335** |
| Cabecera 390 | "Mi pedido 0" 167–269 y **62 px de alto (2 líneas)** |
| Errores de consola | 0 |

## Después
### Barrido de ancho (menú cerrado, 40 anchos: 320–440 cada 4 px + 374 y 376–383)
| Medida | Resultado |
|---|---|
| Anchos con desborde horizontal | **0 de 40** |
| "Mi pedido N" más alto de 50 px | **0** (siempre 48 px, una línea) |
| Icono de menú | hasta 380 px; etiqueta "Información" visible desde 384 px |
| Altura de cabecera | 64 px en todos los anchos |

### 8 resoluciones
| Resolución | Cabecera (marca / pedido / información) | `scrollWidth` cerrado → abierto | Botón "Ir directo" visible | Separación botón–indicación | Carta operable* |
|---|---|---|---|---|---|
| 320×568 | 12–154 / 161–260 / 264–308 (icono 44×44) | 320 → 320 ✓ | Sí | 37 px | 477 ms (índice de categorías; el 1.er "+ Agregar" queda bajo el pliegue) |
| 360×740 | 12–154 / 201–300 / 304–348 (icono) | 360 → 360 ✓ | Sí | 98 px | 477 ms |
| 390×844 | 12–154 / 174–273 / 277–378 (texto + flecha) | 390 → 390 ✓ | Sí | 138 px | 477 ms |
| 430×932 | 13–161 / 196–308 / 312–417 | 430 → 430 ✓ | Sí | 164 px | 492 ms |
| 768×1024 | 23–200 / 521–632 / 640–745 | 768 → 768 ✓ | Sí | 169 px | 478 ms |
| 1024×768 | 31–208 / 766–878 / 888–993 | 1024 → 1024 ✓ | Sí | 58 px | 477 ms |
| 1440×900 | 112–289 / 1099–1211 / 1223–1328 | 1440 → 1440 ✓ | Sí | 110 px | 479 ms |
| 1920×1080 | 352–529 / 1339–1451 / 1463–1568 | 1920 → 1920 ✓ | Sí | 197 px | 491 ms |
\*Tiempo medido dentro de la página desde el evento `click` (resolución de un cuadro, ~16 ms). Sin errores de consola ni solicitudes fallidas en ninguna resolución.

### Menú de información
A 320 px el desplegable queda **dentro** del viewport (izquierda 100, derecha 308 de 320; antes el desborde de la página lo desplazaba); a 390 px izquierda 170, derecha 378. Cuatro enlaces de 44 px de alto cada uno; Escape cierra el menú.

### Vista
- 320×568: una sola fila (logo + wordmark, "Mi pedido 0", icono de menú); cubierta con el botón "Ir directo a la carta" sin tocar la indicación; rojo y negro preservados.
- 390×844: cabecera de una línea con "Información ▾"; botón de omitir bajo la vaporera.
- 768 y 1440: cabecera igual que antes (texto "Información"), botón centrado al pie de la cubierta.
- Apertura a 320×568: banner, índice y primera fila visibles; la carta se ve igual que antes.

## Limitaciones
Solo Chromium; sin dispositivo físico; la cabecera no se probó con el tamaño de fuente del navegador ampliado (corresponde al Bloque B, A11Y-02); regresión visual ≥ 768 px comprobada a ojo solo en 768 y 1440.
