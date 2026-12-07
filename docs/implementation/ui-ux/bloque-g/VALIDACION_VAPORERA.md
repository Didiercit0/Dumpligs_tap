# Bloque G · Vaporera Combined V1 + V3

La primera entrada presentó la cubierta cerrada. Se observaron `steamer-drop`, `lid-off`, `hand-reach`, el canvas de vapor y el velo con opacidad dentro del máximo previsto y sin captura de puntero. Los dumplings están en la foto de la cesta y acompañan su movimiento. Se conservan los recursos y las animaciones del Bloque E.

| Casos | Comprobación |
|---|---|
| V01–V03 | Toque, Enter y desplazamiento táctil emulado de 103 px; foco del título de la carta y liberación del scroll. |
| V04–V06 | Atajo y recarga; interrupción con ocho pulsaciones; recarga en pleno movimiento y retorno a la carta desde la home. |
| V07 y M01 | Hash inválido mantiene la cubierta en una sesión limpia. Los siete hashes válidos y `#pedido` entran directamente. |
| V08 | Espacio con reduce muestra la carta sin animaciones activas. |
| V09 | Retroceso durante la apertura y avance posterior por historial funcionan. Chromium clasificó el retorno como `back_forward`; `pageshow.persisted` fue falso. La restauración efectiva desde bfcache queda BLOCKED. |
| V10 | Se bloquearon ambos almacenamientos por inyección local. La carta y el pedido en memoria funcionaron. La recarga usó el fallback y el pedido en memoria se reinició. |
| V11 | Se canceló deliberadamente una solicitud de la tapa. La carta siguió siendo operable. La consola registró el fallo inyectado. |

[Apertura](screenshots/390-escena-apertura.png) · [Acceso y CPU](VALIDACION_RENDIMIENTO.md)
