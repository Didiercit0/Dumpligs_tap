# Bloque E · Validación de rendimiento

Chrome aislado a 390×844, tres aperturas frescas por factor CDP, en servidor local. Misma instrumentación Before y After. Tiempos desde el `click` en la cubierta, en milisegundos. Un RAF detectó `.revealed` y que se quitara `scene-lock`. El final de tapa usa `animationend` de `lid-off`. El p95 corresponde al intervalo entre RAF en el primer segundo, como señal aproximada del hilo principal.

| CPU simulada | Carta revelada/desbloqueada, mediana antes → después | Fin de la tapa, mediana antes → después | p95 de intervalo RAF, mediana antes → después |
|---|---:|---:|---:|
| Normal | 468 → 466 ms | 733 → 727 ms | 17,0 → 17,0 ms |
| ×4 | 478 → 479 ms | 747 → 748 ms | 16,8 → 16,8 ms |
| ×6 | 483 → 483 ms | 777 → 747 ms | 33,3 → 16,8 ms |

La secuencia mantiene su final lógico programado a ~900 ms y la tapa y la mano mantienen sus 700 ms CSS. Los tiempos de evento incluyen planificación y presentación; no son duraciones CSS. La carta se reveló entre 461 y 486 ms en las nueve corridas posteriores. El indicador local de cambios de layout sin entrada reciente fue 0 en todas las aperturas instrumentadas.

Una segunda pasada comprobó el acceso real al primer «Agregar» con `elementFromPoint` en el centro del botón y sin `scene-lock`. A CPU normal dio **455–481 ms** en los ocho tamaños y **470 ms** a 390×844. A ese mismo tamaño, las medianas de tres intentos fueron **489 ms** a ×4 y **494 ms** a ×6. El tiempo máximo fue 517 ms a ×6.

## Canvas

Durante 1,4 s de reposo, el baseline limpió todo el lienzo. Después se sumó el área de los rectángulos enviados a `clearRect`. El cálculo inicial es número de limpiezas por área completa de 304 200 px CSS.

| CPU simulada | Área acumulada de limpieza, mediana antes → después | Lecturas geométricas del canvas y la cesta durante apertura, mediana antes → después |
|---|---:|---:|
| Normal | 25 552 800 → 239 198 px CSS² | 64 → 20 |
| ×4 | 25 857 000 → 1 231 055 px CSS² | 64 → 20 |
| ×6 | 25 552 800 → 1 367 279 px CSS² | 66 → 20 |

Se conservaron la cadencia RAF y los parámetros de emisión. La tapa y la mano siguen usando transform y opacidad. El resplandor `stage-light` y los filtros decorativos de la escena se conservaron por identidad, y el recorte existente del hero no se cambió. El área enviada a la API y los intervalos RAF no miden coste de GPU, consumo energético ni FPS mostrado. Las tres muestras por factor son indicativas y se limitan a esta ejecución.
