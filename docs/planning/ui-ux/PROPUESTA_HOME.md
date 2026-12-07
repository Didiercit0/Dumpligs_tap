# Propuesta — Página principal (`index.html`)

Basada en las capturas `../../audits/ui-ux/screenshots/home-{360x740,390x844,430x932,768x1024,1024x768,1440x900,1920x1080}-*.png`. Modo de superficie (Impeccable): **Persuade** (el visitante decide y actúa). Referencias de código: `src/pages/HomePage.vue`, `HomeFeaturedDishes.vue`, `homeMotion.ts`, `src/styles/site.css`. Todo es propuesta; nada se aplicó.

Leyenda: **Conservar / Modificar / Beneficio**. Pieza marcada **[B]** = alternativa B (evolución), **[C]** = alternativa C (creativa), **[A]** = ya en el refinamiento conservador.

## 1. Cabecera y navegación
- **Conservar:** wordmark en dos líneas con logo, borde inferior `--line`, enlace "Saltar", `aria-label`.
- **Modificar:** [A] a 700–960 px mostrar las cuatro entradas (hoy a 768 solo hay "Menú" y "Ubicación"); enlaces con `min-height: 44px` en móvil (A11Y-01, buena práctica). [B] botón de pedido compacto en la cabecera móvil ("Pedir", rojo, 44 px) en lugar de dejar el CTA solo en el hero; se oculta mientras el hero está visible.
- **Beneficio:** quien baja por la página siempre tiene la acción principal a un toque; coherente con la barra de acción de un negocio local.

## 2. Hero principal
- **Conservar:** composición de dos columnas, h1 "Dumplings / hechos en casa." con la segunda línea en `--red`, foto girada con marco fino y **sello 饺子**, CTA rojo + enlace a WhatsApp.
- **Modificar:** [A] párrafo `.intro` a ≥ 17 px en móvil; foto con recorte vertical específico para móvil (a 360×740 la foto queda cortada por el borde del primer pliegue, `home-360x740-fold.png`; a 390×844 cabe con el sello justo al borde, `home-390x844-fold.png`). [B] **un hecho duro** bajo el CTA con datos que ya existen: "Martes a domingo · desde las 12:00 p. m." (dato común a ambas sucursales en `branches.ts`; **no** mencionar número de sucursales mientras falte la tercera). [C] **vapor**: dos volutas CSS (radial-gradient difuminado) que suben una vez sobre el plato al cargar (≈ 1,4 s, `opacity` + `translateY`), sin repetirse.
- **Beneficio:** el visitante sabe cuándo puede ir sin buscar; el vapor conecta el home con la vaporera del menú (misma idea visual).

## 3. Presentación de marca y composición tipográfica
- **Conservar:** Shojumaru (títulos) y Chakra Petch (controles); eyebrows con raya; mayúsculas con tracking.
- **Modificar:** [A] unificar la escala de h2 (hoy cada sección ajusta su tamaño) con `clamp()` compartido; evitar viudas en horarios con espacios de no separación (UX-08). [B] jerarquía de tres niveles en secciones: eyebrow → h2 → una frase corta; quitar la repetición de "hechos en casa / receta original china" en "La cocina" (la sección hoy repite la promesa del hero; TASTE-02) y **dejar un hueco explícito** para texto real del dueño (D8). [C] un "momento tipográfico": el nombre de la sucursal o la dirección compuestos en gran formato en "Ubicación".
- **Beneficio:** menos redundancia, titulares que significan algo distinto en cada pantalla.

## 4. Fotografías gastronómicas
- **Conservar:** todas las fotos reales (hero, tres platos, equipo, mesa en video, servicio).
- **Modificar:** [A] `sizes` precisos y variante móvil del hero; `preload` de la fuente display (PERF-01/02). [B] en "La cocina", jerarquía por tamaño (una foto grande + dos pequeñas) en lugar de tres iguales; el video con póster ya existe: mantener `preload="none"`. [C] recorte editorial de platos (zoom 1.02–1.03 al pasar el puntero, solo con `@media (hover:hover)`).
- **Beneficio:** foto-primero (criterio Taste para un "place") sin añadir peso.

## 5. Sección "De la carta" y distribución de productos
- **Conservar:** tres platos con foto, nombre, descripción y precio; enlace a la carta completa.
- **Modificar:** [A] estructura de tarjeta uniforme: nombre a la izquierda y precio a la derecha **en la misma línea**, y "Desde" como prefijo pequeño para que "Desde $139" no caiga a otra línea (UX-09); a 768 px, tres columnas compactas o 2+1 con la tercera ocupando el ancho (UX-07). [B] cada tarjeta enlaza a su categoría en la carta (`menu.html#ramen`, con apertura directa; D6) y "Ver el menú completo" pasa a botón de contorno de 44 px. [C] chip de categoría sobre la foto con sello rojo pequeño.
- **Beneficio:** conecta el home con la carta (menos pasos) y elimina las dos inconsistencias visibles de rejilla.

## 6. Botones principales
- **Conservar:** `.button` rojo del hero, `translate` de hover/active y curva `cubic-bezier(.22,.75,.24,1)`.
- **Modificar:** [A] sistema de tres botones: **principal** (rojo sólido), **secundario** (contorno crema) y **externo** (verde WhatsApp, ya usado en el ticket); `:active` con `scale(.97)` además del desplazamiento actual. [B] el botón "Mostrar mapa" (gris) pasa al secundario (UX-10).
- **Beneficio:** un único lenguaje coherente con el menú (hoy "+ Agregar" es texto, el ticket es verde y el banner es píldora crema).

## 7. Transiciones entre secciones
- **Conservar:** alternancia tinta → crema → tinta → rojo → tinta y el `data-reveal` único por sección (`homeMotion.ts`), que respeta reduced-motion.
- **Modificar:** [B] un **riel de bambú** de 10–14 px (activo existente `bamboo-wall.svg`/`bamboo.jpg`) entre hero y "De la carta", y entre "Ubicación" y el bloque rojo. [C] transición de documento entre `index.html` y `menu.html` con `@view-transition { navigation: auto }` (≈ 180 ms de fundido; sin soporte, navega igual). Nada de parallax ni de animar cada tarjeta al hacer scroll.
- **Beneficio:** cortes con intención de marca y continuidad al pasar al menú sin retrasar la navegación.

## 8. Sucursales
- **Conservar:** datos de `branches.ts`, "Cómo llegar" con búsqueda de Google Maps, mapa bajo demanda.
- **Modificar:** [A] cada sucursal en una tarjeta con el mismo estilo que `.pickup-option` del ticket (nombre, dirección, horario, botón "Cómo llegar" de 44 px). [B] estado "hoy abre / cierra" calculado en cliente a partir de `opens/closes` y de la zona horaria de México (lógica nueva mínima, solo de presentación; aprobar antes). Lista construida con `v-for` (ya existe): la tercera sucursal entra agregando un dato, **sin inventarla**.
- **Beneficio:** el cliente sabe de un vistazo dónde ir y si está abierto.

## 9. Footer
- **Conservar:** logo, enlaces sociales y legales, estructura.
- **Modificar:** [A] enlaces a ≥ 44 px (A11Y-01) y separación táctil; Instagram/Facebook/WhatsApp con su texto actual (no dibujar logos). [B] un único bloque con "Menú / Ubicación / Contacto" y la línea de horario común.
- **Beneficio:** menos errores de toque en móvil; footer útil para quien llega por QR a la home.

## 10. Experiencia responsive
- **Conservar:** `min(100% - 112px, 1240px)` en escritorio; apilado en móvil.
- **Modificar:** [A] reducir el margen lateral fijo de 112 px en < 700 px (hoy `.wrap` deja solo 278 px útiles a 390 y rompe con texto grande: A11Y-02); permitir que h1 y botones envuelvan. [B] barra inferior móvil opcional "Armar mi pedido · Cómo llegar" (`transform` + `opacity`, aparece tras el hero). [A] objetivo: cero desborde con tamaño de fuente del navegador al 200 %.
- **Beneficio:** la home soporta texto grande y las pantallas de 320 px.

## Síntesis (qué entra en cada alternativa)
| Pieza | A | B | C |
|---|---|---|---|
| Cabecera 4 enlaces a 768 + 44 px | ✓ | ✓ | ✓ |
| CTA compacto en cabecera móvil | | ✓ | ✓ |
| Hecho duro en hero ("Martes a domingo…") | | ✓ | ✓ |
| Vapor sobre el plato | | | ✓ |
| Tarjetas "De la carta" uniformes + 768 | ✓ | ✓ | ✓ |
| Tarjetas con enlace a categoría | | ✓ | ✓ |
| Riel de bambú entre secciones | | ✓ | ✓ |
| Transición de documento home→menú | | | ✓ |
| Estado abierto/cerrado de sucursal | | ✓ | ✓ |
| `.wrap` sin desborde con texto grande | ✓ | ✓ | ✓ |
