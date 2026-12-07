# Alternativas de evolución visual

Las tres conservan: identidad gastronómica, paleta (tinta `#171411`, crema `#fff4df`, rojo `#ef594b`/`#a52e25`), Shojumaru + Chakra Petch, fotografías reales, vaporera, ticket, funcionalidades y el flujo a WhatsApp. Ninguna convierte el sitio en una interfaz SaaS ni en una plantilla. Detalle por pantalla: `PROPUESTA_HOME.md` y `PROPUESTA_MENU_DIGITAL.md`; movimiento: `PROPUESTA_ANIMACIONES.md`.

## A. Refinamiento conservador
**Idea:** corregir y alinear lo que ya existe.
- **Cambios:** cabecera del menú sin desborde (UX-01); vaporera V1 acortada y omitible (MOT-01); radios, error en línea y foco únicos (UX-02, UX-06, A11Y-03); botón "Agregar" con contenedor y `:active` (UX-03, MOT-03); índice con posición activa; banner más bajo y sin autoavance (UX-04, UX-05); retirar `dish-photo-in`; texto al 200 % (A11Y-02); tarjetas del home uniformes y 768 (UX-07, UX-09); tokens para crema/ticket/rojos (TOK-01); botón de mapa en la paleta (UX-10); `reduce` con fundidos cortos.
- **Beneficios:** cierra los 2 P1 y los P2 con el menor riesgo; el sitio se ve igual, pero se usa mejor.
- **Riesgos:** deja la sensación de "arreglado, no mejorado"; la home sigue con aire sobrante y el mensaje repetido.
- **Complejidad:** baja a media (≈ 2–3 días de trabajo estimados, solo CSS y 5–6 componentes tocados).
- **Componentes afectados:** `site.css`, `menu.css`, `banner.css`, `steamer.css`, `SteamerBook.vue`, `MenuBanner.vue`, `OrderSummary.vue`, `DishRow.vue`, `HomeFeaturedDishes.vue`.
- **Home vs menú:** home casi igual; el menú recibe el 80 % del trabajo.
- **Skills:** impeccable (`adapt`, `harden`, `polish`), emil (`animate`, `animation-performance`), playwright (verificación), taste (solo para validar que no se pierde identidad).

## B. Evolución visual (recomendada)
**Idea:** A + presentación gastronómica y flujo más eficiente, sin cambiar la marca.
- **Cambios adicionales:** hecho duro en el hero ("Martes a domingo…"); CTA compacto en cabecera móvil; tarjetas "De la carta" con enlace a categoría; riel de bambú entre secciones; sucursales como tarjetas con estado abierto/cerrado; **anatomía única de fila con sello 餃**; **chips de opciones**; **stepper en la fila**; dock con total; **vista previa del mensaje de WhatsApp** (D4); enlaces profundos a categorías con apertura directa (D6); vaporera V1 + V3.
- **Beneficios:** el cliente con QR llega de la carta al pedido en menos toques y menos segundos; la carta se ve más ordenada y "de restaurante"; coherencia home↔menú.
- **Riesgos:** más superficie de cambio en `DishRow.vue`/`OrderSummary.vue`; el stepper y la vista previa rozan la lógica del pedido (solo lectura, pero exigen pruebas exhaustivas de totales y del mensaje); la lógica de "abierto/cerrado" añade código de hora.
- **Complejidad:** media a alta (≈ 6–9 días estimados).
- **Componentes afectados:** los de A + `HomePage.vue`, `MenuCatalog.vue`, `useOrder.ts` (solo un `computed` de lectura, con aprobación), `branches.ts` (sin cambios de datos), `MenuPage.vue`.
- **Home vs menú:** la home gana composición y datos útiles; el menú gana eficiencia y claridad de acciones.
- **Skills:** taste (composición y jerarquía de la home), impeccable (`shape`, `layout`, `typeset`, `harden`, `polish`), emil (`animate`, `choreograph`, `mobile-native`), playwright.

## C. Evolución creativa
**Idea:** B + elementos más expresivos y memorables, anclados en el vapor y el sello.
- **Cambios adicionales:** vapor sobre el plato del hero; **sello rojo** como confirmación al agregar y al enviar; transición de documento home→menú (`@view-transition`); momento tipográfico de la dirección en "Ubicación"; recorte editorial y zoom suave de fotos; cubierta de la vaporera con respuesta física (resorte interrumpible) y vapor reactivo al arrastre; textura de papel en el ticket; encabezados de categoría con foto y sello.
- **Beneficios:** mayor recordación de marca y diferenciación; el menú se convierte en una pieza propia.
- **Riesgos:** más movimiento en una superficie utilitaria (puede volver a retrasar la consulta si no se controla); más pesos de imagen y CPU en móviles de gama baja; mayor costo de pruebas; riesgo de pasar de "carácter" a "decoración".
- **Complejidad:** alta (≈ 12–18 días estimados).
- **Componentes afectados:** todos los de B + `homeMotion.ts`, `steam.ts`, `steamer.css` (rehechos), activos de imagen nuevos (los **aporta el dueño**; no se inventan fotos).
- **Home vs menú:** la home recibe la mayor parte de lo expresivo; el menú se limita a sello, cubierta y encabezados, con la regla "ninguna animación retrasa una acción".
- **Skills:** taste (momentos), impeccable (`delight`, `bolder` con cuidado, `overdrive` **no** recomendada), emil (`gestures`, `animate`, `choreograph`), playwright y `animation-performance`.

## Comparación
| Criterio | A | B | C |
|---|---|---|---|
| Cierra los 2 P1 | ✓ | ✓ | ✓ |
| Cierra los P2 | ✓ | ✓ | ✓ |
| Mejora la carta (presentación) | Poco | Mucho | Mucho |
| Reduce toques para pedir | Poco | Mucho | Mucho |
| Memorabilidad de marca | Igual | Algo más | Mucho más |
| Riesgo para el pedido (lógica) | Muy bajo | Bajo–medio | Medio |
| Riesgo de rendimiento móvil | Muy bajo | Bajo | Medio |
| Esfuerzo estimado | 2–3 días | 6–9 días | 12–18 días |
| Dependencias externas (fotos, copy) | Ninguna | Poca (copy de "La cocina") | Alta (fotos, copy) |
| Reversión | Fácil | Fácil por bloque | Media |

*(Los días son estimaciones gruesas para una persona que ya conoce el repo, sin medir; sirven para comparar, no para comprometer plazos.)*

## Recomendación: **B, entregada por bloques, con piezas selectas de C**
**Por qué B:** el problema del menú por QR no es la falta de personalidad (la marca ya es fuerte) sino la **eficiencia** (2,5 s de espera, ida al ticket para cambiar cantidades, índice sin posición, acción débil) y la **consistencia** (botones, radios, foco). B resuelve eso y además pule la presentación de los platos, que es lo que vende. A deja valor sobre la mesa; C aporta memorabilidad pero también riesgo de volver a retrasar la consulta y requiere activos que aún no existen.
**Qué tomar de C, solo en la home:** vapor sobre el plato (una vez, CSS) y, si se aprueba, la transición de documento; ambos son baratos, reversibles y no tocan el pedido.
**Qué no hacer:** `overdrive`, parallax, tarjetas de vidrio, gradientes decorativos, cambiar de fuente, ni reemplazar la vaporera.
**Orden:** A → B (menú) → B (home) → piezas de C. Cada bloque se aprueba por separado (ver `PLAN_IMPLEMENTACION.md`).
