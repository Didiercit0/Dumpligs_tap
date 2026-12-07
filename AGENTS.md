# Dumplings Tap

Doompligs es el directorio del sitio y de la carta digital de Dumplings Tap. La carta permite preparar un pedido para recoger en sucursal o recibir a domicilio y compartirlo por WhatsApp.

El [índice de documentación](docs/README.md) enlaza la guía de operación, las decisiones de diseño, las auditorías y los informes de cada bloque.

## Arquitectura

- Vue 3, TypeScript, Vite en modo multipágina y CSS propio. Los HTML de raíz son las entradas de la portada, la carta, las páginas legales y el 404. Cada entrada monta su página desde `src/entries/`.
- `src/pages/` reúne las páginas y sus componentes de composición. `src/features/menu/` contiene el catálogo, la vaporera, los controles de la carta y el pedido. `src/data/` contiene datos comerciales compartidos y `src/styles/` los estilos base y de portada. Los recursos públicos están en `public/`.
- Mantener un origen para precios, sucursales, totales y mensaje de WhatsApp. Usar los componentes y datos existentes. Mantener cada cambio en la página o módulo responsable.

## Producto e identidad

- Leer `PRODUCT.md` y `DESIGN.md` junto con `docs/planning/ui-ux/DIRECCION_APROBADA.md` y la propuesta del bloque. Las instrucciones explícitas más recientes del usuario prevalecen.
- Portada C (evolución creativa), carta B (evolución visual). Conservar negro `#171411`, rojo `#ef594b`, rojo oscuro `#a52e25` y los tonos crema actuales. Conservar Arial, Shojumaru y Chakra Petch.
- Usar fotografías reales y recursos existentes. Mantener veraces precios, horarios y direcciones y esperar los datos reales de la tercera sucursal. Los productos sin foto quedan sin sellos de sustitución.
- Conservar el comportamiento Combined V1 + V3 de la vaporera, incluidos la mano, la tapa, el vapor, los movimientos y las imágenes originales de los dumplings. Mantener la preparación del pedido y la vista previa de WhatsApp.

## Herramientas

| Skill | Responsabilidad |
|---|---|
| design-taste-frontend | Dirección artística, fotografía y composición editorial según la identidad aprobada. |
| impeccable | Contexto de producto y diseño, consistencia, accesibilidad y refinamiento visual. |
| emil-design-eng | Propósito, temporización, accesibilidad y rendimiento del movimiento. |
| playwright-cli | Chrome aislado, inspección visual, interacciones y evidencias. |

Comprobar por separado los archivos instalados, las skills reconocidas en la sesión, la guía aplicada y los comandos comprobados. Leer los `SKILL.md` pertinentes. La configuración de hooks de Claude Code pertenece a su entorno. Para esta transición se excluyen scripts extra de Taste, live mode de Impeccable y descargas o actualizaciones.

## Estado y flujo

- Las etapas 1, 1.1, 2, 3 y 3.1 y los bloques A–G están completados. El Bloque F pasó la validación técnica y la tipografía de cuerpo sigue pendiente de aprobación. El Bloque G cerró con PASS técnico local. Consultar `docs/implementation/ui-ux/bloque-g/` para los resultados y límites. Las etapas 5 y 6 esperan autorización expresa.
- Recuperar primero el código, los informes y las capturas existentes. Completar solo el trabajo pendiente del bloque autorizado. Mantener `CLAUDE.md`, `DESIGN.md` y `PRODUCT.md` como referencias compartidas.
- Durante D, mantener intactos `SteamerBook.vue`, `steamer.css`, `sceneState.ts`, `useOrder.ts`, `catalog.json`, `branches.ts`, `dist/`, `.openai/` y la configuración de alojamiento. Git queda pospuesto hasta la etapa final. Trabajar localmente y sin copias de seguridad.

## Validación

- Probar con Playwright a 320×568, 360×740, 390×844, 430×932, 768×1024, 1024×768, 1440×900 y 1920×1080. Inspeccionar capturas, foco y teclado, zonas táctiles de 44 px, texto ampliado, movimiento reducido, consola y red.
- Verificar navegación, enlaces profundos, escena Combined, selección de variantes, cantidades, sucursal, persistencia y vista previa de WhatsApp. Detener la prueba antes de enviar un mensaje real.
- Ejecutar `vue-tsc --noEmit` y compilar con Vite hacia un directorio temporal. Usar servidor y sesión aislados, dejar libre el puerto 5173 del usuario y cerrar las sesiones propias. Conservar resultados, comparación visual, regresiones y reversión manual en la documentación del bloque.
