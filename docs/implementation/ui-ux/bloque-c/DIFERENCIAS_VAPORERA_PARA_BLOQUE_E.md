# Vaporera y animación de dumplings — estado tras el Bloque C

Archivos NO modificados: `SteamerBook.vue`, `steamer.css`, `sceneState.ts`, `steam.ts` (comprobado: ninguno más reciente que el cierre del Bloque B).

Comprobado con Playwright: la portada anima (`steamer-drop`, `shadow-drop`, `lid-rattle`, `stage-light`, `wordmark-settle`), los tres recursos (`st-basket`, `st-lid-photo`, `st-hand`) cargan, aparece «Saltar a la carta», el gesto de apertura funciona (apertura con `lid-off`, `hand-reach`), la carta es operable a ~480 ms, la bandera `dumplings-tap-scene-v1` se guarda y la recarga abre directo la carta.

## Diferencias a considerar en el Bloque E (no se corrigieron)

1. `steamer.css` aplica estilos a todo `<summary>` dentro de `.menu-book` (escenario oscuro, altura completa, animación). La vista previa del ticket (`<details>` dentro del mismo contenedor) los heredaba. Se resolvió con una anulación local en `menu.css` (`.storefront .menu-book .ticket-preview > summary`). Recomendación futura: acotar el selector de `steamer.css` a `.menu-book > summary`.
2. El detector de diseño reporta 3 `bounce-easing` preexistentes en `steamer.css`.
3. El banner compacto cambia la posición de la carta tras abrir la vaporera (la carta empieza ~110 px más arriba en móvil); la transición de apertura no se modificó.
