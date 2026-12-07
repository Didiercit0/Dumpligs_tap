# Bloque A — Comparativa Before / After

Capturas: `screenshots/before/` (estado original) y `screenshots/after/` (tras el Bloque A). Medidas y condiciones en `PRUEBAS_RESPONSIVE.md` y `PRUEBAS_VAPORERA.md`.

## 1. Cabecera del menú
| | Antes | Después |
|---|---|---|
| Ancho de contenido a 320 px | **335 px** (desborda 15 px) | **320 px** (sin desborde) |
| Anchos con desborde (barrido 320–440 px) | 320 y 328 px | **ninguno** (40 anchos probados) |
| "Mi pedido N" | 2 líneas (56 px a 320; 62 px a 390) | **1 línea, 48 px** en todos los anchos |
| "Información" a 320 px | recortado, flecha fuera del viewport (241–335 px) | **icono de menú 44×44** (264–308 px), nombre accesible "Información" |
| "Información" a 390–1920 px | texto + flecha | igual (texto + flecha) |
| Menú desplegable a 320 px | arrastrado fuera por el desborde | dentro del viewport (100–308 px) |
| Altura de cabecera | 64 px | 64 px |
| Rojo y negro, wordmark, contador, foco/hover/active | — | **conservados** |
Capturas: `before/menu-header-320.png` / `after/menu-header-320.png`, `before/menu-320x568-info-open.png` / `after/menu-320-info-open.png`, `after/menu-header-{360,390,430,768,1024,1440,1920}.png`.

Valores CSS: antes `@media (max-width: 24rem)` solo reducía `padding-inline: 4px; font-size: .8rem`; después `nowrap` + `@media (max-width: 26rem)` (gaps 6 px, wordmark `.8rem`, paddings 6 px, fuentes `.86rem`) + `@media (max-width: 23.75rem)` (icono). Puntos de corte medidos (el icono debe llegar hasta ≈ 378 px).

## 2. Vaporera
| | Antes | Después |
|---|---|---|
| Carta operable (externo) | **2 469 / 2 467 / 2 472 ms** | **531 / 535 / 537 ms** (interno 477 ms) |
| Escena completa | ≈ 2 470 ms (temporizador) | 792–825 ms (interno) |
| Scroll bloqueado (`scene-lock`) | hasta 2 380 ms | hasta 450 ms (watchdog a 1 600 ms) |
| Tapa y mano | `lid-off` y `hand-reach` 1,65 s (meseta de 280 ms antes de levantar) | 0,7 s: levanta (0–280 ms `--ease-out`) y se va (280–700 ms `--ease-in-out`) |
| Velo | entra a 1 550 ms, 0,76 s `cubic-bezier(.42,0,.32,1)`; sale 0,85 s | entra a 200 ms, 0,25 s `--ease-out`; sale 0,3 s |
| Ráfaga de vapor | 680 ms | 120 ms |
| Llegada del menú | `menu-in` 0,65 s (+0,12 s) y `head-in` 0,8 s tras revelar | 0,2 s y 0,24 s (una sola entrada breve) |
| Rótulo e indicación | `ease-in` 0,56 s / 0,65 s | `--ease-out` 0,3 s / 0,4 s |
| Omitir | no existía | toque durante la escena **y** botón "Ir directo a la carta" |
| Segunda carga / recarga / regreso | repetía la cubierta (la carta se cerraba aunque el pedido persistía) | carta abierta directa (marca de sesión por pestaña) |
| Hash válido | abría la carta (no se midió en la línea base si reproducía la animación de la tapa) | abre directa, sin escena (verificado) |
| Hash inexistente | abría | se ignora (cubierta) |
| Movimiento reducido | 76 ms | 14 ms (sin animaciones `transform`) |
| Propiedades animadas | `transform`, `opacity` | `transform`, `opacity` (sin nuevas) |
Capturas: `before/menu-390-opening-t{150,450,900,1500,2400}.png` frente a `after/menu-390-opening-t{150,300,450,700,900}.png`; `after/menu-390x844-cover.png` y `after/menu-390-skipped-fold.png`.

## 3. Lo que no cambia (verificado)
Paleta (tinta, crema, rojo), Shojumaru y Chakra Petch, fotografías y recursos de la vaporera (`steamer-basket/lid/hand`), arrastre táctil (mismas funciones y umbrales), totales y mensaje de WhatsApp, `useOrder.ts`, `catalog.json`, `dist/` y `.openai/`.

## 4. Valoración visual
La escena sigue siendo reconocible: a 150 ms se ve la mano, la tapa levantándose, el vapor y los dumplings. El coste visual del recorte es que la salida de la tapa queda parcialmente tapada por el velo (a 300 ms es un fantasma): es la consecuencia de revelar la carta a ≈ 450 ms.
