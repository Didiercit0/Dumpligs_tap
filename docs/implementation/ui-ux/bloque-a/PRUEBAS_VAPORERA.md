# Bloque A — Pruebas de la vaporera (V1 + V3)

Condiciones: Vite de desarrollo propio (puerto 5184), Chrome (Playwright), 390×844, un contexto nuevo por medición (sesión vacía), sin límite de red. El servidor de desarrollo sirve módulos sin empaquetar: **no son métricas de producción ni de usuarios reales**.
**Dos métodos, no mezclar:** *externo* = cronómetro de Playwright iniciado justo antes de `click()` (incluye la latencia del propio clic, ~60–80 ms) — es el mismo método de la línea base; *interno* = dentro de la página desde el evento `click` (`performance.now()`, un cuadro de resolución).
"Operable" = el primer `.add-dish` está en el viewport, `elementFromPoint` en su centro devuelve el botón (nada lo tapa) y no hay `scene-lock`. "Completa" = velo con opacidad < 0,01 y cero animaciones de la escena en ejecución.

## Mediciones comparativas
| Medida | Antes (línea base) | Después |
|---|---|---|
| Carta operable — método externo, 3 corridas | **2 469 / 2 467 / 2 472 ms** | **531 / 535 / 537 ms** |
| Carta operable — método interno, 3 corridas | no medido (el temporizador de la versión anterior es 2 380 ms) | **477 / 478 / 478 ms** |
| Escena completa — método externo | ≈ 2 470 ms (velo terminaba a 2 470 ms) | 867 / 903 / 907 ms |
| Escena completa — método interno | — | 807 / 825 / 792 ms |
| CPU ×4 (interno) | no medido | operable 560 ms · completa 939 ms |
| CPU ×6 (interno) | no medido | operable 715 ms · completa 1 153 ms |
| CPU ×4 (externo, 1 corrida) | no medido | operable 640 ms · completa 1 012 ms |
| Reducción like-for-like (externo) | — | **≈ 1 935 ms menos (−78 %)** |
**Objetivos:** completa ≈ 900 ms → **cumplido** en condiciones normales (792–825 ms interno) y cercano bajo CPU ×4 (939 ms); operable ≈ 450 ms → **477–478 ms** (+27 ms: temporizador de 450 ms + cuadro + `scrollIntoView`), 560 ms con CPU ×4 y 715 ms con CPU ×6. Sin límite de red las imágenes de la cubierta ya estaban en caché del dev server; no se midió la escena con Slow 4G.

## Fotogramas (390×844, `screenshots/after/menu-390-opening-t*.png`)
| t | Observado |
|---|---|
| 150 ms | Mano y tapa ya se levantan; se ven los dumplings; rótulos desvaneciéndose; la identidad de la escena se conserva |
| 300 ms | Velo crema casi opaco; la escena queda como un fantasma |
| 450 ms | Velo opaco: **intercambio** (la carta ya existe debajo, `scene-lock` liberado) |
| 700 ms | Carta visible: banner, índice, primeras filas |
| 900 ms | Estado final |
Antes (`before/menu-390-opening-t450.png`): a 450 ms la mano acababa de llegar y la tapa aún no se había movido.

## Escenarios
| # | Escenario | Evidencia | Resultado |
|---|---|---|---|
| 1 | Primera entrada, sesión nueva | `open:false`, cubierta visible, botón "Ir directo a la carta" visible, marca `null` | **PASS** |
| 2 | Apertura normal | `open:true`, marca `"1"`, sin `scene-lock`, velo 0 | **PASS** |
| 3a | Omitir tocando durante la escena (2.º toque a 220 ms) | Estado final `instant` en 142 ms, sin `scene-lock`, marca `"1"` | **PASS** |
| 3b | Omitir con el botón visible | Carta abierta, cubierta oculta, foco en `menu-title`, "+ Agregar" visible a los 150 ms | **PASS** |
| 4 | Recarga tras abrir | Abre directa (`instant`), pedido y sucursal idénticos, marca `"1"` | **PASS** |
| 4b | Recarga forzada | Igual | **PASS** |
| 5 | Recarga tras omitir (con 1 producto) | Abre directa, contador 1 | **PASS** |
| 6 | Regreso al menú (home → "Armar mi pedido") | Abre directa | **PASS** |
| 7 | Nueva sesión aislada / pestaña nueva | Cubierta y marca `null` (la sesión es por pestaña) | **PASS** |
| 8 | Teclado | Orden de tabulación correcto; la cubierta muestra su anillo punteado; Enter abre y el foco llega a `menu-title`; Enter sobre "Ir directo" abre sin escena | **PASS** |
| 9 | `prefers-reduced-motion: reduce` | Operable a **14 ms**; 0 animaciones `transform` en ejecución; 0 animaciones de la tapa | **PASS** |
| 10 | `sessionStorage` bloqueado (lanza `SecurityError`) | Cubierta al cargar; abre; pedido en memoria ("Mi pedido 1"); recarga abre directa (`navigation.type`); **0 errores de consola** | **PASS** |
| 11 | 8 pulsaciones en 25 ms | Estado final consistente (abierta, `instant`, sin `scene-lock`, velo 0, 0 velos activos), 0 errores | **PASS** |
| — | Arrastre táctil 110 px (CDP) | `--p` = 1 durante el gesto; abre; sin `scene-lock` | **PASS** (táctil sintetizado) |
| — | Arrastre táctil 40 px (CDP) | `--p` = 0,36; no abre; `--p` vuelve a 0 | **PASS** (táctil sintetizado) |
| — | Toque táctil (`touchscreen.tap`) | Abre | **PASS** |
| — | Hash `#ramen` / `#bebidas` | Abre directa; el título de la sección queda a 65 px, visible | **PASS** |
| — | Hash `#pedido` | Abre directa; el ticket queda visible | **PASS** |
| — | Hash inexistente `#nope` | Se ve la cubierta (se ignora) | **PASS** |

## No probado
Dispositivo físico, Safari/iOS y Firefox; perfil de GPU/fotogramas en un teléfono de gama baja; escena con red lenta simulada; bfcache al volver desde WhatsApp; restauración de scroll tras recargar en modo directo; `#pedido` con escena en curso.
