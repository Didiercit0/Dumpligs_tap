# Propuesta final — Menú digital (Alternativa B: evolución visual)

Modo (Impeccable): **Operate**. Prioridad: cliente **en el local con QR** (móvil, una mano, prisa) y cliente a distancia que compara precios. La carta es atractiva pero **nunca retrasa la consulta**. Colores: negro/rojo de marca en cabecera, cubierta, banner y acentos; **crema** en la carta y el ticket (como hoy). Evidencia: `../../audits/ui-ux/screenshots/menu-*`, `flow-390-*`, `kbd-390-*`, `etapa3/*`. Sistema: `PROPUESTA_SISTEMA_VISUAL.md`. Vaporera: `PROPUESTA_VAPORERA_COMBINED.md`. **Todo es propuesta; no se tocó `useOrder.ts` ni la lógica del pedido.**

## Datos reales del catálogo que condicionan el diseño (medidos en `catalog.json`)
- **39 platillos** en 7 categorías: dumplings 5 · ramen 10 · paquetes 5 · especialidades 4 · complementos 9 · bebidas 4 · promos 2.
- **17 con foto, 22 sin foto.** Opciones por platillo: **30 sin opciones**, 6 con 3 y 3 con 4. Etiqueta de opción más larga: 12 caracteres ("10 dumplings").
- Platillos con 4 opciones: Fideos con dumplings, Fideos Buldak y Promo de dumplings mixtos.

## 6.1 Cabecera
| | |
|---|---|
| **Problema** | Desborda a 320 px (335 px de ancho, "Información" recortado), "Mi pedido N" parte en dos líneas, no es fija: el pedido no está a la vista al recorrer la carta (UX-01). |
| **Diseño recomendado** | Una fila: logo (wordmark oculto < 340 px) · **píldora "Mi pedido · N"** (nowrap, N dentro de una burbuja roja) · botón **"Información"** de 44×44 con icono y texto accesible; el menú desplegable alinea su borde al viewport. **Cabecera fija** (`--ink` 92 %). Zona de pulgar: el pedido queda arriba (alcanzable con "Mi pedido" y con el botón flotante inferior). |
| **Experiencia esperada** | Sin desplazamiento horizontal; el cliente ve su cuenta en todo momento. |
| **Componentes afectados** | `MenuPage.vue` (cabecera), `menu.css`, `site.css` (`.nav`, `.brand`). |
| **Cambios funcionales** | Ninguno (misma navegación y `<details>`). |
| **Responsive** | 320: logo + píldora + info; ≥ 390: wordmark visible; ≥ 768: igual con más aire. |
| **Riesgos** | Altura de cabecera fija reduce el área útil (≈ 56 px); cuidar `scroll-margin-top`. |
| **Aceptación** | `scrollWidth === innerWidth` a 320/360/390; "Mi pedido N" en una línea; todos los controles ≥ 44 px; foco visible; sin salto de layout al cargar fuentes. |

## 6.2 Navegación por categorías
| | |
|---|---|
| **Problema** | Índice sticky de 7 enlaces **sin categoría activa** (no hay `aria-current`); el salto instantáneo deja el título a ~113 px; en móvil la tira corta "Especialida…". |
| **Diseño recomendado** | Mantener el índice fijo bajo la cabecera; **categoría activa** por `IntersectionObserver` con indicador rojo que se desplaza (`transform`); la tira horizontal **centra** la categoría activa (`scrollIntoView({inline:'center'})`); enlaces con `aria-current="true"`; borde inferior `--line`; `scroll-margin-top` igual a cabecera + índice. |
| **Experiencia esperada** | El cliente sabe en qué categoría está y llega a "Bebidas" con un toque, sin perderse. |
| **Componentes afectados** | `MenuCatalog.vue`, `menu.css`. |
| **Cambios funcionales** | Solo observación de scroll de presentación. |
| **Responsive** | Móvil: tira con scroll horizontal y sombras de borde; ≥ 1024: centrado como hoy. |
| **Riesgos** | Parpadeo del indicador al hacer scroll rápido; falsos activos con secciones cortas (promos tiene 2 platillos). |
| **Aceptación** | `aria-current` sigue la sección visible; `#bebidas` deja el h2 pegado bajo el índice; sin jank medible. |

**Enlaces directos desde la home** (decisión D6):
| Entrada | Comportamiento |
|---|---|
| Tarjeta "Dumplings" → `menu.html#dumplings` | Abre la carta **sin escena** (cae en el caso V3 "entrada posterior/con hash"), hace scroll a la categoría con el offset correcto, mueve el foco al h2 (`tabindex="-1"`) y marca la categoría activa. |
| Tarjeta "Ramen" → `#ramen`; "Fideos" → `#paquetes` | Igual. |
| QR a `menu.html` sin hash | Primera entrada de la sesión: escena V1; luego carta en el primer pliegue. |
| Hash inexistente | Se ignora: abre la carta en la primera categoría. |
Hoy `MenuPage.vue` ya abre al detectar un hash, pero **no se probó** si reproduce la animación con `[open]`; se verificará en el Bloque E antes de afirmar el comportamiento final.

## 6.3 Banner y destacados
| | |
|---|---|
| **Problema** | Ocupa ~320 px en móvil; avanza solo cada 5 s, no se pausa con el puntero ni tiene botón de pausa, y rota incluso con reduced-motion (UX-04, UX-05); la nota "Válidas de martes a viernes" queda justo bajo 4,5:1 en píxeles claros (CONTR-01). |
| **Diseño recomendado** | Móvil: **160–200 px** de alto (imagen + título + CTA en una línea); ≥ 768: 320–360 px. **Control manual** (anterior/siguiente, ya existen) + **botón de pausa/reanudar** visible; **sin avance automático** por defecto (o autoplay solo si el usuario lo activa); con `prefers-reduced-motion` nunca rota. Scrim negro más denso detrás de la nota (mantiene la foto real). Conserva las 3 diapositivas y los CTA ("Ver promociones", "Ver paquetes"). |
| **Experiencia esperada** | Se ven categorías y 2+ platillos en el primer pliegue; los destacados no se mueven mientras el cliente lee. |
| **Componentes afectados** | `MenuBanner.vue` (lógica de `rotating`), `banner.css`. |
| **Cambios funcionales** | Quitar o condicionar el `setInterval`; estado de pausa (presentación). |
| **Responsive** | 320: título 1–2 líneas, CTA a ancho completo; ≥ 1024: composición actual. |
| **Riesgos** | Pérdida de visibilidad de promociones (mitigado con el CTA y la diapositiva 1 fija). |
| **Aceptación** | ≥ 2 filas de platillo en 390×844; pausa operable por teclado; sin rotación bajo reduce; nota ≥ 4,5:1 en el 95 % de píxeles. |

## 6.4 Presentación de platillos
| | |
|---|---|
| **Problema** | 17 de 39 platillos tienen miniatura; las filas sin foto cambian de alineación; en filas con foto el precio queda arriba y el nombre centrado; en 1440 el botón queda a ~300 px del nombre (TASTE-01). |
| **Diseño recomendado** | **Anatomía única de fila** (todas las anchuras): `[foto 72 px o sello 餃] · nombre / descripción · precio` en la primera línea; debajo, opciones y acción. **Sin foto → sello 餃** (círculo rojo `--deep` con trazo crema, 72 px, mismo radio que las fotos): coherente con la marca y sin representar un producto inexistente. Nombre en peso 700, descripción 0,875–0,9375 rem en crema atenuado, precio en `--deep-text` con `tabular-nums`. Filas separadas por línea fina, sin tarjetas anidadas. **Acción y precio agrupados** en la misma zona (derecha). Nada de generar ni inventar fotos. |
| **Experiencia esperada** | Escaneo rápido de nombre y precio; ritmo constante a lo largo de 39 filas. |
| **Componentes afectados** | `DishRow.vue`, `menu.css`. |
| **Cambios funcionales** | Ninguno (usa `dish.image` existente y un elemento decorativo). |
| **Responsive** | 320–430: una columna, acción a ancho completo si hay opciones; 768+: dos columnas de filas; 1920: contenedor 1216 px. |
| **Riesgos** | El sello puede leerse como "falta imagen"; se mitiga con un estilo deliberado de marca (y se sustituye por foto real cuando el dueño la aporte). |
| **Aceptación** | Mismo alto mínimo y alineación en filas con/sin foto; precio alineado con el nombre; contraste de precio ≥ 4,5:1 sobre crema. |

Wireframe (móvil):
```
┌───────────────────────────────────────┐
│ [foto]  Dumplings de puerco      $129 │
│         12 piezas por orden…          │
│  ( Al vapor $129 )( Fritos $148 )…    │
│  [          Agregar          ]        │
├───────────────────────────────────────┤
│ [ 餃 ]  Shiori Bao con queso      $139│
│         6 piezas                      │
│  [          Agregar          ]        │
└───────────────────────────────────────┘
```

## 6.5 Botón "Agregar" y control de cantidad
| | |
|---|---|
| **Problema** | "+ Agregar" es texto de 13,3 px sin contenedor; no hay `:active`; para cambiar la cantidad hay que ir al ticket (UX-03, MOT-03). |
| **Diseño recomendado** | **Agregar** = botón relleno `--red` con texto tinta (o contorno `--deep` sobre crema), 44 px, `--ease-out` 140 ms, `:active scale(.97)`. Tras agregar, **se transforma en `[ − ] N [ + ]`** en la misma posición: botones 44×44, N en Chakra Petch centrado, `tabular-nums`; con N=1, "−" elimina y devuelve el botón "Agregar". Confirmación: el sello rojo 12 px se "estampa" 160 ms junto al número. Foco: tras agregar, el foco pasa al `+` (para seguir agregando por teclado). `aria-live="polite"` anuncia "Dumplings de puerco × 2". |
| **Experiencia esperada** | Pedir 3 dumplings = 1 toque + 2 toques en `+`, sin salir de la fila. |
| **Componentes afectados** | `DishRow.vue`, `MenuCatalog.vue`, `MenuPage.vue` (props/eventos), `menu.css`. |
| **Cambios funcionales** | **Sin tocar `useOrder.ts`:** ya expone `lines` (nombre y cantidad) y `change(name, ±1)`; la fila calcula su nombre con `orderItemName(dish, option)` y lee su cantidad de `lines`; se añade un evento `change` además de `add`. **Caso con opciones:** la cantidad es **por variante** (cada combinación plato+opción es una línea distinta del carrito, como hoy): el stepper debe mostrar la cantidad de la **opción seleccionada**; cambiar de chip muestra la cantidad de esa variante (y el total de todas aparece en el dock). |
| **Responsive** | Móvil: stepper ocupa el ancho de la acción; ≥ 768: ancho fijo 132 px. |
| **Riesgos** | Confusión cuando el plato tiene variantes con cantidades distintas (mitigar con un contador total de la fila: "3 en tu pedido"); regresiones de totales. |
| **Aceptación** | Totales, líneas y mensaje de WhatsApp **idénticos** a la línea base en una matriz de pedidos (todas las categorías y opciones); `−/+` ≥ 44 px; sin pérdida de foco. |

Estados:
```
[   Agregar   ]  →  [ − ]  2  [ + ]  →  (al llegar a 0)  [   Agregar   ]
 reposo/hover/active     añadido (sello 160 ms)          reposo
```

## 6.6 Opciones de productos: chips frente a selector
| Criterio | `select` actual | **Chips segmentados (≤ 4 opciones)** |
|---|---|---|
| Toques | 2 (abrir + elegir) | **1** |
| Precios visibles | Solo el elegido (los demás al abrir) | **Todos a la vez** |
| Accesibilidad | Nativo, robusto | `radiogroup` (flechas, `aria-checked`), foco gestionado por nosotros |
| Táctil | Selector del sistema (grande) | 44 px, riesgo de pulsar el vecino |
| Responsive | Siempre cabe | 3 chips caben en 320 px; **4 chips → rejilla 2×2 a < 360 px** (etiqueta de 12 caracteres + precio) |
| Consistencia | Nativo del OS | Un único lenguaje con el control de cantidad |
| Riesgo | — | Más CSS/ARIA; falta soporte de `radiogroup` si se implementa mal |
**Aplicabilidad real:** solo **9 platillos** (6 con 3 y 3 con 4 opciones) usan chips; los otros 30 no tienen opciones. Ningún platillo supera 4, así que **no hay caso para `select`** hoy (se conservaría como respaldo si el catálogo creciera).
**Recomendación:** chips con relleno `--deep` y texto crema al seleccionar, borde `--paper-line` al reposo, etiqueta + precio en dos líneas.
**Aceptación:** una pulsación cambia la variante y el precio mostrado; navegación por flechas; contraste del chip seleccionado ≥ 4,5:1; sin desborde a 320.

## 6.7 Ticket de pedido
Se conserva el concepto: **papel claro `--ticket #fff8ed`** con texto `#302019` (contraste 14,78:1), título en Shojumaru, líneas con subtotal, total grande y botón verde.

| Parte | Problema actual | Diseño recomendado | Aceptación |
|---|---|---|---|
| **Resumen y subtotales** | Líneas largas con nombre de variante ("· 12 piezas · Fritos") que parten a 2 líneas | Nombre en 700 con la variante en segunda línea atenuada; subtotal a la derecha en `tabular-nums`; borde dentado superior e inferior (SVG propio) | Sin desbordes a 320; subtotales alineados |
| **Cantidades / eliminar** | Botones de 44 px sin `:active` | `[ − ] N [ + ]` igual que en la carta; al llegar a 0 la línea sale al instante (las demás suben sin hueco); opcional **"Deshacer"** 5 s (re-agrega con `change(name, +1)`; el orden de la línea puede cambiar) | Foco correcto (ya existe `emptyFocus`); totales correctos |
| **Selección de sucursal** | Radios que muestran el estado sin marcar como disco relleno (UX-02) | Tarjetas `.pickup-option` con anillo vacío / anillo+punto con tokens y `color-scheme: light`; seleccionada: borde `--deep` y fondo `--paper`; resumen "Recoges en: …" | Estados inequívocos; contraste del indicador ≥ 3:1 |
| **Validaciones** | Burbuja nativa "Selecciona una de estas opciones." | Mensaje **en línea** bajo el grupo ("Elige la sucursal donde vas a recoger."), borde `--deep`, `role="alert"`, foco al primer radio; el botón sigue activo | Mensaje persistente y anunciado |
| **Estado vacío** | Texto + botón deshabilitado | Mantener "Tu vaporera está vacía. Abre la carta y elige tus platos." + botón **"Ver la carta"** (lleva al índice); sin total ni sucursal | Foco devuelto a la cubierta al vaciar (existente) |
| **CTA a WhatsApp** | "Continuar en WhatsApp" + "Tu mensaje estará listo…" | Mismo botón verde (`#365749`, 7,31:1) con la nota "Se abrirá WhatsApp con tu pedido listo" | Enlace generado **idéntico** al actual |
| **Vista previa del mensaje** | No existe | Acordeón **"Ver el mensaje que se enviará"**: muestra el texto exacto (saludo, líneas `1 × … · $148`, total, sucursal, indicaciones, "¿Me confirman la disponibilidad?") en una tipografía de ancho fijo legible | El texto es idéntico al de la URL decodificada |

**¿Se puede hacer la vista previa sin modificar la lógica?** Sí: `checkoutUrl` ya es un `computed` público; el mensaje es `new URL(checkoutUrl).searchParams.get('text')` (el navegador lo decodifica). No requiere editar `useOrder.ts`; solo leerlo. Limitación: la vista previa desaparece cuando `checkoutUrl` es `undefined` (sin productos o sin sucursal), lo que es coherente: el mensaje aún no existe. Riesgo: si algún día se cambia el formato de la URL, la vista previa debe seguirla. (Alternativa más limpia, que sí tocaría la lógica, queda descartada hasta tu autorización.)
**Componentes afectados:** `OrderSummary.vue`, `menu.css`.
**Riesgos del ticket:** la vista previa puede asustar si es muy larga (limitar a 8 líneas con "ver más"); revisar el foco en la validación.

## 6.8 Resumen de cambios funcionales (para la decisión sobre `useOrder.ts`)
| Propuesta | ¿Toca `useOrder.ts`? | Cómo se evita |
|---|---|---|
| Stepper en fila | **No** | Lee `lines` y llama `change(name, ±1)`, ya exportados |
| Chips de opciones | No | Solo presentación; selecciona el `selected` local de la fila |
| Dock con total | No | `total` ya está expuesto |
| Vista previa del mensaje | **No** | Lee `checkoutUrl` |
| Error en línea | No | Presentación del `required` existente |
| Deshacer (opcional) | No | Re-agrega con `change(name, +1)` |
**Conclusión:** toda la evolución B del menú es posible **sin modificar `useOrder.ts` ni la lógica del pedido**. Si más adelante quisieras un `computed` `message` explícito, requeriría tu autorización.

## 6.9 Responsive del menú
| Ancho | Cabecera | Banner | Filas | Opciones | Ticket |
|---|---|---|---|---|---|
| 320 | logo + píldora + info | 160 px | 1 col., acción ancha | chips 2×2 si hay 4 | 1 col. |
| 390–430 | + wordmark | 180–200 px | 1 col. | 3–4 chips en fila | 1 col. |
| 768 | igual | 320 px | 2 col. de filas | chips en fila | tarjeta centrada |
| 1024–1920 | igual | 320–360 px | 2 col., contenedor 1216 px | chips en fila | tarjeta 52 rem |
