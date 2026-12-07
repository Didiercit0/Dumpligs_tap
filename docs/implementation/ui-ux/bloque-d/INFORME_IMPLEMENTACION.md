# Bloque D · Informe de implementación

**PASS en Chrome local**, 6 de diciembre de 2026. Transición de Claude Code a Codex completada para la portada C de Dumplings Tap. Los informes de los bloques A, B y C siguen siendo su evidencia histórica.

## Estado recuperado

El repositorio ya contenía la cabecera compacta con hoja móvil y CTA, el hero con horario y vapor puntual, los tres destacados enlazados al catálogo, el mapa bajo demanda para cada sucursal y el pie agrupado. Existían 64 capturas Before y 86 After. La narrativa conservaba el mensaje anterior, el puntero de foco se perdía al activar un enlace de la hoja, las anclas podían quedar bajo la cabecera y faltaban los informes de D.

El punto de partida se contrastó con `CLAUDE.md`, `PRODUCT.md`, `DESIGN.md`, el preflight, la auditoría, la dirección aprobada, las propuestas finales de portada y carta, la propuesta Combined, el sistema visual y el mapa de la Etapa 4.

## Cambios entregados

| Archivo | Cambio |
|---|---|
| `AGENTS.md` | Arquitectura y responsabilidades, referencias compartidas, identidad, alcance de bloques, restricciones y validaciones para Codex. Se creó en la raíz. |
| `src/pages/HomePage.vue` | Foco y anclas de la hoja, altura de cabecera, narrativa de La casa con medios reales, mapas desplegables con estado accesible, riel antes de Pedidos y preferencia de movimiento del hero. |
| `src/styles/home.css` | Espaciado del hero pequeño, composición de La casa, remate estático, ajuste de precio y pie con texto ampliado, estilos de navegación acotados a portada. |
| `src/pages/HomeFeaturedDishes.vue` | Dimensiones intrínsecas de las fotos existentes. Los destinos y precios se mantienen vinculados a la carta. |
| `docs/implementation/ui-ux/bloque-d/` | Informes de cierre y 24 capturas nuevas. Los directorios históricos Before y After se conservaron. |

## Skills en Codex

| Skill | Instalada | Reconocida | Aportación aplicada | Operación comprobada |
|---|---|---|---|---|
| design-taste-frontend 2.5.1 | Sí, en `.agents/skills` | Sí, en el catálogo del chat | Portada de restaurante con fotografía real, composición de destacados y narrativa editorial con jerarquías distintas. | Guía en uso. Scripts excluidos por el encargo. |
| impeccable 4.13.2 | Sí, con motor local 0.1.36 | Sí | Consistencia de marca, foco, anclas, objetivos táctiles, texto ampliado y refinamiento de galería. | `impeccable.cmd context --target src/pages/HomePage.vue` cargó `PRODUCT.md` y `DESIGN.md` usando el motor ya instalado. |
| emil-design-eng | Sí | Sí | Secuencia breve y de una pasada, respeto a movimiento reducido, preservación de foco y comparación Before/After. | Guía de diseño inspeccionada. No requiere motor. |
| playwright-cli | Sí, comando local | Sí | Capturas visuales, pruebas de navegación, regresión y red. | Sesión Chrome `dt-block-d` operativa, con aprobación para el daemon de Windows. |

También se verificó la presencia de las guías complementarias de Emil `animate`, `animate-expo`, `animation-performance`, `animation-vocabulary`, `apple-design`, `ask-emil`, `ask-sonner`, `break-ui`, `choreograph`, `find-animation-opportunities`, `fix-layout-shift`, `gestures`, `improve-animations`, `learn-taste`, `mobile-native`, `pick-ui-library`, `prototype`, `remove-animations`, `review-animations` y `write-swift`. Se usaron las cuatro guías de la tabla. Las reglas genéricas de Taste sobre fondos claros, pies, cantidad de fotos o bucles ceden ante la identidad y el material aprobados. Los hooks de Claude Code no se ejecutaron en Codex. Live mode de Impeccable quedó desactivado.

## Verificaciones y límites

`vue-tsc --noEmit` y Vite con `--outDir` en TEMP completaron correctamente. La sesión de prueba y el servidor del puerto 5194 se iniciaron de manera independiente del puerto 5173. SHA-256 antes y después coincide para `SteamerBook.vue`, `steamer.css`, `sceneState.ts`, `useOrder.ts`, `catalog.json`, `branches.ts`, las tres referencias de raíz y `vercel.json`.

La validación cubre Chrome local con tamaños y gesto táctil emulados. El contenido remoto de Google Maps se sustituyó en la prueba por una respuesta controlada. La medición local de LCP sirve como referencia descriptiva y carece de una línea base comparable. Las decisiones y recursos pendientes están en la [validación artística](VALIDACION_DIRECCION_ARTISTICA.md). La tercera sucursal requiere datos reales. Los bloques E, F y G quedan fuera de la transición.

## Evidencia

- [Comparativa Before / After](COMPARATIVA_BEFORE_AFTER.md)
- [Dirección artística](VALIDACION_DIRECCION_ARTISTICA.md)
- [Pruebas responsive](PRUEBAS_RESPONSIVE.md)
- [Validación funcional](VALIDACION_FUNCIONAL.md)
- [Validación de regresiones](VALIDACION_REGRESIONES.md)
- [Reversión manual](REVERSION_MANUAL.md)
- [Capturas de Codex](screenshots/validacion-codex/)
