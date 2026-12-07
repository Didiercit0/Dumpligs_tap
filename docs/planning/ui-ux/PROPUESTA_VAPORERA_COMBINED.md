# Vaporera interactiva — propuesta definitiva Combined (V1 + V3)

Decisión aprobada: **V1** (apertura rápida y omitible) **+ V3** (animación solo en la primera entrada de cada sesión). La vaporera **no se elimina**: sigue siendo la puerta de la carta y el rasgo más distintivo de Dumplings Tap (la referencia más cercana que verifiqué, Din Tai Fung, muestra que el recurso de la vaporera funciona como marca). Skills aplicadas: `emil-design-eng` (¿anima?→propósito→curva→duración, `--ease-out`/`--ease-in-out`, nunca `ease-in`, un menú usado a diario no espera 2,5 s), `choreograph` (una entrada por contenedor; elementos en paralelo, no en cola; salida más rápida que entrada; interrumpible), `mobile-native` (`touch-action`, `overscroll`, sin `:hover` en táctil) y `animation-performance` (solo `transform`/`opacity`). **Nada de esto está implementado.** Los tiempos son **objetivos de diseño, no resultados medidos**.

## 1. Punto de partida medido (línea base)
Del toque a "carta utilizable": **2 467 ms** (2 559 ms con Slow 4G y CPU ×4). Código: `SteamerBook.vue` `openMenu()` activa `scene-lock` y programa `steam.burst` a 680 ms, velo a 1 550 ms, `reveal` a **2 380 ms**, fin del velo a 2 470 ms; CSS: `lid-off 1.65s`, `hand-reach 1.65s`, velo `.76s/.85s`, después `menu-in .65s` y `head-in .8s`. Con `prefers-reduced-motion` queda utilizable a **76 ms**. En una recarga con pedido guardado la carta vuelve a cerrarse (FLOW-01).

## 2. Primera entrada de la sesión (V1)
### 2.1 Qué ve y qué hace el cliente
1. Aparece la **cubierta**: vaporera sobre fondo negro con luz cálida, vapor en reposo, rótulo "Recién salido del vapor" con sello 餃子 y la indicación "Toca o desliza hacia abajo".
2. **Dos caminos visibles** (ambos accesibles por teclado):
   - **Tocar la vaporera** (o deslizar hacia abajo, o Enter/Espacio) → escena corta V1 (≈ 900 ms).
   - **"Ir directo a la carta"** — botón secundario de contorno crema, 44 px, bajo la indicación → sin animación (0 ms de escena).
3. Durante la escena, **cualquier toque o tecla la termina** (omitir).

### 2.2 Secuencia (tiempos desde el toque, objetivo)
| t (ms) | Evento | Elemento | Movimiento | Propiedades | Easing |
|---|---|---|---|---|---|
| 0 | Disparo | estado `opening`; `details[open]`; `scene-lock` activo | — | clase/atributo | — |
| 0–280 | La tapa se levanta | `.st-lid` | `translateY(0 → -39%)`, `rotate(0 → -4deg)` | `transform` | `--ease-out` |
| 120 | Ráfaga de vapor | canvas | `steam.burst(23)` (como hoy, adelantado de 680 a 120 ms) | canvas | — |
| 200–450 | Velo cálido sube | `.steam-veil` (fixed, `pointer-events: none`) | `opacity 0 → 1` | `opacity` | `--ease-out` |
| **450** | **Intercambio: la carta ya es operable** | `reveal()`: se libera `scene-lock`, scroll instantáneo al banner, foco al `h1` | — | — | — |
| 450–700 | Velo se disipa | `.steam-veil` | `opacity 1 → 0` | `opacity` | `--ease-out` |
| 280–700 | La tapa se va | `.st-lid` | hasta `translate(62%,-140%) rotate(16deg) scale(.88)` y `opacity → 0` | `transform`, `opacity` | `--ease-in-out` |
| 450–900 | Rótulo y cue salen; vapor se apaga | `.scene-eyebrow`, `.touch-cue`, canvas | `translate` ±220 px (máx.) + `opacity → 0` | `transform`, `opacity` | `--ease-out` (no `ease-in`) |
| 900 | Fin | `revealed`; canvas pausado | — | — | — |
Notas de coreografía: **Lead** = tapa; **Support** = vapor y velo (en paralelo); **Decoración** = mano `.st-hand` (solo opacidad; en gesto táctil conserva `--p` 1:1); **Static** = carta, banner y encabezados (**sin** `menu-in`/`head-in`: una entrada por contenedor). El velo es crema porque simula vapor claro; es una transición breve y no sustituye el negro dominante de la marca.

### 2.3 Viabilidad técnica (evaluada, no probada)
- **Viable:** la carta ya está en el DOM dentro de `<details>`; basta con abrir antes y quitar `scene-lock` a 450 ms (`later(450, reveal)`); el velo ya tiene `pointer-events: none`, así que el contenido es tocable mientras se disipa.
- **Cambios necesarios (cuando se autorice):** reescribir los **keyframes `lid-off`/`hand-reach`**, expresados en porcentajes de 1,65 s, para una duración de 700 ms (no basta con acortar `animation-duration`: la meseta del 17 % al 58 % quedaría 120 ms); reprogramar los timers de `openMenu()`; añadir `skip()`; eliminar `menu-in`/`head-in` (o ≤ 150 ms).
- **Riesgos de viabilidad:** (a) 450 ms es **ajustado** si el teléfono es de gama baja (la tarea larga de 89 ms medida con CPU ×4 consumiría ~20 % de esa ventana); (b) el traspaso del arrastre táctil (`--p` → `--opening-p`) debe seguir continuo; (c) `scrollIntoView` instantáneo bajo el velo puede producir un salto visible si el velo no está opaco al 100 %: por eso el intercambio ocurre en el pico del velo (450 ms).
- **Veredicto:** los objetivos de **≈ 900 ms totales y 450 ms hasta operable son plausibles**, pero **deben medirse** (script de la Etapa 2) y, si en un teléfono real no se cumplen, la escala es 1,2–1,4× (≈ 1 100–1 250 ms totales, carta operable a ≈ 550–600 ms) sin romper el diseño.

### 2.4 Omitir (accesibilidad y control)
- **Omitir durante la escena:** `pointerdown`/`keydown` en la cubierta o en el velo llama a `skip()`: termina las animaciones CSS con `getAnimations().forEach(a => a.finish())`, detiene el canvas, libera `scene-lock`, y deja la carta en su estado final (mismo estado que sin animación).
- **"Ir directo a la carta":** acción primaria alternativa sin escena; texto visible (no solo icono); orden de tabulación: cubierta → "Ir directo a la carta".
- **Teclado:** Enter/Espacio sobre la cubierta abre con escena corta; sobre "Ir directo a la carta" abre sin escena. Al terminar, el foco va al `h1` "La carta." (como hoy).

## 3. Entradas posteriores en la misma sesión (V3)
### 3.1 Qué cuenta como "sesión"
Una pestaña/ventana del navegador (el ciclo de vida de `sessionStorage`). Un QR escaneado en una pestaña nueva es sesión nueva (verá la escena una vez); recargar, volver de WhatsApp en la misma pestaña, o navegar entre `index.html` y `menu.html` **no repite la escena**. (Alternativa a decidir, D-V1: `localStorage` con caducidad de ~2–12 h para no repetirla al volver a escanear el mismo día.)

### 3.2 Mecanismo propuesto (sin implementar)
- Clave **propia y separada**: `dumplings-tap-scene-v1` = `"1"` en `sessionStorage`. **No** reutiliza ni toca las claves del pedido (`dumplings-tap-order-v1`, `…-instructions`, `…-pickup`), de modo que **limpiar el pedido (al llegar a 0) no borra el estado de la animación** y viceversa. Son dos conceptos distintos: *qué ya vio el cliente* y *qué eligió*.
- Se escribe **al iniciar** la escena o al omitirla (así una recarga a mitad de animación cuenta como vista).
- Lectura/escritura siempre dentro de `try/catch`.

### 3.3 Tabla de decisión de entrada
| Caso | Escena | Estado inicial de la carta | Notas |
|---|---|---|---|
| Primer QR de la sesión (`menu.html`) | **V1 (≈ 900 ms)** u "Ir directo" | Cubierta → carta | Caso principal |
| Mismo QR, misma pestaña (recarga) | No | Carta abierta (fundido ≤ 160 ms) | Resuelve FLOW-01; usa `navigation.type === 'reload'` además de la marca |
| Regreso de WhatsApp (atrás / bfcache) | No | Carta abierta en su posición | Pedido intacto (sessionStorage) |
| Enlace "Mi pedido" / `#pedido` | No | Abre y va al ticket | Ya hay hash |
| Desde la home: `menu.html#dumplings`, `#ramen`, `#paquetes` | **No** (intención explícita) | Carta abierta en esa categoría, foco al h2 | Marca la sesión como "vista" |
| Pedido guardado pero sin marca de escena | No | Carta abierta | Hay intención de pedir |
| `prefers-reduced-motion: reduce` | No (solo fundido ≤ 100 ms) | Carta | Hoy 76 ms: no empeorar |
| Almacenamiento bloqueado o con error | V1 corta y omitible; **bandera en memoria** para no repetirla durante la vida de la página | Carta | `navigation.type` sigue evitando repetirla en recargas |
| Modo ahorro de datos (`saveData`) o dispositivo de baja gama (heurística opcional) | Sin escena ni canvas | Carta | Heurísticas best-effort; no se confía en ellas como única vía |
| Hash inexistente | Se ignora el hash | Carta, primera categoría | — |

## 4. Accesibilidad y robustez
| Tema | Comportamiento |
|---|---|
| **`prefers-reduced-motion`** | Sin tapa, vapor ni velo; la carta aparece con **fundido de opacidad ≤ 100 ms**; el botón "Ir directo" sigue visible. El canvas no se crea (como hoy). |
| **Teclado** | Orden: enlace "Saltar a la carta" → logo → Mi pedido → Información → cubierta → "Ir directo a la carta". Anillo de foco propio de la cubierta (existente, punteado) y estándar en el botón. |
| **Lectores de pantalla** | Los elementos de escena son `aria-hidden`; el nombre accesible de la cubierta ("Abrir la carta de Dumplings Tap") se mantiene; al abrir, el foco al `h1` anuncia "La carta." Sin dependencia de la animación para acceder al contenido. |
| **QR directo** | Entra por la cubierta y puede omitirse; no requiere interacción previa ni cookies. |
| **Acceso directo a categoría** | Sin escena; carta posicionada con el offset correcto (cabecera + índice); foco al encabezado de categoría. |
| **Dispositivos lentos** | Si se mide jank en un teléfono real: reducir `burst` (23 → 12 puffs), saltar canvas, o escena sin velo. |
| **Fallo del almacenamiento** | `try/catch`; bandera en memoria; la carta **siempre** es accesible aunque no se ejecute ninguna animación (si la API `getAnimations` falta, `skip()` usa un temporizador y una clase final). |
| **Sin animación posible** | `details` nativo: la carta se abre con el control del navegador. |

## 5. Estados
```
 idle ──tap/Enter/drag≥72px──▶ opening ──450 ms──▶ operable ──900 ms──▶ revealed
  │                               │ (tap/tecla)         │
  │                               └──────skip()─────────┘──▶ revealed (instantáneo)
  └──"Ir directo a la carta"────────────────────────────────▶ revealed (0 ms)
 load con marca/hash/pedido/reload ────────────────────────▶ revealed (fundido ≤160 ms)
```

## 6. Interacción táctil
Se conserva el arrastre hacia abajo: progreso 1:1 con el dedo (`--p`, hasta 110 px), apertura al soltar si ≥ 72 px y `dy > 1.25·dx`; si no, la tapa regresa con transición `--ease-out` de 350 ms. `touch-action` en la cubierta debe permitir el desplazamiento horizontal y capturar el vertical solo durante el gesto; sin `:hover` pegado (todas las reglas `hover` bajo `(hover:hover) and (pointer:fine)`). Tras abrir, `overscroll-behavior: contain` evita que el arrastre de la carta mueva el fondo.

## 7. Before / After (formato Emil)
| Before | After | Why |
|---|---|---|
| `later(2380, reveal)` con `scene-lock` (2 467 ms hasta operable) | `later(450, reveal)`; operable a ≈ 450 ms; total ≈ 900 ms | Un gesto que se repite a diario no puede costar 2,5 s |
| `lid-off 1.65s` con meseta (17 %→58 %) | Tapa 700 ms en dos tramos (`--ease-out` 280 ms + `--ease-in-out` 420 ms) | Se mantiene el gesto (levanta, queda un instante, se va) sin la espera |
| `steam.burst` a 680 ms; velo a 1 550 ms | Ráfaga a 120 ms; velo 200–450 ms | El vapor acompaña al gesto, no lo sigue |
| `menu-in .65s` + `head-in .8s` tras el reveal | Se eliminan (o ≤ 150 ms) | Una entrada por contenedor; el contenido operable no debe seguir apareciendo |
| Sin forma de omitir | Toque/tecla = `skip()`; botón visible "Ir directo a la carta" | Control del usuario; accesibilidad |
| La escena se repite en cada carga y recarga | Marca `dumplings-tap-scene-v1` en `sessionStorage` + `navigation.type` | V3: teatro solo la primera vez |
| `opacity .56s ease-in` en rótulo y cue | `--ease-out` | `ease-in` arranca lento |
| `steamer-drop 1.1s + .25s` (rebote 1,35) | ≈ 650 ms sin retraso, rebote reducido | La cubierta debe ser accionable antes |
| Recarga con pedido → carta cerrada | Carta abierta directa | FLOW-01 |

## 8. Manejo de errores
- Todo acceso a `sessionStorage` en `try/catch`; fallo ⇒ bandera en memoria + `navigation.type`.
- Si la animación falla o es interrumpida (cambio de pestaña, navegación): `visibilitychange` → `skip()`; el estado final siempre es "carta visible y sin `scene-lock`".
- Temporizadores limpiados en `onUnmounted` (ya ocurre) y al omitir.
- Nunca dejar `scene-lock` puesto: un *watchdog* de 1 500 ms libera el bloqueo si algo falló.

## 9. Criterios de aceptación
1. Carta operable (primer "+ Agregar" visible y tocable, sin `scene-lock`) en **≤ 600 ms** (objetivo 450) y escena completa ≤ **1 000 ms** (objetivo 900), en el equipo de pruebas **y verificado en un teléfono real**; si no se alcanza, se escala según §2.3 con tu aprobación.
2. Segunda carga de la sesión, recarga y regreso de WhatsApp: **sin escena**; el pedido y su sucursal se conservan.
3. `prefers-reduced-motion`: ≤ 100 ms, sin `transform` animado.
4. Se puede omitir por toque, teclado y botón visible; el foco llega al `h1` o al encabezado de categoría.
5. Con `sessionStorage` bloqueado: carta siempre accesible; sin errores en consola.
6. Sin regresiones: totales y mensaje de WhatsApp idénticos; sin CLS nuevo; solo `transform`/`opacity` animados; rojo y negro dominantes en capturas a 8 resoluciones.

## 10. Pruebas con Playwright (para la Etapa 4)
- Medición con el mismo script de la Etapa 2: tiempo a operable y total (normal; Slow 4G + CPU ×4), 5 repeticiones, mediana.
- Contextos nuevos para "primera entrada" (storage vacío) y mismo contexto para "posteriores"; recarga; `goBack`; `menu.html#ramen`; `#pedido`.
- `addInitScript` que haga lanzar excepciones a `sessionStorage` (almacenamiento bloqueado).
- `emulateMedia({ reducedMotion: 'reduce' })`; `document.getAnimations()` sin animaciones de `transform`.
- Teclado (Enter/Espacio, Tab hacia "Ir directo"), arrastre táctil emulado (≥ 72 px y < 72 px), captura a 320/390/768/1440, consola sin errores.
- Prueba en teléfono real (D10) con grabación a 0,25×.

## 11. Reversión
Cambios concentrados en `SteamerBook.vue`, `steamer.css`, `MenuPage.vue` (estado inicial) y `steam.ts` (si se baja la tasa): un commit por bloque funcional ⇒ `git revert` restaura la secuencia original íntegra. Mientras Git esté pospuesto (decisión actual), hacer **antes** una copia local de esos 4 archivos (ver `PLAN_RESPALDO_GIT.md`).

## 12. Decisiones que requiere esta propuesta
| # | Decisión | Recomendación |
|---|---|---|
| D-V1 | Alcance de "sesión": `sessionStorage` (por pestaña) o `localStorage` con caducidad (2–12 h) | `sessionStorage` (lo autorizado); considerar TTL si el dueño quiere evitar la escena al re-escanear |
| D-V2 | Texto y posición del botón "Ir directo a la carta" | "Ir directo a la carta", bajo la indicación, contorno crema |
| D-V3 | ¿Mantener el velo crema o usar un velo oscuro-cálido (más afín al negro)? | Probar ambos en un teléfono; por defecto crema (vapor claro) |
| D-V4 | Escalado si los 450/900 ms no se cumplen en dispositivo real | Escala 1,2–1,4× |
