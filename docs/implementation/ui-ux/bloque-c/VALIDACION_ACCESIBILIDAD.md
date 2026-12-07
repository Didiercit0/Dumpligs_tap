# Bloque C — Validación de accesibilidad

Referencia WCAG 2.2 AA, sin afirmar conformidad total. Verificado con Playwright (propiedades computadas y navegación por teclado).

| Control | Verificación | Estado |
|---|---|---|
| Navegación de categorías | `<nav aria-label="Categorías de la carta">`, `aria-current="true"` en la activa, foco visible 3 px, 7 pestañas alcanzables en tira desplazable | OK |
| Chips de opciones | Radios nativos (`role=radiogroup` en el contenedor); flechas cambian de opción; anillo de foco 3 px sólido en la etiqueta; estado seleccionado por color + relleno | OK |
| Selector de más de 4 opciones | `<select>` nativo con etiqueta | OK |
| Cantidad | `role="group"`, botones con `aria-label` «Agregar uno de …» / «Quitar uno de …», valor visible; foco gestionado al agregar/quitar | OK |
| Banner | Sin autoplay (WCAG 2.2.2), región `aria-live="polite"`, controles `role="group"` | OK |
| Botón flotante | `aria-label` «Revisar mi pedido: N productos, $T MXN», oculto cuando el ticket está visible (`hidden`) | OK |
| Validación de sucursal | `role="alert"`, `aria-describedby`, foco al primer radio, icono + texto (no solo color) | OK |
| Vista previa | `<details>/<summary>` nativo, `summary` de 44 px con foco visible 3 px; `<pre>` legible; contenido idéntico al mensaje | OK |
| Estado vacío | Texto + enlace «Ver la carta» de 122×44 px que mueve el foco al título | OK |
| Movimiento | Reduced-motion: sin animación ni transición en los controles nuevos | OK |
| Zoom/fuente 200 % | Sin desbordamiento horizontal a 320 y 390 px | OK |
| Objetivos táctiles | Chips 52 px de alto, agregar 44 px, +/− 44 px de alto (ancho 41–44) | Con observación |
| Contraste | Colores de marca existentes (`--deep #a52e25` sobre crema, blanco sobre `--deep`); no se introdujeron colores nuevos | No medido con herramienta dedicada |

Limitaciones: no se probó con lector de pantalla real (NVDA/VoiceOver/TalkBack); la lectura de la región en vivo del banner y del foco tras agregar/quitar queda por validar con tecnología asistiva.
