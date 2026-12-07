# Propuesta final — Página principal (Alternativa C: evolución creativa)

Modo (Impeccable): **Persuade**. Taste: negocio tipo *place* → fotografía primero, un hecho duro en la primera pantalla, una acción principal por pantalla, "momentos" de foto/tipo, sin efectos de shader. **Rojo y negro obligatorios** (`DIRECCION_APROBADA.md`): negro (`--ink #171411`) domina; rojo (`--red #ef594b`, `--deep #a52e25`) marca identidad y acción; crema para lectura. Evidencia: `../../audits/ui-ux/screenshots/home-*` y `etapa3/*`. Referencias: `REFERENCIAS_VISUALES.md` (R1 Din Tai Fung, R2 Wagamama, R3 Ippudo, R4 Dishoom). Sistema: `PROPUESTA_SISTEMA_VISUAL.md`. **Todo es propuesta; no hay nada implementado.**

Concepto: **"El vapor como hilo"**. La home abre en negro con luz cálida de cocina, el plato real como protagonista y una sola pasada de vapor; el rojo guía el ojo (palabra clave, CTA, sello); el bambú separa secciones; el ticket claro aparece solo en el menú.

Reglas de contenido: no se inventan fotos, historias, premios ni cifras. La tercera sucursal sigue pendiente. Lo que debe aportar el establecimiento está en la sección 8.

---

## 5.1 Cabecera y navegación
| | |
|---|---|
| **Estado actual** | Wordmark en dos líneas + 4 enlaces (escritorio); en móvil solo "Menú" y "Ubicación" y el CTA solo en el hero; a 768 px siguen faltando 2 enlaces; enlaces de 23 px de alto (`home-768x1024-full.png`, `home-390x844-fold.png`). |
| **Se conserva** | Logo y wordmark ("Dumplings / Tap" con "Tap" en `#ff7765`), borde inferior `--line`, enlace "Saltar al contenido", `aria-label`. |
| **Cambios** | **Escritorio:** logo izquierda; nav (La cocina → *La casa*, Menú, Ubicación, Pedidos) y **CTA "Armar mi pedido"** rojo sólido (texto tinta) a la derecha; indicador de sección activa (subrayado rojo de 2 px, `transform`). **Móvil:** logo + wordmark compacto · botón **"Pedir"** rojo 44 px · botón menú (icono propio de 3 líneas, 44×44) que abre una **hoja** a pantalla completa en negro con los 4 enlaces grandes en Shojumaru y "Cómo llegar". Cabecera **fija** al bajar (fondo `--ink` al 92 %, sin desenfoque); el CTA compacto aparece solo cuando el CTA del hero sale de pantalla. |
| **Justificación** | Una acción principal siempre a un toque (patrón R2: negro + CTA rojo); navegación completa en cualquier ancho; áreas ≥ 44 px (buena práctica; hoy 23 px cumplen 2.5.8 solo por espaciado). |
| **Recursos** | Icono de menú y de cerrar (SVG propio, genéricos). Ninguno externo. |
| **Animaciones** | Hoja del menú móvil: `transform: translateY(-8px)→0` + `opacity`, 200 ms `--ease-drawer`; salida 160 ms; subrayado de enlaces que se dibuja 160 ms `--ease-out`; botón `:active scale(.97)`, 140 ms. Reduced-motion: solo fundido de opacidad ≤ 120 ms. |
| **Móvil / escritorio** | Móvil: hoja con foco atrapado, Escape cierra, devuelve el foco al botón; ≥ 768 px: nav en línea. |
| **Riesgos** | Cabecera fija sobre `scroll-padding-top` de anclas (corregir); gestión de foco de la hoja. |
| **Aceptación** | 4 enlaces visibles ≥ 700 px; CTA visible en cada pantalla; anillo de foco visible; sin desborde a 320; enlaces ≥ 44 px en móvil; Escape y foco correctos. |

Wireframe (escritorio / móvil):
```
┌──────────────────────────────────────────────────────────────────┐
│ ◉ DUMPLINGS      La casa   Menú   Ubicación   Pedidos [Armar mi pedido] │
│   TAP                                                    (rojo) │
└──────────────────────────────────────────────────────────────────┘
┌───────────────────────────┐   ┌───────────────────────────┐
│ ◉ DUMPLINGS   [Pedir] [≡] │ → │ ✕                          │
│   TAP        (rojo)       │   │  La casa                   │
└───────────────────────────┘   │  Menú                      │
                                │  Ubicación                 │
                                │  Pedidos                   │
                                │  [Cómo llegar]             │
                                └───────────────────────────┘
```

## 5.2 Hero principal
| | |
|---|---|
| **Estado actual** | Dos columnas: eyebrow "RECETA ORIGINAL CHINA", h1 "Dumplings / hechos en casa.", párrafo, CTA rojo + enlace a WhatsApp; foto real del plato girada con marco fino y sello rojo 饺子; fondo tinta con resplandor cálido. A 360×740 la foto queda cortada por el primer pliegue. |
| **Se conserva** | Foto real (`portada-fideos.webp`), giro y marco, sello 饺子 con sombra dura, Shojumaru con "hechos en casa." en rojo, eyebrow con raya, CTA rojo, copy actual (incluida la afirmación "receta original china", pendiente de confirmar por el dueño, D8). |
| **Cambios** | (1) **Luz gastronómica**: resplandor cálido más definido detrás del plato (gradiente radial dentro de la familia rojo/ámbar sobre negro) y una **viñeta** negra en bordes para que el plato "salga" del fondo. (2) **Vapor**: dos volutas difuminadas sobre el plato que suben **una vez** al cargar. (3) **Hecho duro** bajo los CTA: "Tapachula · Martes a domingo, desde las 12:00 p. m. · Pedido para recoger" (datos ya presentes en `branches.ts`/`PRODUCT.md`; no se menciona número de sucursales). (4) CTA primario rojo + secundario de **contorno** crema ("Consultar por WhatsApp"). (5) Grano oscuro muy sutil (SVG estático, opacidad ≤ 4 %). (6) Titular con `text-wrap: balance`; párrafo ≥ 17 px; recorte móvil específico del plato (para que quepa entero a 360×740). (7) Riel de bambú de 14 px como base del hero. |
| **Justificación** | Convierte el hero en la imagen que da antojo (R1) sin añadir ruido; el hecho duro responde "¿cuándo puedo ir?" sin salir de la pantalla (Taste); vapor conecta con la vaporera. |
| **Recursos** | `portada-fideos.webp` y `portada-fideos-768.webp` (existen). **Ideal (a solicitar):** foto del mismo plato con **vapor real** y versión vertical para móvil (≥ 1200 px de ancho). El vapor CSS es el reemplazo provisional. |
| **Animaciones** | Se conservan: wordmark 380 ms, plato 780 ms, sello 380 ms (+390 ms de retraso), raya del eyebrow 520 ms; curva `(.22,.75,.24,1)`. **Nuevo:** vapor 1,4 s una vez, `opacity .0→.5→0` y `translateY(0→-14%)`, `--ease-out`, comienza a 600 ms, retirado del DOM al terminar (sin repintados continuos). Reduced-motion: sin vapor; resto con fundido. Táctil: sin gestos. |
| **Móvil / escritorio** | Móvil: texto arriba, plato debajo, CTA a pantalla completa de ancho; escritorio: dos columnas, plato a la derecha ocupando ~44 vw. |
| **Riesgos** | Un efecto que reduzca el contraste del titular; peso del grano; si el dueño aporta otra foto, recomponer el recorte. |
| **Aceptación** | Titular y párrafo ≥ 4,5:1 sobre el fondo con luz; hecho duro visible en la primera pantalla a 390×844; plato entero visible a 360×740; vapor no se repite ni queda en el DOM; LCP no peor que hoy (medir). |

Wireframe:
```
Escritorio (1440)                                      Móvil (390)
┌─────────────────────────────────────────────────┐   ┌───────────────────────┐
│ — RECETA ORIGINAL CHINA             ╭──────────╮ │   │ — RECETA ORIGINAL CHINA│
│ DUMPLINGS                           │  plato   │ │   │ DUMPLINGS              │
│ HECHOS EN CASA.   (rojo)            │ (girado) │ │   │ HECHOS EN CASA.        │
│ ¿Se te antojaron…                   │  vapor ≈ │ │   │ ¿Se te antojaron…      │
│ [Armar mi pedido] [WhatsApp ▭]      ╰─[饺子]───╯ │   │ [   Armar mi pedido   ]│
│ Tapachula · mar–dom desde 12:00 p. m.           │   │ [  Consultar WhatsApp ]│
│ ▓▓▓▓▓▓▓▓▓ riel de bambú ▓▓▓▓▓▓▓▓▓              │   │ Tapachula · mar–dom…   │
└─────────────────────────────────────────────────┘   │   ╭───────────╮        │
                                                      │   │   plato   │ [饺子] │
                                                      └───────────────────────┘
```

## 5.3 Sección "De la carta"
| | |
|---|---|
| **Estado actual** | Fondo crema; h2 "De la carta."; tres tarjetas iguales (Dumplings mixtos $159, Ramen mixto $189, Fideos con dumplings "Desde $139"); a 768 px una tarjeta queda sola; a 1024 px "Desde $139" baja de línea; las tarjetas no enlazan a categorías; mucho aire inferior. |
| **Se conserva** | Los tres platos con foto real, nombre, descripción y precio; "Ver el menú completo"; alternancia negro/crema. |
| **Cambios** | **Composición dealt (asimétrica):** a ≥ 1024 px, 12 columnas → una tarjeta **grande** (7 col., Dumplings) y dos **apiladas** (5 col., Ramen y Fideos); a 768 px 2 columnas con la tercera a ancho completo; en móvil, lista vertical. Cada tarjeta: foto 4:3 + **chip de categoría** con sello rojo diminuto, **nombre y precio en una sola línea** (precio con "Desde" como prefijo pequeño), descripción debajo, "Ver en la carta →" con subrayado que se dibuja. **Enlaces directos:** Dumplings → `menu.html#dumplings`, Ramen → `#ramen`, Fideos con dumplings → `#paquetes` (la categoría "Fideos y paquetes"). "Ver el menú completo" pasa a botón de contorno. Fondo: se evalúa pasar la sección a **negro** para sostener la regla negro-dominante y que las fotos "brillen" (el ticket y la carta ya son crema); decisión D-H1. |
| **Justificación** | Elimina la tarjeta huérfana y la línea rota, da jerarquía (una foto protagonista) y convierte las fotos en atajos al menú (QR/redes → categoría). Mantiene fotos reales. |
| **Recursos** | `dumplings-mixtos.webp` (720×540), `ramen-mixto.webp` (720×540), `fideos-mesa.webp` (1080×810): **para la tarjeta grande conviene una versión ≥ 1200 px** del plato principal (a solicitar). |
| **Animaciones** | Hover (solo `(hover:hover) and (pointer:fine)`): tarjeta sube 2 px, foto 1,03 dentro de su marco, 200 ms `--ease-out`; `:active scale(.98)`. Revelado de sección una vez (existente, `data-reveal`) 480 ms → 200–300 ms. Sin parallax, sin carrusel, sin stagger repetido. Reduced-motion: sin movimiento. Táctil: `:active` y sin `:hover` pegado. |
| **Móvil / escritorio** | Escritorio: composición 7/5; móvil: tarjetas a todo el ancho con foto 4:3. Objetivo táctil: toda la tarjeta (≥ 44 px). |
| **Riesgos** | Enlaces con hash deben funcionar con la vaporera (ver `PROPUESTA_VAPORERA_COMBINED.md`, caso "categoría"); cambiar a fondo negro altera el ritmo (comprobar contraste de textos secundarios). |
| **Aceptación** | Sin tarjetas huérfanas ni saltos de línea de precio en 320–1920; tres enlaces profundos abren su categoría; texto de tarjeta ≥ 4,5:1; imágenes con `width/height`/`srcset` y `loading="lazy"` fuera del primer pliegue. |

Wireframe:
```
Escritorio                                   Móvil
┌───────────────────┬──────────────┐        ┌───────────────────────┐
│ ╭───────────────╮ │ ╭──────────╮ │        │ ╭───────────────────╮ │
│ │  Dumplings    │ │ │  Ramen   │ │        │ │   foto Dumplings  │ │
│ │  (grande)     │ │ ╰──────────╯ │        │ ╰───────────────────╯ │
│ ╰───────────────╯ │ Ramen mixto $189       │ Dumplings mixtos $159 │
│ Dumplings mixtos  │ ╭──────────╮ │        │ Ver en la carta →     │
│ $159              │ │ Fideos   │ │        │ ╭───────────────────╮ │
│ Ver en la carta → │ ╰──────────╯ │        │ │     foto Ramen    │ │
│                   │ Desde $139   │        │ …                     │
└───────────────────┴──────────────┘        └───────────────────────┘
```

## 5.4 Identidad y narrativa del negocio — sección nueva "La casa"
Sustituye a "La cocina / De nuestra cocina a tu mesa" (hoy repite la promesa del hero y tiene poco contenido propio).
| | |
|---|---|
| **Estado actual** | "La cocina": h2, una frase repetida, enlace a Instagram y galería de tres piezas (foto del equipo, video "Alrededor de la mesa", foto "Listo para servir") con pies de foto. |
| **Se conserva** | Las tres piezas reales y sus pies de foto (aportan contexto), el enlace a `@dumplingstap`, el video con póster y `preload="none"`. |
| **Cambios** | Composición **editorial** sobre negro: a la izquierda una **foto grande del local** (la existente `cocina.jpg` muestra el interior con vigas y cortinas rojas, *pero solo mide 640×480*: ver recursos); a la derecha, tipografía grande con **una frase real** del dueño (slot) en Shojumaru y debajo dos fotos pequeñas (equipo, servicio) y el video. Un **momento tipográfico**: el nombre del plato/lugar compuesto en gran formato recortado por el borde de la foto. Elementos culturales **ya existentes**: sello 饺子/餃子, riel de bambú, vapor, detalles rojos del propio local (fotos reales). Texturas: grano oscuro sutil. |
| **Justificación** | Convierte el hueco narrativo en la sección más propia de la marca (R4: una frase sobre negro) sin inventar nada: usa material real y deja espacios claramente marcados para contenido que aporte el establecimiento. |
| **Recursos (a solicitar al establecimiento)** | (1) **Una frase real** (cita del dueño/equipo) sobre la casa o la receta; (2) confirmar o corregir "receta original china" y "hechos en casa"; (3) fotos **originales en alta resolución** (≥ 2000 px de ancho) del interior (vigas/cortinas rojas), del frente/rótulo, del proceso (manos plegando dumplings), de la vaporera humeando y del equipo; (4) permiso del personal que aparece; (5) texto alternativo/transcripción del video `mesa-local.mp4`; (6) **revisar la foto de entrada** (`entrada-local.webp` / `entrada-local.mp4`, sin uso hoy): muestra una cortina roja con texto 焼肉 (*yakiniku*) que podría no corresponder a la carta; no se usará sin confirmación. |
| **Animaciones** | Entrada de la sección una vez (opacidad + `translateY(12px)`, 300 ms `--ease-out`); foto 1,02–1,03 en hover con puntero; el video se activa solo al pulsar (como hoy). Reduced-motion: sin movimiento. |
| **Móvil / escritorio** | Móvil: foto grande, frase, dos fotos en fila, video; escritorio: composición en dos columnas con superposición controlada (sin solapar texto sobre rostros). |
| **Riesgos** | Resolución insuficiente de `cocina.jpg` ampliada en 1440 (pixelado); una frase no real invalidaría la sección → **sin frase real no se publica la cita** (queda un diseño solo-foto). |
| **Aceptación** | Todo texto narrativo proviene del dueño o de `PRODUCT.md`; fotos sin pixelado a 1440 (≥ 1,5× su ancho mostrado); pies de foto conservados; sin título "La cocina" con el mismo mensaje del hero. |

Wireframe:
```
┌────────────────────────────────────────────────────────────┐
│ — LA CASA                                                  │
│ ╭────────────────────────╮   “[frase real del dueño]”      │
│ │   foto interior local  │   — nombre/cargo (real)         │
│ │  (vigas rojas, noren)  │   ╭────────╮ ╭────────╮ ╭──▶──╮ │
│ ╰────────────────────────╯   │ equipo │ │servicio│ │video │ │
│ El equipo de Dumplings Tap   ╰────────╯ ╰────────╯ ╰─────╯ │
│ Ver @dumplingstap                                          │
└────────────────────────────────────────────────────────────┘
```

## 5.5 Transiciones entre secciones
| | |
|---|---|
| **Estado actual** | Cortes secos entre bandas (tinta / crema / tinta / rojo / tinta); revelado de sección con `data-reveal` (una vez). |
| **Se conserva** | La alternancia de color y el revelado único. |
| **Cambios** | **Riel de bambú** (usa `bamboo-wall.svg`/`bamboo.jpg`, ya existentes) de 10–14 px entre hero→carta y ubicación→pedidos; **sello rojo** pequeño como marcador de sección (los mismos 饺子/餃子 del sitio; sin inventar caracteres); una **línea de vapor** (gradiente difuminado estático) solo entre "La casa" y "Ubicación"; transición de documento `index.html → menu.html` con `@view-transition { navigation: auto }` (~180 ms de fundido; sin soporte, navega igual). |
| **Justificación** | Conecta secciones con el lenguaje de la vaporera sin decoración gratuita; máximo 2 momentos dealt por página (Taste). |
| **Recursos** | Los de bambú existentes. Opcional: un recorte vectorial limpio del riel (lo prepara el equipo de diseño). |
| **Animaciones** | Riel y sello estáticos; fundido de documento 180 ms `--ease-out`; nada de transiciones repetitivas ni de scroll. Reduced-motion: sin fundido de documento. |
| **Móvil / escritorio** | El riel mantiene 10 px en móvil. |
| **Riesgos** | Peso de imagen del riel; la transición de documento no es estándar en todos los navegadores. |
| **Aceptación** | Riel ≤ 20 KB o SVG; no añade CLS; sin animaciones infinitas fuera del vapor puntual. |

## 5.6 Sucursales
| | |
|---|---|
| **Estado actual** | h2 "Visítanos en Tapachula." con dos sucursales (Laureles 1, Plaza Kafeto): nombre, dirección, horario (con viuda "p. / m."), "Cómo llegar"; un solo mapa bajo demanda, **siempre de Laureles 1** (`HomePage.vue`), con botón gris. |
| **Se conserva** | Datos de `branches.ts` (sin cambios), "Cómo llegar" con Google Maps, mapa bajo demanda, estructura `v-for` que admite más sucursales. |
| **Cambios** | Cada sucursal en una **tarjeta** con el mismo estilo que `.pickup-option` del ticket (nombre en Shojumaru, dirección, horario con espacios de no separación, **"Cómo llegar"** contorno 44 px y **"Ver mapa"** que muestra el mapa **de esa sucursal**); sello rojo de número/nombre; foto de fachada **si se aporta**. Estado "Abierto ahora · cierra a las 7:40 p. m." calculado en cliente con `opens/closes` y zona `America/Mexico_City` (solo presentación; D-H2). Tercera sucursal: **ningún texto "próximamente"**; entra agregando su dato real. |
| **Justificación** | Corrige que el único mapa corresponda a una sola sucursal, profesionaliza la información y la deja lista para N sucursales. |
| **Recursos** | **A solicitar:** foto de fachada de cada sucursal; datos de la tercera sucursal (nombre, dirección, horarios, mapa); confirmar los horarios. |
| **Animaciones** | Mapa: aparece con fundido 160 ms; estado "abierto" sin animación; hover de botones 140 ms. Reduced-motion: sin fundido. |
| **Móvil / escritorio** | Móvil: tarjetas apiladas; escritorio: dos tarjetas + mapa a la derecha. |
| **Riesgos** | Lógica de hora (cambios de horario de verano: México ya no los aplica, pero la zona se debe fijar explícitamente); iframes de Google (peso, cookies) solo bajo demanda. |
| **Aceptación** | Mapa correcto por sucursal; sin viudas en horarios; botones ≥ 44 px; `branches.ts` intacto; pruebas de estado con fechas simuladas. |

Wireframe:
```
┌─────────────────────────────────────────────────────────┐
│ — UBICACIÓN                                             │
│ VISÍTANOS EN TAPACHULA.                                 │
│ ╭ Laureles 1 ────────────╮ ╭ Plaza Kafeto ──────────╮   │
│ │ ● Abierto · cierra 7:40│ │ ● Abierto · cierra 9:40│   │
│ │ Calle Mangos #10…      │ │ 4.ª Avenida Sur…       │   │
│ │ [Cómo llegar][Ver mapa]│ │ [Cómo llegar][Ver mapa]│   │
│ ╰────────────────────────╯ ╰────────────────────────╯   │
│ ╭────────── mapa de la sucursal elegida ─────────────╮  │
└─────────────────────────────────────────────────────────┘
```

## 5.7 Footer
| | |
|---|---|
| **Estado actual** | Logo/wordmark; enlaces Ubicación, Instagram, Facebook, WhatsApp (66×23 px); enlaces legales debajo. |
| **Se conserva** | Estructura y enlaces (incluidos Aviso legal y Privacidad), fondo tinta. |
| **Cambios** | Tres bloques: marca; **navegación** (Menú, La casa, Ubicación); **contacto/redes** con áreas de 44 px y separación; línea de horario común ("Martes a domingo"); legales con espacios claros; riel de bambú superior; contraste de enlaces ≥ 4,5:1 (crema/`--body` sobre tinta ya cumple: 16,8:1 y 11,9:1). Redes con texto (no se dibujan logos). |
| **Justificación** | Legibilidad y áreas táctiles; coherencia cromática; el cliente que llega por QR encuentra horario y contacto. |
| **Recursos** | Confirmar enlaces de redes y de contacto vigentes. |
| **Animaciones** | Subrayado que se dibuja en hover (160 ms); nada más. |
| **Móvil / escritorio** | Móvil: columnas apiladas, enlaces de 44 px; escritorio: tres columnas. |
| **Riesgos** | Ninguno relevante. |
| **Aceptación** | Todos los enlaces ≥ 44 px en móvil; sin desborde a 320; contraste ≥ 4,5:1. |

---

## 6. Animaciones de la home (resumen)
| Animación | Propósito | Disparador | Duración · easing | Propiedades |
|---|---|---|---|---|
| Entrada del hero (existente) | Jerarquía | Carga | 380–780 ms · `(.22,.75,.24,1)` | `transform`, `opacity` |
| Vapor del plato (nueva) | Conexión con la vaporera | Carga, una vez | 1,4 s · `--ease-out` | `opacity`, `transform` |
| Hoja de menú móvil (nueva) | Orientación | Pulsación | 200 ms entrada · 160 ms salida · `--ease-drawer` | `transform`, `opacity` |
| Hover/active en tarjetas y botones | Feedback | Puntero fino / toque | 140–200 ms · `--ease-out` | `transform` |
| Revelado de sección (existente) | Orientación | Entrada al viewport, una vez | 300 ms · `--ease-out` | `opacity`, `transform` |
| Transición de documento (nueva) | Continuidad | Navegar a `menu.html` | 180 ms | `@view-transition` |
En todas: `prefers-reduced-motion` quita el movimiento y conserva fundidos ≤ 150 ms; ninguna animación bloquea la interacción; ningún `transition: all`.

## 7. Matriz de responsive
| Ancho | Cabecera | Hero | De la carta | La casa | Sucursales | Footer |
|---|---|---|---|---|---|---|
| 320 | Logo compacto + Pedir + menú | Apilado, plato entero | Lista | Apilada | Tarjetas apiladas | 1 columna |
| 390–430 | Igual | Apilado | Lista | Apilada | Apiladas | 1 columna |
| 768 | Nav completa o hoja | 2 columnas | 2 col. + tercera ancha | 2 col. | 2 col. + mapa abajo | 2 columnas |
| 1024–1440 | Nav completa + CTA | 2 columnas | 7/5 | Editorial | 2 tarjetas + mapa | 3 columnas |
| 1920 | Igual (contenedor 1240 px) | Igual | Igual | Igual | Igual | Igual |

## 8. Lista consolidada de contenido real a solicitar
1. Frase real (cita) sobre la casa o la receta y confirmación de "receta original china" / "hechos en casa" (D8).
2. Fotos originales ≥ 2000 px: interior (vigas y cortinas rojas), frente/rótulo, proceso, vaporera con vapor, equipo; permisos del personal.
3. Foto de fachada por sucursal; **datos de la tercera sucursal** (nombre, dirección, horarios, ubicación) (D9).
4. Confirmar horarios y enlaces de redes/contacto vigentes.
5. Decidir qué hacer con `entrada-local.*` (cortina 焼肉) y subtítulos del video.
6. Muestra del rojo del rótulo físico (opcional, D-C1).

## 9. Decisiones propias de esta propuesta
| # | Decisión | Recomendación |
|---|---|---|
| D-H1 | "De la carta" sobre fondo negro (en lugar de crema) | Sí, para sostener negro-dominante |
| D-H2 | Estado "abierto ahora" calculado en cliente | Sí, con zona horaria fija |
| D-H3 | Hoja de menú móvil con CTA "Pedir" fijo | Sí |
| D-H4 | `@view-transition` entre home y menú | Sí (inofensivo sin soporte) |
