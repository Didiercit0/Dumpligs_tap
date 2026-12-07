# Bloque E · Informe de implementación

Dumplings Tap · 6 de diciembre de 2026 · **PASS en Chrome local**.

## Resultado

El velo crema tarda más en entrar y se mantiene translúcido. La cesta y sus dumplings quedan a la vista durante el alzado de la tapa. La carta conserva la revelación a 450 ms programados. En la matriz de tamaños, el primer botón «Agregar» pudo recibir un toque entre 455 y 481 ms en CPU normal. La secuencia visual y las mediciones se registraron en un Chrome aislado, en el servidor local del puerto 5195.

Se conservan la dirección C de la portada, la carta B, la identidad rojo/negro/crema, las tipografías y las fotografías. Los tres WebP de la vaporera, `sceneState.ts`, `useOrder.ts`, `catalog.json` y `branches.ts` coinciden por SHA-256 antes y después.

## Archivos y decisiones

| Archivo | Cambio |
|---|---|
| `src/features/menu/SteamerBook.vue` | Velo a 320 ms, corte seguro al cambiar la preferencia de movimiento y etiqueta funcional al volver a enfocar la cubierta abierta. |
| `src/features/menu/steamer.css` | Velo .38 con fundidos 130/220 ms. Cubierta acotada al `summary` directo. Entrada más visible de la carta. Se conservan los rebotes de cesta y sombra y se retira el del contador. Fotos de catálogo estáticas durante el scroll. |
| `src/features/menu/steam.ts` | Lectura de geometría por grupo, limpieza en región y cancelación de RAF fuera de vista. Misma forma, tamaño, ritmo y cantidad de partículas. |
| `src/features/menu/menu.css`, `src/features/menu/DishRow.vue` | Cantidades inmediatas, respuesta del stepper consistente, sin escalado con reduce y retiro de la anulación redundante del disclosure. |
| `src/pages/MenuPage.vue` | Contador accesible sin animación retrasada y acceso directo por ancla instantáneo al cargar. |
| `src/pages/HomePage.vue`, `src/styles/home.css` | Hoja inmediata por teclado, fundido habitual por puntero, vapor del hero desmontable al cancelar y ajustes de escalas para reduce. |
| `src/styles/site.css` | Selectores de cubierta directos, revelado breve de secciones y prioridad de la pulsación del CTA. |

## Skills utilizadas

| Skill | Aportación |
|---|---|
| Emil Design Engineering | Presupuesto de movimiento según frecuencia, números del pedido inmediatos, presencia continua de la fotografía y tabla Before/After. |
| Animate, Choreograph y Review Animations | Curvas existentes, transición de una sola pasada y protagonismo de la mano y la tapa. Revisión del movimiento individual y del solapamiento de capas. |
| Animation Performance | Diagnóstico de lecturas geométricas repetidas y limpieza excesiva del canvas. Pruebas con limitación de CPU y observador de cambios de layout. El CLS de la apertura ya era 0 en estas muestras, así que no requirió una corrección específica de layout. |
| Impeccable | Contexto cargado desde PRODUCT.md y DESIGN.md con el motor local. Revisión de foco, estados y detector de rebotes en el CSS. |
| Design Taste Frontend | Prioridad de la fotografía y preservación de los momentos del hero y la galería. Las reglas genéricas incompatibles con la identidad no alteraron la composición. |
| Playwright CLI | Chrome aislado, ocho tamaños, secuencia de fotogramas, instrumentación de CPU, teclado, tacto y persistencia. |

Se usaron las skills en `.agents/skills/`. El detector de Impeccable fue manual. El live mode, los scripts adicionales de Taste y los hooks de Claude Code quedaron fuera de la ejecución.

## Pruebas y límites

`vue-tsc --noEmit` y Vite hacia TEMP completaron correctamente. Las pruebas son de Chrome de escritorio con tamaños, toque y CPU emulados. Google Maps usó respuestas simuladas y WhatsApp se validó hasta la vista previa. La estimación de coste por frame no equivale a consumo energético ni a una garantía en teléfonos físicos.

- [Inventario de animaciones](INVENTARIO_ANIMACIONES.md)
- [Comparativa Before / After](COMPARATIVA_BEFORE_AFTER.md)
- [Validación de la vaporera](VALIDACION_VAPORERA.md)
- [Rendimiento y tiempos](VALIDACION_RENDIMIENTO.md)
- [Validación de accesibilidad](VALIDACION_ACCESIBILIDAD.md)
- [Regresiones y tamaños](VALIDACION_REGRESIONES.md)
- [Reversión manual](REVERSION_MANUAL.md)
