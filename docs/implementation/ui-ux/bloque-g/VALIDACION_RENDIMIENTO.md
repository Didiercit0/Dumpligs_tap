# Bloque G · Rendimiento de integración

Vite Preview en 5198, servido desde una compilación distinta de `dist/`. Chrome aislado a 390×844, DPR 1, caché desactivada, latencia 35 ms, bajada 5 Mbps y subida 2 Mbps. Cinco cargas frías por ruta y factor de CPU normal/×4. LCP, FCP, CLS y tareas largas se observaron hasta un segundo después de `load`. El indicador TBT suma el tramo superior a 50 ms de tareas largas dentro de esa ventana.

| Ruta | CPU | FCP | LCP y rango | CLS | TBT aprox. | Carga | Bytes | Solicitudes |
|---|---|---:|---|---:|---:|---:|---:|---:|
| Portada | Normal | 284 ms | 744 ms (704–756) | .0054 | 0 ms | 1051 ms | 565 195 | 15 |
| Carta directa | Normal | 240 ms | 240 ms (224–256) | 0 | 0 ms | 847 ms | 410 343 | 11 |
| Vaporera | Normal | 240 ms | 656 ms (640–704) | .001 | 0 ms | 757 ms | 355 123 | 12 |
| Portada | ×4 | 432 ms | 500 ms (472–596) | .0054 | 0 ms | 1074 ms | 565 195 | 15 |
| Carta directa | ×4 | 356 ms | 356 ms (336–564) | 0 | 0 ms | 936 ms | 410 343 | 11 |
| Vaporera | ×4 | 348 ms | 736 ms (728–756) | .001 | 0 ms | 824 ms | 355 123 | 12 |

Los valores son medianas de la compilación final. Frente a F con CPU ×4, los bytes de portada coinciden y cada acceso de menú aumenta 29 bytes con el ajuste de foco. El LCP varió de 584 a 500 ms en portada, 432 a 356 ms en carta directa y 792 a 736 ms en cubierta. Se mantiene el objetivo orientativo de 2,5 s. La navegación al hash puede detener la observación del candidato LCP, que fue texto de la carta.

«Agregar» recibió el hit test y el scroll estaba desbloqueado a **459 ms** en CPU normal y **476 ms** en ×4 de mediana, frente a 484 ms con ×4 en F. Con CPU ×6, 1,6 Mbps y 150 ms, tres observaciones de la serie anterior al ajuste de foco dieron **496, 495 y 507 ms** tras pulsar la cubierta ya cargada.

La carta por hash omitió la carga de las tres imágenes de cubierta. El banner comienza con una foto y conserva la navegación manual. El póster de La casa se difiere hasta aproximarse y el MP4 hasta reproducir. En navegación cálida local la portada siguió utilizable, aunque Resource Timing no mostró recursos de tamaño transferido cero. Vite Preview no permite extrapolar la política de caché del alojamiento. Las observaciones no constituyen métricas de producción.

[Regresiones F](../bloque-f/VALIDACION_RENDIMIENTO.md)
