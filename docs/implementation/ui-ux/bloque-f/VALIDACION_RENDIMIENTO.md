# Bloque F · Validación de rendimiento

## Método

Se compilaron el código de partida posterior a E y el código final a directorios independientes en TEMP. Vite Preview los sirvió en los puertos locales 5196 y 5197. Chrome aislado, viewport de 390×844, DPR 1, caché desactivada, 35 ms de latencia, 5 Mbps de descarga, 2 Mbps de subida y CPU normal o ×4. Cinco cargas frías por ruta y factor, 30 por compilación.

Se usaron Navigation Timing, Resource Timing, PerformanceObserver y CDP. Los datos iniciales se leyeron 1 s después del evento `load`. En el menú cerrado se activó la cubierta después de ese muestreo. El tiempo a «Agregar» se midió hasta que `elementFromPoint` encontró el botón y el scroll quedó libre. La suma del exceso sobre 50 ms de tareas largas entre FCP y el corte se reporta como **proxy de TBT**, con una ventana fija de observación y sin inferir TTI.

## Medianas Before → After

| Escenario | CPU | FCP (ms) | LCP (ms) | CLS | TBT proxy (ms) | Carga (ms) | Bytes HTTP | Solicitudes |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Portada | Normal | 228 → 308 | 1 180 → 772 | .0054 → .0054 | 0 → 0 | 1 473 → 1 057 | 807 888 → 565 195 | 16 → 15 |
| Carta por hash | Normal | 280 → 248 | 280 → 248 | 0 → 0 | 0 → 0 | 2 291 → 842 | 1 292 947 → 410 314 | 16 → 11 |
| Vaporera cerrada | Normal | 256 → 256 | 1 288 → 688 | .001 → .001 | 0 → 0 | 1 341 → 773 | 714 261 → 355 094 | 12 → 12 |
| Portada | ×4 | 456 → 536 | 1 220 → 584 | .0054 → .0054 | 0 → 0 | 1 557 → 1 093 | 807 888 → 565 195 | 16 → 15 |
| Carta por hash | ×4 | 452 → 432 | 452 → 432 | 0 → 0 | 0 → 0 | 2 391 → 977 | 1 292 947 → 410 314 | 16 → 11 |
| Vaporera cerrada | ×4 | 412 → 492 | 1 360 → 792 | .001 → .001 | 0 → 0 | 1 434 → 920 | 714 261 → 355 094 | 12 → 12 |

El LCP de la portada fue la foto principal. En la cubierta fue una de sus fotos; la candidata puede variar con el orden de carga. La carta por hash saltó a la categoría y Chrome tomó texto visible como LCP. Esta cifra describe ese acceso directo y no expresa cuándo terminó de llegar toda la carta.

## Apertura de la vaporera

| CPU | Primer «Agregar» operable | Bytes acumulados con carta | Solicitudes acumuladas |
|---|---:|---:|---:|
| Normal | 473 → 472 ms | 1 292 947 → 561 798 | 16 → 14 |
| ×4 | 476 → 484 ms | 1 292 947 → 561 798 | 16 → 14 |

## Variabilidad del LCP

| Vista | CPU normal, rango antes → después | CPU ×4, rango antes → después |
|---|---:|---:|
| Portada | 1168–1204 ms → 740–1076 ms | 1184–1268 ms → 536–700 ms |
| Carta por hash | 256–404 ms → 232–284 ms | 360–884 ms → 376–716 ms |
| Vaporera cerrada | 1252–1320 ms → 672–728 ms | 1352–1424 ms → 764–1120 ms |

## Transferencia por tipo

Valores de la primera corrida de CPU normal, en bytes CDP, con cabeceras y compresión HTTP.

| Vista | Imágenes | JavaScript | CSS | Fuentes | Video inicial |
|---|---:|---:|---:|---:|---:|
| Portada | 611 633 → 368 581 | 36 050 → 36 307 | 7 644 → 7 644 | 150 692 → 150 692 | 0 → 0 |
| Carta por hash | 1 090 708 → 207 716 | 38 579 → 38 854 | 10 963 → 11 051 | 150 692 → 150 692 | 0 → 0 |
| Cubierta | 512 022 → 152 496 | 38 579 → 38 854 | 10 963 → 11 051 | 150 692 → 150 692 | 0 → 0 |

En la portada quedaron dos CSS bloqueantes, el base y el de portada. La carta necesita el base y su hoja específica. No se detectó una descarga doble de la imagen del hero por la precarga. Las fuentes conservan `font-display: swap`; la primera variante con Shojumaru precargada empeoró el FCP de la carta y la cubierta. Se eligió la precarga de imagen con prioridad predeterminada y sin precarga de fuentes. En la portada final, el FCP mediano fue de 228 → 308 ms en CPU normal y 456 → 536 ms en ×4. El LCP y la carga total bajaron en ambos perfiles.

Se alcanzaron las referencias de LCP ≤2,5 s y CLS ≤0,1 en este perfil. El perfil de 5 Mbps difiere del Slow 4G histórico de 1,6 Mbps. No hay resultados de producción ni garantía para redes y dispositivos físicos. La prueba visual adicional se ejecutó con DPR 2.
