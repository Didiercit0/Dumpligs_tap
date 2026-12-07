# Propuesta — Menú digital (`menu.html`)

Prioridad: **cliente en el local con QR, en móvil, con prisa**, y cliente a distancia que compara precios. Modo de superficie (Impeccable): **Operate**: escaneabilidad, consistencia y rapidez superan a la expresión; la marca vive en los detalles. Evidencia: `../../audits/ui-ux/screenshots/menu-*`, `flow-390-*`, `kbd-390-*` y `etapa3/*`. Referencias de código: `MenuPage.vue`, `SteamerBook.vue`, `MenuBanner.vue`, `MenuCatalog.vue`, `DishRow.vue`, `OrderSummary.vue`, `menu.css`, `steamer.css`, `banner.css`. Nada se aplicó.

Principio: **la carta es visible y operable en ≤ 1 s desde que se toca**, y todo lo que antes retrasaba la lectura pasa a ser opcional o paralelo.

## 1. Cabecera móvil (UX-01)
- **Conservar:** logo + wordmark, enlace "Saltar a la carta", menú "Información" con `<details>`.
- **Modificar:** una sola fila a 320–430 px: logo (wordmark oculto por debajo de 340 px), píldora **"Mi pedido · N"** con `white-space: nowrap` y contador dentro, y botón "Información" con área de 44 px (icono de menú + texto accesible). El menú desplegable alinea su borde al viewport (hoy a 320 queda fuera: `etapa3` y `menu-320-info-open.png`). Cabecera **fija** para que el pedido siga a un toque mientras se recorre la carta (hoy solo aparece el dock después de agregar algo).
- **Beneficio:** cero desborde a 320 px, acceso permanente al pedido.
- **Aceptación:** `scrollWidth === innerWidth` a 320/360/390; "Mi pedido N" en una línea; foco visible; sin salto de layout al cargar fuentes.

## 2. Vaporera interactiva (MOT-01, FLOW-01)
Se mantiene la escena (identidad). Tres opciones, **sin elegir definitiva** (detalle de tiempos, easing y propiedades en `PROPUESTA_ANIMACIONES.md`):
- **V1 "Destapar rápido".** Misma escena, ≈ 0,9 s: la tapa se levanta mientras el vapor sube y la carta ya existe bajo el velo (en paralelo, no en secuencia). Un toque durante la animación la termina.
- **V2 "Cubierta como cabecera".** La vaporera se vuelve la cabecera del menú (≈ 40 % de la pantalla) con la carta debajo desde el primer instante; tocarla o deslizar "destapa" la parte superior. Cambia la estructura de `SteamerBook.vue`; mayor riesgo.
- **V3 "Completa una vez por sesión".** Escena completa solo la primera vez que se abre en la sesión (`sessionStorage`); luego (recarga, "Mi pedido", enlaces con hash, regreso de WhatsApp) la carta abre directa, con un fundido corto de 120–160 ms.
- **Recomendación:** V1 + V3. Resuelve 2,47 s → ≈ 0,9 s la primera vez y ≈ 0 las siguientes, sin renunciar a la escena.
- **Aceptación:** primer "+ Agregar" tocable ≤ 1 s; con `prefers-reduced-motion` ≤ 100 ms (hoy 76 ms: no regresar); foco al `h1`; el hash `#pedido` abre sin escena.

## 3. Acceso rápido a la carta y categorías
- **Conservar:** índice sticky de 7 categorías (`Dumplings, Ramen, Paquetes, Especialidades, Complementos, Bebidas, Promos`).
- **Modificar:** **posición actual** (`aria-current="true"` + subrayado/pastilla que se desliza con `transform` según la sección visible, `IntersectionObserver`); el índice centra la categoría activa en la tira horizontal; los saltos con hash hacen `scroll-margin-top` exacto (hoy el título queda a 113 px). Enlaces profundos `menu.html#ramen` abren directo la carta en esa categoría (D6), útiles para un QR por mesa o categoría.
- **Beneficio:** el cliente siempre sabe dónde está y llega a "Bebidas" en un toque.
- **Aceptación:** `aria-current` cambia al hacer scroll (sin lag, `will-change` solo si se mide jank); `#bebidas` muestra el h2 pegado bajo el índice.

## 4. Banner de destacados (UX-04, UX-05, CONTR-01)
- **Conservar:** fotos de los 3 destacados, título display, botón crema.
- **Modificar:** en móvil, altura ≈ 160–200 px (hoy ≈ 320) para que asomen categorías y 2+ filas de platillos en el primer pliegue; **sin avance automático** (o con botón de pausa y sin rotación bajo reduced-motion; pausa también con hover/touch); nota "Válidas de martes a viernes" con scrim un poco más denso. Texto bajo la imagen en lugar de sobre ella si la altura reducida no permite 4,5:1.
- **Aceptación:** ≥ 2 filas de platillo a 390×844; control de pausa por teclado; nota ≥ 4,5:1 en el 95 % de píxeles.

## 5. Presentación de productos (TASTE-01, UX-03)
- **Conservar:** nombre, descripción, precio en `--deep`, fotos de platillo reales de 72 px.
- **Modificar:** **anatomía única de fila:** `[foto o sello 餃] nombre · descripción | precio` y, debajo, opciones y acción. Las filas sin foto muestran un **sello 餃** del mismo tamaño (no se inventan fotos). Precio alineado a la línea del nombre (hoy en filas con foto queda arriba). Acción y precio agrupados (en 1440 hoy "+ Agregar" queda a ~300 px del nombre).
- **Beneficio:** ritmo limpio y escaneo rápido de precios.

## 6. Selección de opciones (D5)
- **Conservar:** el modelo de opciones de `catalog.json` y el precio dinámico.
- **Modificar:** **chips segmentados** (`Al vapor $129 | Fritos $148 | Hervidos $148`) cuando hay ≤ 4 opciones: una pulsación y todos los precios visibles; `select` nativo solo si hay más. Chip seleccionado con relleno `--deep` y texto crema (contraste ≥ 4,5:1); alto 44 px; `touch-action: manipulation`.
- **Beneficio:** menos toques (hoy: abrir select + elegir) y precios a la vista.

## 7. Botón "Agregar" y controles de cantidad (UX-03, MOT-03)
- **Modificar:** **"Agregar"** como botón con contenedor (rojo sólido o contorno `--deep`), 44 px, 14–16 px, `:active { scale(.97) }`. Tras agregar, el botón se **transforma en un stepper `− N +`** en la misma fila (sin ir al ticket). Confirmación visual: **sello rojo** (círculo con 餃/✓, 12 px) que "se estampa" 120–160 ms. "✓ Agregado" permanece como texto accesible (`role="status"`).
- **Conservar:** `change(name, ±1)` y todo `useOrder.ts` (el stepper solo lee la cantidad por nombre).
- **Aceptación:** subir/bajar cantidad desde la fila sin salir de la categoría; el contador del header y el dock se actualizan igual.

## 8. Ticket de pedido (UX-02, UX-06)
- **Conservar:** tarjeta crema, título display, líneas con subtotal, total grande, botón verde "Continuar en WhatsApp", texto "Tu mensaje estará listo…".
- **Modificar:** **radios** dibujados con tokens (anillo vacío / anillo + punto, `color-scheme: light` en el ticket); dock con **total**: "Revisar mi pedido · 3 · $445 MXN"; **vista previa** colapsable "Ver el mensaje" con el texto exacto que se enviará (D4: requiere exponer un `computed` de lectura en `useOrder.ts`, sin cambiar el enlace); cantidades `−/+` de 44 px con `:active`.
- **Aceptación:** estados de radio inequívocos en captura; el mensaje de la vista previa es idéntico al decodificado del enlace.

## 9. Selección de sucursal y validación (UX-06)
- **Modificar:** error **en línea** bajo el `fieldset` ("Elige la sucursal donde vas a recoger."), `role="alert"`, borde `--deep` en el grupo y foco al primer radio; deshabilitar no es mejor que explicar: el botón sigue activo y guía. Resumen "Recoges en: Laureles 1" tras elegir. La lista sigue saliendo de `branches.ts` (la tercera sucursal entra con datos reales, **no se inventa**).
- **Aceptación:** el mensaje persiste hasta elegir; lector de pantalla lo anuncia; sin burbuja nativa.

## 10. Estados vacíos y casos límite
- **Pedido vacío:** conservar "Tu vaporera está vacía. Abre la carta y elige tus platos." y añadir un botón **"Ver la carta"** que lleva al índice (hoy solo hay texto y el botón deshabilitado). Foco al vaciar: mantener la devolución de foco a la cubierta (`emptyFocus`), que ya funciona.
- **Casos límite a probar tras cada bloque:** 300 caracteres en indicaciones, cantidades altas, nombres largos de producto a 320 px, `sessionStorage` bloqueado, texto al 200 % (A11Y-02). Sin JavaScript el sitio no muestra contenido (`<div id="app">` vacío; el HTML de origen no trae texto): no se probó ni se propone cambiarlo, pero conviene un `<noscript>` con el enlace a WhatsApp (decisión del dueño).

## 11. Confirmación mediante WhatsApp
- **Conservar:** `location.href = checkoutUrl` (navegación en la misma pestaña) y el formato del mensaje (verificado a 320/390/768/1440).
- **Modificar:** microcopy del botón: "Continuar en WhatsApp" + línea "Se abrirá WhatsApp con tu pedido listo". Si `wa.me` falla, el enlace sigue siendo copiable (propuesta: `<a href>` además del botón para abrir en nueva pestaña con clic central; confirmar con el dueño). Al volver desde WhatsApp, el pedido persiste y la carta abre directa (V3).
- **Aceptación:** sin cambios en la URL generada (comparación decodificada antes/después).

## Cómo cambia cada elemento por alternativa
| Elemento | A | B | C |
|---|---|---|---|
| Cabecera 320 sin desborde + fija | ✓ | ✓ | ✓ |
| Vaporera | V1 | V1+V3 | V1+V3 + vapor mejorado y sello de cierre |
| Índice con posición activa | ✓ | ✓ | ✓ |
| Banner bajo/sin autoavance | ✓ | ✓ | ✓ |
| Filas con anatomía única + sello 餃 | | ✓ | ✓ |
| Chips de opciones | | ✓ | ✓ |
| Agregar con contenedor + `:active` | ✓ | ✓ | ✓ |
| Stepper en fila | | ✓ | ✓ |
| Sello rojo al agregar | | | ✓ |
| Radios, error en línea | ✓ | ✓ | ✓ |
| Vista previa de mensaje (D4) | | ✓ | ✓ |
| Dock con total | | ✓ | ✓ |
