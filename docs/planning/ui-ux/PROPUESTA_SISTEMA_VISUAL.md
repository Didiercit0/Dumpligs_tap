# Propuesta de sistema visual

Evolución del sistema existente (no rebranding). Rojo y negro obligatorios (`DIRECCION_APROBADA.md`). Todo es propuesta; los valores marcados *medido* salen del código o de capturas; los demás son diseño a validar.

## 1. Colores: los 108 literales, clasificados
Medición (`site.css`, `site-info.css`, `menu.css`, `banner.css`, `steamer.css`): **108 hex distintos, 146 usos; 0 `rgb()/rgba()`**; 73 usos de `var()`. Por archivo: `menu.css` 77, `site.css` 31, `steamer.css` 19, `banner.css` 12, `site-info.css` 7. Agrupación automática por tono/luminosidad (aproximada) y mi lectura:

| Familia | Distintos | Usos | Ejemplos (usos) | Lectura |
|---|---|---|---|---|
| Negros/tintas | 18 | 21 | `#201714`×3, `#000`×2, `#171411`×1, `#20130e`, `#231a16`, `#241811` | **Real:** 5–6 negros casi iguales; consolidar en `--ink`, `--ink-2` (superficie) y `--ink-3` (sombra). `#000` en el foco de escena: **justificado** (efecto). |
| Cremas/papel | 31 | 42 | `#f6ecd9`×5, `#fff4df`×3, `#fff8ed`×2, `#fffdf7`×2, `#ffddc0`×2 | **Real:** 31 cremas para 3 roles (texto, papel, ticket); consolidar en `--cream`, `--paper`, `--paper-2` (ticket), `--paper-line`. `#fff8ed` (ticket) **justificado** como token propio. |
| Rojos de marca/vivos | 12 | 15 | `#a54c31`×2, `#984b3a`×2, `#933326`×2, `#ef594b`, `#a52e25`, `#ff7765`, `#ff7668` | Núcleo **de marca** (`#ef594b`, `#a52e25`, `#ff7765` wordmark); el resto son variantes de hover/borde → derivar de `--red`/`--deep`. `#ff7765` vs `#ff7668`: **duplicado real**. |
| Rojos profundos | 14 | 17 | `#742b20`×2, `#8b3025`×2, `#782a20`×2, `#48251d`, `#842f24`, `#68241c` | **Real:** 14 casi iguales (hover/pressed/texto sobre crema); consolidar en `--deep`, `--deep-hover`, `--deep-text` (texto sobre crema, contraste ≥ 7:1). |
| Marrones oscuros | 12 | 19 | `#302019`×6, `#553126`×3, `#51443a`, `#593b2d`, `#703721` | `#302019` (texto del ticket) y `#51443a` (`--line`) son **semánticos**; el resto, consolidar en `--ink-text`, `--brown` y `--line`. `#703721` es **decorativo** (sombra dura de botón). |
| Marrones/naranjas/ámbar | 19 | 29 | `#674a39`×6, `#a15d46`×3, `#f8ad75`×2, `#d7b394`×2, `#f2c592`×2 | **Decorativos/de escena** (resplandor del vapor, borde del select `#976b51`); varios **justificados** por la fotografía y la vaporera; reducir a 4–5 (`--amber`, `--amber-soft`, `--tan`, `--tan-line`). |
| Verdes | 2 | 3 | `#365749`×2, `#294639`×1 | **Semántico:** acción externa (WhatsApp). Pasan a `--action-ext` y `--action-ext-hover`. |
| Neutros | 0 (no detectados por mi regla) | — | — | El botón "Mostrar mapa" se ve como un gris neutro fuera de familia (UX-10, visto en capturas); **no medí su valor** y no aparece en estas filas. |

**Criterios para decidir qué consolidar (no se elimina nada indiscriminadamente):**
1. *Inconsistencia real:* mismo rol con valores que difieren < 6 pasos de luminosidad → se une.
2. *Variación justificada:* estados (hover/active/focus/disabled) → se **derivan** del token base (`color-mix` o escalones fijos) en lugar de literales sueltos.
3. *Color decorativo:* ilustraciones, sombras duras, resplandor del vapor → se **conservan**, agrupados en un bloque `--fx-*` comentado.
4. *Color semántico:* acción externa, error, éxito → token propio.
5. *Color de efecto:* gradientes de la escena (`stage-light`, velo) → quedan en el CSS de la escena, no en tokens globales.
Meta (a validar): de 108 a **≈ 30–40 literales justificados + tokens**, sin cambiar la apariencia (diferencia de color imperceptible en capturas antes/después).

## 2. Tokens semánticos propuestos
```
Marca        --ink #171411  --ink-2 (superficie sobre negro)  --red #ef594b  --deep #a52e25  --red-wordmark #ff7765
Texto        --text-on-ink --cream #fff4df · --text-2-on-ink --body #e1cdb8 · --text-on-paper #302019 · --text-red-on-paper --deep-text
Superficies  --paper #f6ead5 · --ticket #fff8ed · --line #51443a · --paper-line #d7b394
Acción       --action (rojo) · --action-hover · --action-press · --action-ext #365749 (WhatsApp) · --focus (anillo)
Estado       --error (deep) · --ok · --disabled
FX           --fx-steam · --fx-glow · --fx-bamboo  (decorativos, no semánticos)
```
Contrastes medidos con los valores reales: crema sobre tinta **16,83:1**; `--body` sobre tinta **11,90:1**; `--red` sobre tinta **5,42:1**; `#ff7765` sobre tinta **7,06:1**; `--deep` sobre crema **6,38:1** (y crema sobre `--deep` **6,38:1**); `--red` sobre crema **3,11:1** (solo texto grande/gráficos; **no** para texto normal sobre crema); tinta sobre `--red` **5,42:1** (botón rojo con texto negro: válido; con texto crema, 3,11:1: **no** válido para texto pequeño); `#365749` con texto `#fff3df` **7,31:1**; `--line #51443a` sobre tinta **1,96:1** (suficiente como divisor decorativo; **no** para bordes de controles: usar ≥ 3:1). Ajustes, si se aprobaran: usar `--deep` para texto rojo sobre crema y mantener texto **tinta** sobre el botón `--red` (como ya hace el hero).

## 3. Jerarquía tipográfica
Familias: Shojumaru (display) · Chakra Petch 700 (controles/totales) · cuerpo a decidir (D7). Roles (escala con `clamp`, base 1rem):
| Rol | Familia | Tamaño | Notas |
|---|---|---|---|
| Display XL (h1 hero) | Shojumaru | `clamp(2.4rem, 7vw, 5rem)` | `text-wrap: balance`; una palabra clave en `--red` |
| Display L (h2 de sección) | Shojumaru | `clamp(1.8rem, 4vw, 3rem)` | un solo valor compartido |
| Display M (h3 de tarjeta/categoría) | Shojumaru | `clamp(1.25rem, 2.5vw, 1.6rem)` | |
| Eyebrow | Chakra Petch/cuerpo 700 | 0.8125rem, tracking .12em, mayúsculas | con raya |
| Cuerpo | cuerpo | 1rem–1.0625rem / 1.5–1.6 | 45–75ch; `text-wrap: pretty` |
| Etiqueta/control | Chakra Petch 700 | 1rem (≥ 16 px en inputs) | botones y chips |
| Precio / total | Chakra Petch 700 o cuerpo 700 | 1–1.25rem, `tabular-nums` | `--deep` sobre crema |
| Meta/nota | cuerpo | 0.875rem | mínimo 14 px |

## 4. Espaciado, radios, sombras, responsive
- **Espaciado:** escala de 4 px (4, 8, 12, 16, 24, 32, 48, 64, 96) con tokens `--s-1…--s-9`; reemplaza valores sueltos; márgenes laterales de contenedor `clamp(16px, 5vw, 56px)` (hoy 112 px fijos que dejan 278 px útiles a 390).
- **Radios:** controles 8 px (existente), tarjetas 12 px, ticket 16 px (existente), chips/píldoras 999 px, sello circular 50 %. Sin otros valores.
- **Sombras:** (a) sombra dura del sello `3px 5px 0` (existente, rasgo de marca); (b) sombra suave del ticket; (c) ninguna más. No se añaden brillos/vidrio.
- **Breakpoints:** hoy 365/520/700/780/960 px + 24/30/42/48/56 rem. Propuesta: 3 tokens (`--bp-sm 30rem`, `--bp-md 48rem`, `--bp-lg 64rem`) y mínimos de prueba 320/390/768/1440.

## 5. Componentes del sistema
| Componente | Especificación |
|---|---|
| **Botón principal** | Relleno `--red`, texto **tinta**, 44 px, `--ease-out` 140 ms, `:active scale(.97)`, foco con anillo 3 px `--cream`/`--deep` según fondo |
| **Botón secundario** | Contorno 1.5 px crema sobre negro (o `--deep` sobre crema), mismo tamaño |
| **Botón externo (WhatsApp)** | Relleno `--action-ext` (verde), texto crema; **único verde del sitio** |
| **Enlace de texto** | Subrayado que se dibuja (existente), 44 px de área táctil en móvil |
| **Chips seleccionables** | 44 px de alto, radio 999, borde `--paper-line`; seleccionado: relleno `--deep`, texto crema; rol `radiogroup`; ≤ 4 por fila; a 320 px en rejilla 2×2 (ver `PROPUESTA_MENU_FINAL.md`) |
| **Control de cantidad** | `[ − ] N [ + ]`: 44×44 por botón, `N` centrado en Chakra Petch, `tabular-nums`; `aria-live` para el cambio |
| **Tarjetas** | Foto con razón 4:3, radio 12 px, nombre + precio en una línea, sin sombra; hover (solo con puntero fino): foto 1,02–1,03 |
| **Ticket** | Papel `--ticket`, borde superior/inferior tipo ticket (borde dentado SVG propio), total en Chakra Petch |
| **Selectores** | `select` nativo solo cuando hay > 4 opciones; `color-scheme: light` dentro del ticket |
| **Radios (sucursal)** | Anillo vacío/anillo+punto con tokens (UX-02) |
| **Iconografía** | Solo iconos **genéricos de interfaz** (menú, cerrar, flecha, carrito) dibujados como SVG propios de trazo 1.5–2 px; **no se dibujan logos de marcas**; no se añaden librerías |
| **Texturas** | Riel de bambú (`bamboo-wall.svg`/`bamboo.jpg`, ya existentes), grano oscuro **muy sutil** (SVG `feTurbulence`, opacidad ≤ 4 %, estático) y vapor; nada de gradientes decorativos nuevos |
| **Fotografía** | Reales; razón 4:3 en tarjetas y 16:10 en hero; sin filtros que alteren el color del plato; sello 餃 (círculo rojo con trazo crema) cuando no hay foto (22 de 39 platillos no tienen) |
| **Estados** | hover (solo `(hover:hover)`), `:focus-visible` (un único anillo), `:active` (scale .97), `disabled` (opacidad .5 + texto; nunca solo color), error (borde `--deep` + texto + icono) |
| **Animaciones** | Tokens de movimiento: `--ease-out`, `--ease-in-out`, `--ease-drawer`; duraciones 120/160/200/300 ms; todo bajo `prefers-reduced-motion` |

## 6. Criterios de aceptación del sistema
- ≤ 40 hex literales sin justificar y cero `rgb()` sueltos; diferencia visual imperceptible entre capturas antes/después.
- Un solo foco, tres botones, un lenguaje de selección (chips/radios), una escala tipográfica.
- Contraste: texto normal ≥ 4,5:1; texto grande y controles ≥ 3:1 (WCAG 1.4.3 / 1.4.11).
- Rojo y negro dominantes en capturas a 8 resoluciones.
