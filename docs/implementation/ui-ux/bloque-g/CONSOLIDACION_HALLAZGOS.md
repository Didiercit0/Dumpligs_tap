# Bloque G · Consolidación de los 25 hallazgos

El estado anterior corresponde al diagnóstico de [Etapa 2](../../../audits/ui-ux/AUDITORIA_UI_UX.md) y su [consolidación de Etapa 3](../../../planning/ui-ux/PROPUESTA_EVOLUCION_VISUAL.md). Se conservaron sus prioridades vigentes. Los identificadores de prueba remiten a la [matriz de G](MATRIZ_PRUEBAS_INTEGRACION.md).

| ID | Prioridad | Bloque | Estado anterior | Estado actual | Evidencia | Riesgo residual y acción |
|---|---|---|---|---|---|---|
| UX-01 | P1 | A | Menú 335/320 px | Solucionado | R320, A320 | Confirmar dispositivo físico. |
| MOT-01 | P1 | A/E | 2,47 s obligatorios | Solucionado | V01–V06 y rendimiento G | Probar red y CPU de teléfono real. |
| UX-02 | P2 | B | Radios ambiguos | Solucionado | O05, W01 y estilo del ticket | Validar lectura asistida. |
| UX-03 | P2 | B/C | Agregar parecía enlace | Solucionado | M03, O01, A-KB | Confirmar uso táctil físico. |
| UX-04 | P2 | B/C | Carrusel automático sin pausa | Solucionado | M02 | El control actual es manual. |
| FLOW-01 | P2 | A | Recarga repetía la escena | Solucionado | V04, V06, O04 | bfcache efectivo pendiente. |
| UX-05 | P2 | C | Banner dominaba primera pantalla | Solucionado | M02, R390, evidencia de carta | Conservar reflow de texto ampliado. |
| MOT-02 | P2 | E | Foto animada al recorrer cada plato | Solucionado | M01, R390 y CSS conservado | Revisar scroll en Safari real. |
| MOT-03 | P2 | B/C/E | Controles sin respuesta al pulsar | Solucionado | A-KB, O02 y estados CSS | Probar en pantalla táctil real. |
| A11Y-02 | P2 | B/F | Títulos y controles se recortaban al 200 % | Solucionado en prueba de texto | A320, A390, A768, A1440 | Zoom real y lectores pendientes. |
| UX-06 | P2 | B | Error efímero de sucursal | Solucionado | O05 | Validar anuncio con lector. |
| PERF-01 | P2 | F | Cubierta pesada y LCP lento | Solucionado en perfil F | 355 094 B carga total, ~151 kB de imágenes, LCP mediano de laboratorio bajo 2,5 s | Comparar redes reales. |
| A11Y-01 | P3 | B/D | Enlaces pequeños; cubrían excepción de espaciado | Parcialmente solucionado | A-CON y objetivos del ticket en R320–R1920 | Verificar todos los objetivos en hardware. El objetivo de 44 px es buena práctica. |
| UX-07 | P3 | D | Tarjeta huérfana a 768 | Solucionado | R768 y capturas D | Composición aprobada mantiene foto principal y dos secundarias. |
| UX-08 | P3 | B/D | Horario separaba «p.» de «m.» | Solucionado | Cadenas con espacios no separables y evidencia D | Confirmar horarios al publicar. |
| PERF-02 | P3 | F | CLS del menú .031 | Solucionado en perfil F | CLS G de 0 directo y .001 en cubierta | Carga real aún no medida. |
| PERF-03 | P3 | E/F | Canvas de vapor activo en reposo | Parcialmente solucionado | [Mediciones E](../bloque-e/VALIDACION_RENDIMIENTO.md) | Se optimizó el área redibujada y se conservó la cadencia. Medir batería y GPU. |
| TOK-01 | P3 | F | Valores repetidos fuera de tokens | Parcialmente solucionado | [Auditoría de tokens F](../bloque-f/CONSISTENCIA_TOKENS.md), paleta H01 | 26 usos directos menos. Conservar tonos de roles distintos. |
| ASSET-01 | P3 | F | Activos pesados o sin referencia | Parcialmente solucionado | H05 y [25 candidatos](../bloque-f/INVENTARIO_RECURSOS.md) | Retiro diferido por decisión del usuario; confirmar video y subtítulos. |
| A11Y-03 | P3 | B/E/G | Anillos de foco inconsistentes | Parcialmente solucionado | A-KB, H03, O03, O05; cubierta con anillo propio | Auditoría asistida y contraste de todos los anillos pendiente. |
| TASTE-01 | P3 | C | Filas con y sin foto | Diferido por decisión del usuario | M01 conserva 17 fotos y 22 filas sin foto | Esperar fotos reales; los sellos de sustitución están descartados. |
| TASTE-02 | P3 | D | Repetición de promesa y espacio vacío | Parcialmente solucionado | H01, R768 y nueva composición La casa | Mantener copy factual hasta confirmación comercial. |
| UX-09 | P3 | D | Precio de fideos baja de línea a 1024 | Solucionado | Captura D a 1024 y reflujo F/G | Con texto ampliado el precio puede pasar a otra línea intencionalmente. |
| UX-10 | P3 | D | Botón de mapa gris y desconectado de marca | Solucionado | H04, estilos aprobados de botón de contorno | Respuesta real de Maps pendiente. |
| CONTR-01 | P3 | B | Nota sobre foto inferior al objetivo histórico | Parcialmente solucionado | B ajustó gradientes y midió el fondo. A-CON cubre pares sólidos en G | Repetir medición sobre cada foto y dispositivo. |

## Hallazgos posteriores

| Hallazgo | Bloque | Resultado |
|---|---|---|
| Colisión del selector de cubierta con el resumen de WhatsApp | C/E | Selector directo de cubierta conservado; O01, O05 y W01 ejercitaron el resumen. |
| Tono del velo y tres avisos de rebote | E | V01 conserva el velo refinado; detector devuelve dos avisos intencionales de cesta y sombra. |
| Solapamiento transitorio del botón flotante | C/G | M03 comprobó hit test y acceso a la última fila en móvil antes del ticket. El dock permanece sticky; ampliar comprobación en hardware. |
| Colisión de controles del banner y texto de chips al 200 % | F/G | A320–A1440 verificaron la corrección. |
| Foco fuera de vista tras quitar la última línea desde el ticket | G | P2 reproducido y acotado a presentación. Ver [registro](REGISTRO_DEFECTOS.md). |
