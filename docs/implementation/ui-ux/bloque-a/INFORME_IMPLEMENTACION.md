# Bloque A — Informe de implementación (P1)

Fecha: 2026-12-04 · Alcance: **A1** cabecera del menú a 320 px (UX-01) y **A2** vaporera Combined V1 + V3 (MOT-01, FLOW-01). Nada más: no se tocó la home, ni chips/cantidades/vista previa, ni `useOrder.ts`, `catalog.json`, `dist/`, `.openai/`, tipografía, paleta ni dependencias. **Sin Git y sin copias de seguridad** (decisión del usuario). Estado del bloque: **PASS** (con una desviación menor documentada: carta operable a 477 ms frente al objetivo de ≈ 450 ms).

## 1. Decisiones aplicadas
Home C y menú B aprobados (no implementados en este bloque) · V1 + V3 aprobada · rojo y negro obligatorios · crema complementaria · cuerpo en Arial (sin cambios) · Shojumaru y Chakra Petch conservados · sello 餃 para platillos sin foto **no aprobado** (no se añadió) · copia local **no** autorizada · Git pospuesto · tercera sucursal pendiente.

## 2. Archivos modificados
| Archivo | Cambio | Por qué |
|---|---|---|
| `src/features/menu/menu.css` | `.storefront .nav .header-order`: `white-space: nowrap; flex: none`. Nuevo `.menu-info-icon`. Bloque `@media (max-width: 26rem)` (cabecera compacta: gaps 6 px, wordmark `.8rem`, paddings y fuentes `.86rem`). Bloque `@media (max-width: 23.75rem)` ("Información" pasa a icono con el texto como nombre accesible). Sustituye el bloque anterior `@media (max-width: 24rem)`. | A1: quitar el desborde a 320 px sin ocultar contenido ni usar `overflow-x: hidden` |
| `src/pages/MenuPage.vue` | `<summary>`: icono `aria-hidden` + `<span class="menu-info-label">Información</span>`. `opened` inicial = hash válido **o** escena ya vista (`sceneSeen()`). Imports de `sections` y `sceneState`. | A1 (icono con nombre accesible) y A2/V3 (apertura directa) |
| `src/features/menu/SteamerBook.vue` | Reescrito el script y envuelta la plantilla en `.menu-book-stage`: secuencia V1 con temporizadores (120/200/450/480/900 ms), `skip()` por toque, botón "Ir directo a la carta", estado `instant`, `watch(opened)` para aperturas externas, *watchdog* de `scene-lock`, limpieza de temporizadores y del listener. **El código de arrastre táctil no cambió.** | A2 |
| `src/features/menu/steamer.css` | Velo 250/300 ms (`--ease-out`); transiciones de rótulo/indicación 400/300 ms (`--ease-out`, sin `ease-in`); `lid-off` y `hand-reach` de 1,65 s a 0,7 s con easing por tramo; `menu-in`/`head-in` de 650/800 ms a 200/240 ms; modo `.instant` (sin cubierta, sin animaciones); `.menu-book-stage`; `.scene-skip` y su botón (contorno, 44 px, foco, `:active`, hover solo con puntero fino). | A2 |
| **`src/features/menu/sceneState.ts` (nuevo)** | `sceneSeen()` / `markSceneSeen()` con `sessionStorage` (clave `dumplings-tap-scene-v1`), respaldo en memoria y, si el almacenamiento falla, `navigation.type` (`reload`/`back_forward`). | A2/V3. **Independiente de las claves del pedido** (`dumplings-tap-order-v1*`) |

No modificados: `useOrder.ts`, `OrderSummary.vue`, `MenuCatalog.vue`, `MenuBanner.vue`, `DishRow.vue`, `catalog.json`, `branches.ts`, `steam.ts`, `site.css`, `package.json`.

## 3. A1 — Cabecera
- **Causa medida:** ancho de contenido 335 px a 320 px; "Información" a 241–335 px y "Mi pedido N" partido en dos líneas (70×56; a 390 px 101×62).
- **Solución:** (1) "Mi pedido N" siempre en una línea; (2) por debajo de 416 px se compactan gaps, wordmark y paddings; (3) por debajo de 380 px "Información" cede su espacio a un icono de menú de 44×44 cuyo texto sigue en el DOM (visualmente oculto) como nombre accesible; (4) sin ocultar contenido ni enmascarar el desborde.
- **Se conserva:** logo y wordmark, contador (`count-pop`), colores (tinta `#201714`, crema `#ffddc0`), menú desplegable con 4 enlaces de 44 px, foco/hover/active existentes, altura de cabecera 64 px.
- **Punto de corte medido, no supuesto:** el prototipo mostró que con "Mi pedido" en una línea el icono debía llegar hasta ≈ 378 px; se fijó en 380 px (23,75 rem) y se verificó 374–383 px uno a uno.

## 4. A2 — Vaporera V1 + V3
**Primera entrada de la sesión:** cubierta con la indicación "Toca o desliza hacia abajo" y botón visible **"Ir directo a la carta"**. Tocar (o Enter, o arrastrar ≥ 72 px) lanza la escena: tapa y mano (0–280 ms `--ease-out`, 280–700 ms `--ease-in-out`), ráfaga de vapor a 120 ms, velo 200–450 ms, **carta revelada y operable a ≈ 450 ms bajo el velo**, velo se disipa 480–780 ms, fin ≈ 900 ms. Un toque durante la escena la termina (`skip()`).
**Entradas posteriores (misma pestaña):** recarga, regreso desde la home, navegación a `menu.html`: la carta abre directa (sin cubierta, sin animación). Un hash válido (`#dumplings`…`#promos`, `#pedido`) también abre directo; un hash inexistente se ignora (se ve la cubierta).
**Sesión:** `sessionStorage` es por pestaña: un QR abierto en una pestaña nueva es una sesión nueva y mostrará la escena una vez. Una nueva pestaña del mismo navegador **no** hereda el estado (verificado).
**Independencia del pedido:** la marca de escena y el pedido usan claves distintas; vaciar el pedido no borra la marca (verificado: `store "[]"` con `flag "1"`). No se tocó `useOrder.ts`.
**Fallos de almacenamiento:** todo en `try/catch`; bandera en memoria; con `sessionStorage` bloqueado la carta funciona y una recarga abre directa por `navigation.type`.
**Movimiento reducido:** sin escena; carta operable a 14 ms; ninguna animación `transform` en ejecución.
**Accesibilidad:** orden de tabulación: enlace "Saltar" → logo → Mi pedido → Información → cubierta (anillo punteado propio) → "Ir directo a la carta"; Enter sobre cualquiera abre y el foco llega al `h1` "La carta."; con la cubierta oculta (modo directo) `focusCover()` envía el foco al `h1`.

## 5. Resultados (resumen; detalle en los otros informes)
| Objetivo | Resultado |
|---|---|
| Sin desborde a 320 px | **PASS** (335 → 320; barrido 320–440 px sin desbordes) |
| Controles esenciales visibles y operables | **PASS** |
| Escena total ≈ 900 ms | **PASS**: 792–825 ms (CPU ×4: 939 ms; CPU ×6: 1 153 ms) |
| Carta operable ≈ 450 ms | **PASS con matiz**: 477–478 ms (+27 ms por el cuadro y el `scrollIntoView`); CPU ×4: 560 ms; CPU ×6: 715 ms |
| Identidad de la vaporera | **PASS** (tapa, mano y vapor siguen; a 150 ms ya se ve la tapa levantándose) |
| Omitir | **PASS** (toque durante la escena y botón visible) |
| No repetir en la sesión; pedido intacto | **PASS** |
| Movimiento reducido, teclado, almacenamiento bloqueado, pulsaciones repetidas | **PASS** |
| Errores de consola / solicitudes fallidas | **0 / 0** en todos los contextos |
| `vue-tsc --noEmit` y compilación | **PASS** (compilación a directorio temporal; `dist/` intacto) |

## 6. Desviaciones, riesgos y limitaciones
- **Operable 477 ms (objetivo ≈ 450):** 450 ms es el temporizador del intercambio; el resto es cuadro de render y desplazamiento al banner. Bajo CPU ×4/×6 sube a 560/715 ms porque los temporizadores corren en el hilo principal.
- **Compromiso visual:** el velo crema empieza a cubrir a los 200 ms, así que la salida de la tapa se ve parcialmente "velada" (a 150 ms se ve nítida; a 300 ms ya es un fantasma). Es la consecuencia de revelar la carta a 450 ms; la alternativa (velo más tarde) retrasaría la carta.
- **Conducta nueva:** en modo directo la cubierta no se muestra (`display: none`) y la página empieza en el banner. **No se verificó** si el navegador restaura la posición de scroll tras una recarga profunda.
- **Hash `#pedido` + escena y bfcache:** probados solo los casos descritos.
- **Solo Chromium, sin dispositivo físico:** el gesto táctil se probó con eventos táctiles sintetizados por CDP (arrastre de 110 px abre; 40 px vuelve; toque abre); no hay prueba en iOS/Safari ni en un teléfono real; la fluidez en gama baja no está medida con un perfil de GPU.
- **El primer "+ Agregar" a 320×568** queda bajo el pliegue (preexistente, banner alto: UX-05, Bloque C); para esa resolución se midió la operabilidad con el índice de categorías (477 ms).
- **Hooks de Impeccable:** las 5 ediciones de UI pasaron sin hallazgos deterministas; el detector manual da los **mismos 3 `bounce-easing` preexistentes** (`steamer.css`, líneas 247, 251 y 415; antes 204, 208, 341: solo cambió su número de línea). No se suprimió ninguna advertencia ni se amplió el alcance.

## 7. Reversión manual (sin Git ni copias)
Restaurar escribiendo de nuevo los valores originales de cada archivo.
**`src/pages/MenuPage.vue`:** volver a `<summary ref="infoTrigger">Información</summary>`; volver a `const opened = ref(Boolean(location.hash))` (borrar las líneas `hashId`, `validHash`, su comentario y los imports de `sections` y `sceneSeen`).
**`src/features/menu/menu.css`:** en `.storefront .nav .header-order` borrar `white-space: nowrap; flex: none` y su comentario (dejar `font-size: .93rem` sin `;` final). Al final del archivo, borrar desde `.menu-info-icon {` hasta el final y dejar:
```css
@media (max-width: 24rem) {
  .storefront .nav .header-order,
  .menu-info summary {
    padding-inline: 4px;
    font-size: .8rem;
  }
}
```
**`src/features/menu/steamer.css`:** (1) velo: `transition: opacity .85s ease-out, visibility 0s .85s` y `.steam-veil.on { … transition: opacity .76s cubic-bezier(.42, 0, .32, 1) }`; borrar los bloques `.storefront .menu-book.instant > summary`, `.menu-book-stage`, `.scene-skip` y `.scene-skip-button`(+`:focus-visible`). (2) rótulos: `transition: translate .65s cubic-bezier(.32, .04, .24, 1), opacity .56s ease-in;` y `transition-delay: .06s`; borrar `.scene-skip-button` (transition, `:active`, `:hover`) del bloque `no-preference`. (3) `animation: lid-off 1.65s cubic-bezier(.45, 0, .2, 1) both` y `animation: hand-reach 1.65s ease-out both`; `menu-in .65s .12s cubic-bezier(.2, .8, .2, 1) both` y `head-in .8s cubic-bezier(.2, .8, .2, 1) both`; borrar el bloque `.menu-book.instant …{animation:none}`. (4) keyframes originales:
```css
@keyframes lid-off {
  0%, 17% { transform: translateY(calc(var(--opening-p, 0) * -24%)) rotate(calc(var(--opening-p, 0) * -6deg)) }
  46% { transform: translateY(-39%) rotate(-4deg) }
  58% { transform: translateY(-46%) rotate(-5deg); opacity: 1 }
  100% { transform: translate(62%, -140%) rotate(16deg) scale(.88); opacity: 0 }
}
@keyframes hand-reach {
  0% { transform: translate(max(0%, calc(58% - var(--opening-p, 0) * 105%)), min(0%, calc(var(--opening-p, 0) * 50% - 27%))); opacity: clamp(0, calc(var(--opening-p, 0) * 4), 1) }
  9% { opacity: 1 }
  17%, 100% { transform: none; opacity: 1 }
}
@keyframes menu-in { from { opacity: 0; transform: translateY(12px) } }
@keyframes head-in { from { opacity: 0; transform: translateY(10px) } }
```
**`src/features/menu/sceneState.ts`:** borrar el archivo.
**`src/features/menu/SteamerBook.vue`:** restaurar (el arrastre —`startDrag`, `moveDrag`, `resetDrag`, `endDrag`, `dragging`, `progress`, `openingProgress`— se conserva tal cual):
- Imports: sin `markSceneSeen`. Sin `instant`, `opening`; `const revealed = ref(false)`.
- `focusCover() { cover.value?.focus() }`.
- `touchCover(event) { if (!moved || event.detail === 0) openMenu() }`.
- `later(ms, run) { timers.push(setTimeout(run, ms)) }` y `openMenu()` original:
```ts
function openMenu() {
  if (opened.value) return
  openingProgress.value = progress.value
  opened.value = true
  cover.value?.focus({ preventScroll: true })
  const reveal = () => {
    document.documentElement.classList.remove('scene-lock')
    revealed.value = true
    if (location.hash === '#pedido' && document.activeElement !== cover.value) return
    emit('reveal')
  }
  if (reduced.matches) { reveal(); return }
  document.documentElement.classList.add('scene-lock')
  later(680, () => steam?.burst(23))
  later(1550, () => { veiled.value = true })
  later(2380, reveal)
  later(2470, () => { veiled.value = false })
}
```
- `watch(opened, open => steam?.set(open ? 'open' : 'idle'))`; `onMounted` sin la rama `instant`; `onUnmounted` sin el `removeEventListener`.
- Plantilla: raíz `<details class="menu-book" :open="opened" :class="{ dragging, revealed }" :style="…">` (sin `.menu-book-stage`, sin `instant`, sin `.scene-skip`).
Tras revertir, `vue-tsc --noEmit` debe pasar. El `dist/` actual nunca se tocó, por lo que sigue siendo la versión de producción previa.
