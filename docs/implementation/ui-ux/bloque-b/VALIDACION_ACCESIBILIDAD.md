# Bloque B — Validación de accesibilidad

Referencia: WCAG 2.2 AA. **Esto no es una declaración de conformidad**: son comprobaciones puntuales (mediciones por calculado, pruebas con Playwright en Chromium y revisión visual) sin lector de pantalla, sin dispositivo físico y sin auditoría manual completa. Se distingue lo obligatorio (criterios) de lo recomendado (buenas prácticas).

## 1. Incumplimientos comprobados y su resolución
| Criterio | Hallazgo | Evidencia previa | Estado |
|---|---|---|---|
| **2.2.2 Pausar, detener, ocultar (A)** | UX-04 | El carrusel avanzaba solo (1/3→2/3→3/3 en 11 s), no se pausaba con el puntero, no tenía botón de pausa y seguía rotando con `prefers-reduced-motion` | **Resuelto**: sin avance automático; 11 s sin cambios (`["1 / 3 · Dumplings mixtos"]`); con reduced-motion no rota |
| **3.3.1 Identificación de errores (A)** y 4.1.3 Mensajes de estado (AA) | UX-06 | Solo burbuja nativa efímera; sin mensaje persistente | **Mejorado**: `role="alert"` con texto + icono, `aria-describedby`; visible a 320–1920 px |
| **1.4.4 Cambio de tamaño del texto (AA)** (interpretación) | A11Y-02 | Con la fuente predeterminada del navegador al 200 %: `scrollWidth` 511/390 y 486/390 en home y menú; títulos recortados; palabras partidas | **Resuelto** en el procedimiento de prueba (ver §3). El zoom del navegador 200/400 % ya estaba limpio |
| 1.4.1 Uso del color | UX-02/UX-06 | Estado "sin marcar" ≈ "marcado"; error solo en rojo | **Resuelto**: forma distinta (anillo vacío / anillo + punto) y error con icono + texto |

## 2. Buenas prácticas (no incumplimientos AA)
| Tema | Antes | Después |
|---|---|---|
| Objetivos táctiles (2.5.8 exige 24 px; excepción de espaciado ya cumplida en Etapa 3) | Home a 390 px: 11 controles < 44 px (`Menú` 36×42, enlaces de footer 23 px de alto…) | **0 controles < 44 px** en home a 390, 768 y 1440 px; botón Agregar 116×44; tarjetas de sucursal, controles de cantidad y checkout ≥ 44 px |
| Foco visible (2.4.7 AA) | Anillos de 2–3 px y `outline: auto` mezclados | 3 px unificado en los controles del alcance (ver tabla) |
| Contraste de texto sobre foto (1.4.3) | Nota del banner p5 = 4,45–4,56 (límite 4,5) | p5 = 5,80–8,11; 22 muestras, 0 fallos |

### Anillos de foco (medidos con teclado)
| Control | Anillo | Offset |
|---|---|---|
| "Información" (cabecera) | 3 px sólido crema `#fff4df` | 2 px |
| Botones y enlace del banner | 3 px sólido `#fff6e5` | 3 px |
| Selector de opción (`select`) | 3 px sólido `--deep` `#a52e25` | 3 px |
| "+ Agregar" | 3 px sólido `--deep` | 3 px |
| Cantidad (−/+) del ticket | 3 px sólido `--deep` | 3 px |
| Tarjeta de sucursal (radio enfocado) | 3 px sólido `--deep` en la tarjeta (el `input` no dibuja el suyo) | 2 px |
| "Continuar en WhatsApp" | 3 px sólido `--deep` | 3 px |
Los enlaces globales (`a:focus-visible`: 3 px `currentColor`) y el anillo punteado de la cubierta no se cambiaron.

## 3. Contrastes (cálculo con los colores reales del CSS)
| Par | Razón | Uso / criterio |
|---|---|---|
| Anillo del radio sin marcar `#674a39` sobre `#fffdf7` | 7,89:1 | 1.4.11 (≥ 3) |
| Anillo/punto marcado `--deep` sobre `#fffdf7` | 6,84:1 | 1.4.11 |
| Anillo marcado sobre tarjeta seleccionada `#f6e4d1` | 5,61:1 | 1.4.11 |
| Anillo de foco `--deep` sobre ticket `#fff8ed` | 6,60:1 | 2.4.7 / 1.4.11 |
| Texto "Agregar" `--deep` sobre carta `#f6ecd9` / `#fff8eb` | 5,94:1 / 6,59:1 | 1.4.3 |
| Crema `#fff4df` sobre `--deep` (Agregar relleno, icono "!") | 6,38:1 | 1.4.3 |
| Texto del error `#782a20` sobre `#f6e4d1` | 7,88:1 | 1.4.3 |
| Borde del error `--deep` sobre `#f6e4d1` | 5,61:1 | 1.4.11 |
| Foco crema `#fff4df` sobre cabecera `#201714` | 16,13:1 | 2.4.7 |
Nota: `--red #ef594b` **no se usa** para texto sobre crema (3,11:1); se usó `--deep`. No se cambió ningún valor de marca.
Texto sobre fotos (banner, 3 diapositivas × 390/1440 px, método: se oculta el texto, se captura el fondo real y se calcula el contraste por píxel): 22 muestras, 0 fallos con el criterio de percentil 5 (métrica propia de peor caso, no el método normativo).

## 4. Procedimiento de texto ampliado (A11Y-02)
| Modo | Procedimiento | Antes | Después |
|---|---|---|---|
| **Fuente predeterminada al 200 %** | CDP `Page.setFontSizes` (estándar 32 px), 390 y 320 px; home, cubierta, carta abierta, filas de platillos y ticket | home 511/390 y 511/320; menú 486/390 y 486/320 (cabecera, banner) | **390/390 y 320/320 en las 10 combinaciones**, sin elementos fuera del viewport ni títulos con `scrollWidth > clientWidth` |
| **Zoom del navegador 200 %** | Contexto 640×360 con `deviceScaleFactor 2` (equivale a 200 % desde 1280) | sin desborde | sin desborde (home, cubierta, carta, filas, ticket) |
| **Zoom del navegador 400 %** | Contexto 320×200 con `deviceScaleFactor 4` | sin desborde | sin desborde |
Capturas: `screenshots/before/fontsize200_*` y `screenshots/after/fontsize200_*`; revisadas a ojo: home 390, cubierta 320, filas 390 y ticket 320 (antes y después). No se enmascaró nada con `overflow-x: hidden`.

## 5. Teclado y semántica
| Comprobación | Resultado |
|---|---|
| Radios por teclado (flecha abajo/arriba, Espacio) | Funciona: el grupo nativo cambia la selección y el anillo sigue al foco (3 px en la tarjeta) |
| Intento de envío sin sucursal | El foco pasa al primer radio; el mensaje se anuncia (`role="alert"`) y el radio queda `aria-describedby="pickup-error"`; al elegir, ambos desaparecen |
| Orden de tabulación del ticket | Sin cambios; la tarjeta de sucursal conserva su orden |
| Carrusel por teclado | Foco en "Siguiente destacado" + Enter cambia la diapositiva; `role="group"` con nombre "Controles de destacados"; `aria-live="polite"` |
| Cabecera "Información" | Icono de menú (< 380 px) con nombre accesible "Información"; anillo visible (Bloque A, sin regresión) |
| Hover/active/focus de "Agregar" | hover relleno (solo puntero fino), `:active` `scale(.97)`, foco 3 px; con reduced-motion la transición es `0s` |

## 6. Pendiente / no probado
Lector de pantalla (NVDA, VoiceOver, TalkBack); dispositivo físico; modo de contraste forzado; zoom del navegador real (se emuló con métricas de dispositivo); tamaño de fuente del sistema en Android/iOS; criterios WCAG fuera de este alcance (p. ej. subtítulos del video, 1.2.x). **No se declara cumplimiento completo de WCAG 2.2 AA.**
