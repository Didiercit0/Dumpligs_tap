# Bloque C — Informe de implementación (menú digital, alternativa B)

Fecha: 2026-12-04. Alcance: solo Bloque C. No se tocaron `useOrder.ts`, `catalog.json`, `catalog.ts`, precios, productos, reglas, `SteamerBook.vue`, `steamer.css`, `sceneState.ts`, `steam.ts`, `dist/`, `.openai/`. Sin dependencias nuevas, sin Git, sin copias de seguridad.

## Qué se hizo

| Requisito | Implementación | Archivo |
|---|---|---|
| Navegación por categorías con estado activo | `aria-current="true"` sincronizado con el scroll (rAF + bloqueo al pulsar una pestaña, liberado con `scrollend`/1.6 s); compatible con hash; solo la tira se desplaza para centrar la pestaña activa | `MenuCatalog.vue`, `menu.css` |
| Banner compacto, sin autoplay | Móvil: título + precio + enlace + controles en dos filas (205 px a 320, 211 px a 390; antes 516/494 px de primer platillo → 401/384). Carrusel manual intacto; región `aria-live="polite"` | `banner.css`, `MenuBanner.vue` |
| Filas refinadas | Rejilla título/precio, sin espacio reservado para foto ausente, sin sellos ni imágenes generadas | `DishRow.vue`, `menu.css` |
| Chips de opciones (9 platillos con opciones) | Radios nativos ocultos + etiqueta estilizada; 2–4 opciones como chips (2×2 con cuatro en móvil); más de 4 conserva `<select>`. Opciones y precios salen del catálogo real | `DishRow.vue`, `menu.css` |
| Control de cantidad por variante | `[−] N [+]` por línea de pedido (`producto · opción`), usando solo `lines` y `change` de `useOrder`. El foco pasa a «+» al agregar y a «+ Agregar» al llegar a 0 | `DishRow.vue` |
| Ticket | Jerarquía, subtotales, total, estado vacío con botón «Ver la carta» (`#menu-title`), validación de sucursal del Bloque B conservada | `OrderSummary.vue`, `menu.css` |
| Botón flotante | Etiqueta + «N productos · $total MXN», `position: sticky` (ocupa su propio espacio al final: ya no tapa contenido); `aria-label` completo; oculto cuando el ticket está visible | `OrderSummary.vue`, `menu.css` |
| Vista previa del mensaje | `<details class="ticket-preview">`; el texto se lee de `new URL(checkoutUrl).searchParams.get('text')`: una sola implementación del mensaje | `OrderSummary.vue` |
| Microinteracciones (Emil) | 140 ms `cubic-bezier(.23,1,.32,1)`, `:active scale`, solo `transform`/`opacity`, solo en controles modificados; sin animación en navegación/lista | `menu.css` |

## Ajustes surgidos durante la verificación

1. Botón flotante a 200 % de fuente medía 173 px de alto → `font-size: min(1rem, 4.4vw)` y `min(.875rem, 3.9vw)`: 55–61 px.
2. Chips estirados en pantallas anchas → `flex: 0 1 9rem` desde 40 rem.
3. Enlace del banner a 320 px partía «Ver promociones» en dos líneas → reducción de relleno/tamaño y `nowrap` bajo 24 rem.
4. El `<summary>` de la vista previa heredaba los estilos de portada de la vaporera (`.menu-book summary`: escenario oscuro, altura completa) → se anulan en `.storefront .menu-book .ticket-preview > summary` (sin tocar `steamer.css`).
5. `aria-label` del botón flotante con cantidad y total.

## Compromisos aceptados

- A 390 px caben 2 platillos en el primer pliegue (antes 3): las filas con opciones son más altas (chips + control). El banner compacto compensa ganando ~110 px de acceso a la carta.
- La fila muestra la cantidad de la variante seleccionada; las demás variantes se ven en el ticket.

## Validación técnica

`vue-tsc --noEmit` exit 0; `vite build` a carpeta temporal OK (carpeta eliminada); `dist/` sin cambios (2026-12-03 18:19:03). Pendiente conocido del detector: 3 `bounce-easing` preexistentes en `steamer.css` (fuera de alcance).
