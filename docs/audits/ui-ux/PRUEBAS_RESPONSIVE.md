# Pruebas responsive

Chrome (Playwright, sesión aislada) contra Vite en `localhost:5181`. Para cada resolución: captura del primer pliegue y de página completa (home tras recorrerla con scroll para activar `loading="lazy"`; menú cerrado y abierto), `scrollWidth` frente a `innerWidth`, y recuento de objetivos táctiles < 44 px. Capturas en `screenshots/` (`home-WxH-{fold,full}.png`, `menu-WxH-{fold,full}.png`, `menu-WxH-open-{fold,full}.png`).

**Observadas visualmente con el visor de imágenes:** home 390 (primer pliegue; la completa solo en su versión previa a regenerarla, con fotos en blanco por lazy), 768 y 1440 completas (ya regeneradas); menú cerrado 390, 320 y 1440; menú abierto 390, 320, 768 y 1440 (primer pliegue) y 390 completa. **Solo medidas, sin mirar la imagen:** 360, 430, 1024 y 1920 (todas las resoluciones de la lista tienen captura generada, pero esas cuatro no se inspeccionaron a ojo).

Aviso de método: en las primeras capturas de página completa del home, algunas fotos salían en blanco. Era un artefacto de `loading="lazy"` sin scroll (0 imágenes sin cargar tras recorrer la página, en las 8 resoluciones), **no un fallo del sitio**; esas capturas se regeneraron.

| Resolución | Home: `scrollWidth`/`innerWidth` | Menú: `scrollWidth`/`innerWidth` | Observación |
|---|---|---|---|
| 320×568 | 320/320 | **335/320 ✗** (cerrado y abierto) | Cabecera del menú desborda (UX-01) |
| 360×740 | 360/360 | 360/360 | Sin desborde horizontal |
| 390×844 | 390/390 | 390/390 | "Mi pedido" envuelve en 2 líneas |
| 430×932 | 430/430 | 430/430 | Sin desborde |
| 768×1024 | 768/768 | 768/768 | Tarjeta huérfana en "De la carta" (UX-07) |
| 1024×768 | 1024/1024 | 1024/1024 | Sin desborde |
| 1440×900 | 1440/1440 | 1440/1440 | "+ Agregar" lejos del plato (UX-03) |
| 1920×1080 | 1920/1920 | 1920/1920 | Sin desborde (no inspeccionado visualmente) |

Elementos decorativos (`.st-hand`, `.st-lid`, `.touch-cue`) exceden el ancho del viewport en la escena pero se recortan: no generan scroll horizontal (por eso el detector `buried-raster` se considera falso positivo).

## Objetivos táctiles (< 44 px, interactivos visibles)
- **Home, 320–768:** `Menú` 36×42, `Ubicación` 63×42, `Consultar por WhatsApp` 188×41, `Ver el menú completo` 165×41, `Ver @dumplingstap` 150×41, `Cómo llegar` 92×41 ×2, y enlaces del footer 66–69×**23** (A11Y-01).
- **Home, ≥ 1024:** barra de navegación `La cocina/Menú/Ubicación/Pedidos` a 23 px de alto.
- **Menú cerrado:** solo el logo (148×38). **Menú abierto (390):** solo el logo. Botones de agregar y cantidad: 44 px.

## Comportamiento por ancho (visto)
- **Home 390:** cabecera con solo "Menú" y "Ubicación" (se ocultan "La cocina", "Pedidos" y el botón de la cabecera; el CTA "Armar mi pedido" sigue en el hero). Hero apila texto y foto; tres platos y galería de una columna; mapa bajo demanda; bloque rojo "¿Qué se te antoja?" legible.
- **Home 768:** hero a dos columnas; "De la carta" a dos columnas con tarjeta sola; galería de tres columnas.
- **Home 1440:** composición equilibrada; foto del hero ligeramente girada con sello; bloques claro/oscuro/rojo alternados.
- **Menú cerrado:** escena de vaporera centrada a todos los anchos; a 320 el rótulo "Recién salido del vapor" pasa a dos líneas.
- **Menú abierto:** banner de ~320 px + índice de categorías con scroll horizontal (a 390 se corta "Especialida…", señal de que hay más) y lista de una columna; a 1440, dos columnas de platillos con el botón alejado del nombre; a 768, una columna con el banner arriba.

## Texto ampliado
Con `html{font-size:200%}` a 390 px el home alcanza `scrollWidth` 511 y el título "Dumplings" se recorta (A11Y-02). Es una simulación por tamaño raíz, no el zoom del navegador ni el tamaño de fuente del sistema.

## No probado
Dispositivos físicos, Safari/WebKit y Firefox, orientación horizontal en móvil, zoom del navegador al 400 %, y modos de contraste forzado.
