# Bloque E · Validación de la vaporera

## Secuencia

En las imágenes de partida, el velo ya estaba a .877 cuando se midió a 317 ms y prácticamente opaco a 427 ms. Después, a 316 ms el velo seguía en 0 y la mano estaba a opacidad 1. A 438 ms se midió un velo de .376. La mano y la tapa seguían ejecutando las transformaciones originales.

| Momento | Before | After |
|---|---|---|
| Cubierta y llegada | [390 cerrada](screenshots/before/390-escena-0.png) | [390 cerrada](screenshots/after/390-escena-0.png) |
| La mano toma la tapa | [~180 ms](screenshots/before/390-escena-180.png) | [~180 ms](screenshots/after/390-escena-180.png) |
| Dumplings y vapor visibles | [~300 ms](screenshots/before/390-escena-300.png) | [~300 ms](screenshots/after/390-escena-300.png) |
| Apertura en escritorio | [1440, ~340 ms](screenshots/before/1440-escena-340.png) | [1440, ~340 ms](screenshots/after/1440-escena-340.png) |
| Traspaso | [~420 ms](screenshots/before/390-escena-420.png) | [Secuencia de Chrome](screenshots/after/390-traspaso-secuencia.png) |
| Carta | [~950 ms](screenshots/before/390-escena-950.png) | [~950 ms](screenshots/after/390-escena-950.png) |

Los dumplings son parte de la textura original de la cesta. La caída los mueve junto con ella y la tapa descubre la fotografía. La revisión histórica no mostró un sprite, nodo ni keyframe individual que recuperar.

La [secuencia del traspaso](screenshots/after/390-traspaso-secuencia.png) se extrajo de 48 fotogramas recibidos por CDP. Se inspeccionaron el último tramo visible de la vaporera y la llegada de la carta. La cesta cerrada quedó completa en la matriz de ocho tamaños, con una captura `*-cubierta.png` por tamaño.

## Tres avisos de rebote

| Elemento | Curva histórica | Decisión |
|---|---|---|
| `steamer-drop`, cesta con dumplings | `(.3,1.35,.5,1)` | Se conserva. El sobrepaso corto es la llegada física del conjunto, visible una vez por entrada ordinaria. |
| `shadow-drop`, sombra de la cesta | `(.3,1.35,.5,1)` | Se conserva. Sigue la misma llegada. Cambiarla por separado rompería el contacto visual de la cesta con la sombra. |
| `count-pop`, encabezado «Mi pedido» | `(.3,1.8,.5,1)` | Retirado. Era un segundo énfasis tardío por cada cambio de cantidad y no pertenece a la vaporera. |

Impeccable detectó dos avisos al escanear el CSS final de la escena. Son los dos rebotes conservados. No se añadieron reglas de supresión. La comprobación fue estática, limitada al CSS de la escena.

## Combined V1 + V3

Se verificó una primera entrada cerrada, apertura por Enter, deslizamiento táctil emulado, ocho pulsaciones sucesivas, atajo «Ir directo a la carta», recarga, pestaña nueva, destinos con hash y fallback cuando Chrome arroja `SecurityError` al acceder a `sessionStorage`. El velo conserva `pointer-events:none` y la escena libera el scroll al revelar la carta. El orden sigue usando su almacenamiento originario.
