# Bloque C — Reversión manual

No existen commits ni copias de seguridad (no autorizados). Esta guía describe cómo volver al estado del Bloque B; las líneas «before» capturadas están en `screenshots/before/`.

## Archivos del Bloque C

| Archivo | Cambio | Cómo revertir |
|---|---|---|
| `src/features/menu/DishRow.vue` | Reescrito: chips/select, botón agregar y control `[−] N [+]`, prop `quantities` | Volver a una fila con `<select>` de opciones (si hay más de una), precio y un único botón «+ Agregar» que emite `add` con el nombre `orderItemName(dish, option)`; eliminar la prop `quantities` y el emit `change` |
| `src/features/menu/MenuCatalog.vue` | Props `lines`, emit `change`, `quantities`, scrollspy, `aria-current` en las pestañas | Quitar props/emit, el scrollspy (`update/schedule/pick/release/centerTab/setActive`) y `aria-current`; reemplazar `@change` por `@add` |
| `src/pages/MenuPage.vue` | `<MenuCatalog :lines="lines" @change="change">` | Cambiar a `<MenuCatalog ref="catalog" @add="add" />` (mismo `add` existente de `useOrder`) |
| `src/features/menu/OrderSummary.vue` | `previewText`, `.ticket-browse`, `details.ticket-preview`, nuevo botón flotante (+ `aria-label`) | Eliminar esos elementos; restaurar el enlace flotante original («Ver pedido» con contador) |
| `src/features/menu/MenuBanner.vue` | Contenedor `.menu-banner-live` (`aria-live`) | Quitar el contenedor y dejar `.menu-banner-feature` directamente en `.menu-banner-slide` |
| `src/features/menu/banner.css` | Bloque móvil compacto (`@media (max-width: 47.99rem)`) y `@media (max-width: 24rem)` | Eliminar ambos bloques finales |
| `src/features/menu/menu.css` | Añadidos Bloque C: rejilla de fila, `--dish-control-w`, `.dish-action`, `.dish-qty*`, `.dish-chip*`, pestaña activa, `.ticket-browse`, `.ticket-preview` (y anulación del `summary`), dock `sticky` + `.order-dock-label/meta` | Eliminar esas reglas (están agrupadas hacia el final del archivo) y restaurar `.storefront .order-dock { position: fixed; … }` |

Los cambios de los Bloques A y B (encabezado, validación de sucursal, radios, foco, carrusel manual) deben conservarse.

Verificación tras revertir: `npm run build` sin errores y revisar `/menu.html` a 390 px.
