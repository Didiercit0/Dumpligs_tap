# Bloque G · Cierre de integración

**PASS técnico local · Etapa 4 validada.** 62 escenarios, **52 PASS, 0 FAIL finales y 10 BLOCKED**. Se completaron los flujos principales evaluados sin defectos P0 o P1 abiertos. Este cierre no autoriza publicación.

## Resultados por bloque

| Bloque | Integración confirmada |
|---|---|
| A | Primera escena, omisión, pulsaciones repetidas, acceso directo, recarga, historial y fallback de almacenamiento. |
| B | Categorías, radios nativos, error de sucursal, teclado y contraste de los pares sólidos medidos. |
| C | 39 platos en siete categorías, variantes separadas, cantidades, ticket, vaciado, persistencia y vista previa. WhatsApp interceptado dos veces. |
| D | Portada C en ocho tamaños; hoja móvil, fotos reales, dos fichas de sucursal y video local. Maps probado con respuesta simulada y fallo intencional. |
| E | Mano, tapa, cesta con dumplings, vapor y velo conservados. Tacto y movimiento reducido verificados. |
| F | Arreglo de texto ampliado, fotografías diferidas, ausencia de descargas decorativas de la escena al usar hash y rendimiento comparable. Arial continúa. |

## Defecto y archivos

Se reprodujo y corrigió **G-01, P2**. Al borrar la última línea desde el ticket, el foco ahora pasa a «Ver la carta» dentro del viewport. O03 verificó el cambio y activó el enlace con Enter. El código de aplicación editado se limita a `src/features/menu/OrderSummary.vue`. Se actualizó el estado de la etapa en `AGENTS.md` y se añadieron estos informes y capturas.

`vue-tsc --noEmit` y Vite hacia TEMP pasaron. Se verificaron las entradas HTML y `robots.txt`, más los enlaces y el formulario mediante Chrome y una muestra funcional en Edge. Coinciden los 71 hashes protegidos, incluidos catálogo, pedido y recursos originales, y se mantuvo la marca temporal de `dist/`. Los errores de red inyectados se distinguen de la navegación ordinaria.

## Skills

- **Playwright CLI** condujo los casos ejecutados, las pruebas responsive, las capturas de evidencia y la intercepción de red.
- **Impeccable** cargó PRODUCT.md y DESIGN.md antes de revisar consistencia, estados, foco y el detector estático de la cubierta. Evaluación local orientativa según las cinco dimensiones históricas: accesibilidad 3/4, rendimiento 4/4, theming 3/4, responsive 4/4 e integridad 3/4 (17/20). Es una valoración cualitativa con los límites descritos en los informes.
- **Emil Design Engineering** orientó la verificación de la coreografía, interrupción, movimiento reducido y conservación de los dos rebotes intencionales.
- **Design Taste Frontend** contrastó jerarquía de fotos y marca con la portada C y la carta B. Se conservaron las decisiones aprobadas y se prescindió de scripts complementarios. Impeccable se usó sin live mode.

Los 10 casos bloqueados comprenden entornos y pruebas no verificadas, como Firefox, WebKit, Safari físico, lector de pantalla, zoom real, bfcache efectivo y respuestas remotas de Maps. Siguen pendientes decisiones comerciales sobre tipografía, tercera sucursal y el video. Las etapas 5 y 6 quedan fuera de esta entrega.

- [Matriz de integración](MATRIZ_PRUEBAS_INTEGRACION.md)
- [Flujo de pedidos](VALIDACION_FLUJO_PEDIDOS.md) · [WhatsApp](VALIDACION_WHATSAPP.md)
- [Vaporera](VALIDACION_VAPORERA.md) · [Responsive](VALIDACION_RESPONSIVE.md)
- [Accesibilidad](VALIDACION_ACCESIBILIDAD.md) · [Compatibilidad](VALIDACION_COMPATIBILIDAD.md) · [Rendimiento](VALIDACION_RENDIMIENTO.md)
- [Defectos](REGISTRO_DEFECTOS.md) · [25 hallazgos](CONSOLIDACION_HALLAZGOS.md)
- [Pendientes de Etapa 5](PENDIENTES_ETAPA_5.md) · [Reversión manual](REVERSION_MANUAL.md)
