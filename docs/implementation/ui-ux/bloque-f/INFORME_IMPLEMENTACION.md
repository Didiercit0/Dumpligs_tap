# Bloque F · Informe de implementación

Dumplings Tap · 6 de diciembre de 2026 · **PASS técnico en Chrome local**. La elección de tipografía de cuerpo queda pendiente de aprobación.

## Resultado

La portada bajó de 807 888 a 565 195 bytes transferidos. La carta por enlace directo bajó de 1 292 947 a 410 314 bytes, y la entrada con vaporera de 714 261 a 355 094. Con CPU ×4 la carta recibió una interacción en su primer botón a 484 ms de mediana, frente a 476 ms en la línea base.

La reducción procede de dimensionar imágenes, suprimir solicitudes de una escena oculta y cargar fotos secundarias cuando se necesitan. La portada conserva el diseño C y la carta el B. Se verificaron los colores y el funcionamiento de la vaporera, la mano, la tapa, el vapor y los dumplings. Se conservan los originales de la escena y la elección responsiva usa derivados del mismo material.

## Archivos

| Archivo o grupo | Cambio |
|---|---|
| `index.html` | Descubrimiento temprano de la foto del hero con preload responsivo. |
| `src/pages/HomePage.vue` | El mismo cálculo de tamaño del hero y activación de póster cerca de La casa. |
| `src/pages/HomeFeaturedDishes.vue` | `srcset` y tamaño de render de las fotos de destacados. |
| `src/features/menu/SteamerBook.vue` | `srcset` para las fotografías de la escena y omisión del grupo de gráficos y canvas cuando la carta entra directamente. Los tiempos de E y la escena animada se conservan. |
| `src/features/menu/MenuBanner.vue` | Carga por lámina visitada, conservando la fotografía anterior mientras llega la siguiente. |
| `src/features/menu/menu.css`, `src/features/menu/banner.css` | Reutilización de crema y papel, tres tokens de texto y ajuste responsive del banner y los chips con texto ampliado. |
| `public/assets/` | Seis WebP derivados, documentados junto a sus originales. |
| `docs/implementation/ui-ux/bloque-f/` | Nueve informes y capturas comparativas. |

## Skills y verificaciones

| Skill | Aplicación |
|---|---|
| design-taste-frontend | Evaluación del rol tipográfico y de la fotografía editorial sin sustituir la identidad. |
| impeccable | Carga de PRODUCT.md y DESIGN.md, revisión de valores CSS, jerarquía de tipografía y foco, y comprobación estática del tipo. |
| emil-design-eng y animation-performance | Mantener la respuesta de la carta, preservar la composición y tiempos de E y reducir el peso de los recursos que usa la escena. |
| fix-layout-shift | Cajas de banner y chips calculadas por espacio disponible con texto al 200 %. Comprobación geométrica y visual aparte del ancho del documento. |
| playwright-cli | Medianas y rangos de 60 cargas frías Before/After, capturas en ocho tamaños, densidad 2×, texto ampliado y flujo de pedido. Se midieron también dos configuraciones intermedias de prioridad de carga. |

`vue-tsc --noEmit` y ambas compilaciones temporales pasaron. Se compararon por SHA-256 71 archivos protegidos o de referencia, incluidos los recursos originales, `steamer.css`, `steam.ts`, la marca de sesión, el catálogo, la lógica de pedido, las configuraciones y la muestra tipográfica. Coincidieron todos. Se verificó la fecha de `dist/`. Se usaron los motores instalados y se conservaron las restricciones de scripts, hooks y dependencias.

## Pendientes y límites

El FCP de portada se midió en 228 → 308 ms a CPU normal y en 456 → 536 ms a ×4. El LCP y la carga total bajaron. La comparación está limitada a un perfil local de Chrome, sin datos de producción ni dispositivos reales. La confirmación comercial del video y la decisión entre Arial, Figtree y Zen Kaku Gothic New siguen pendientes. Se identificaron 25 activos candidatos a revisión, preservados en el sitio de archivos hasta autorización. El Bloque G queda pendiente.

- [Validación de rendimiento](VALIDACION_RENDIMIENTO.md)
- [Comparativa Before / After](COMPARATIVA_BEFORE_AFTER.md)
- [Inventario de recursos](INVENTARIO_RECURSOS.md)
- [Consistencia de tokens](CONSISTENCIA_TOKENS.md)
- [Revisión CSS](REVISION_CSS.md)
- [Decisión tipográfica pendiente](DECISION_TIPOGRAFICA_PENDIENTE.md)
- [Validación de regresiones](VALIDACION_REGRESIONES.md)
- [Reversión manual](REVERSION_MANUAL.md)
