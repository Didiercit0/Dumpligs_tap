# Bloque F · Validación visual y funcional

## Matriz visual

Capturas comparadas en Chrome antes y después, con movimiento reducido para observar las posiciones y los colores estables. Se inspeccionaron la foto principal, la navegación, la categoría inicial, las opciones y los precios.

| Resolución | Portada Before / After | Carta Before / After |
|---|---|---|
| 320×568 | [Before](screenshots/before/320x568-home.png) · [After](screenshots/after/320x568-home.png) | [Before](screenshots/before/320x568-menu.png) · [After](screenshots/after/320x568-menu.png) |
| 360×740 | [Before](screenshots/before/360x740-home.png) · [After](screenshots/after/360x740-home.png) | [Before](screenshots/before/360x740-menu.png) · [After](screenshots/after/360x740-menu.png) |
| 390×844 | [Before](screenshots/before/390x844-home.png) · [After](screenshots/after/390x844-home.png) | [Before](screenshots/before/390x844-menu.png) · [After](screenshots/after/390x844-menu.png) |
| 430×932 | [Before](screenshots/before/430x932-home.png) · [After](screenshots/after/430x932-home.png) | [Before](screenshots/before/430x932-menu.png) · [After](screenshots/after/430x932-menu.png) |
| 768×1024 | [Before](screenshots/before/768x1024-home.png) · [After](screenshots/after/768x1024-home.png) | [Before](screenshots/before/768x1024-menu.png) · [After](screenshots/after/768x1024-menu.png) |
| 1024×768 | [Before](screenshots/before/1024x768-home.png) · [After](screenshots/after/1024x768-home.png) | [Before](screenshots/before/1024x768-menu.png) · [After](screenshots/after/1024x768-menu.png) |
| 1440×900 | [Before](screenshots/before/1440x900-home.png) · [After](screenshots/after/1440x900-home.png) | [Before](screenshots/before/1440x900-menu.png) · [After](screenshots/after/1440x900-menu.png) |
| 1920×1080 | [Before](screenshots/before/1920x1080-home.png) · [After](screenshots/after/1920x1080-home.png) | [Before](screenshots/before/1920x1080-menu.png) · [After](screenshots/after/1920x1080-menu.png) |

## Pruebas

| Escenario | Resultado |
|---|---|
| Texto 200 % | Raíz de 32 px a 320, 390, 768 y 1440 px en las dos rutas. Además se verificaron las cajas internas del banner y chips de carta a 320, 360, 390, 430, 768 y 1440 px. Antes, el enlace se solapaba con las flechas a 320, 360 y 390 px, y había de cinco a ocho etiquetas fuera de sus chips en móvil. Después, cero solapamientos y cero etiquetas fuera del control en esa matriz. |
| Portada y navegación | Hoja móvil con foco y Escape. Enlaces directos a Dumplings, Ramen y Paquetes llegan con categoría activa y sin montar los recursos de la cubierta. |
| Fotos con densidad de pantalla 2× | Chrome con contexto móvil y DPR 2 seleccionó los tres recursos compactos de la cubierta a 390 px. Se revisaron textura, transparencias, movimiento y destacados. |
| Escena y movimiento reducido | Primera entrada, toque emulado, `lid-off`, `hand-reach`, vapor visible y traspaso presente. Recarga directa. Con reduce se abrió por Espacio, con foco en el título, sin bloqueo, y sin animaciones en curso. |
| Carta y pedido | Fritos mostró $148, dos incrementos de prueba produjeron $296, y quitar una unidad dejó $148. El control + recuperó el foco al agregar. El aviso apareció sin sucursal seleccionada. |
| Ticket y WhatsApp | Se seleccionó Laureles 1 y se agregaron instrucciones de prueba. El mensaje persistió idéntico después de la recarga. La interacción terminó en la vista previa. |
| Carrusel manual | Una imagen inicialmente. Adelante, atrás y carga de fotos visitadas conservan el control manual. |
| Video local | Póster al aproximarse a La casa, MP4 al dar play, fotogramas reproducidos. |
| Red y consola | Sin errores de página, consola, HTTP ni solicitudes fallidas no canceladas en el flujo verificado. Se registraron dos cancelaciones de navegación o reproducción, correspondientes al MP4 y al SVG del logotipo. |

[Vaporera 2×](screenshots/after/390-dpr2-apertura.png) · [Banner al 200 %](screenshots/after/390-texto-200-banner.png) · [Chips al 200 %](screenshots/after/390-texto-200-chips.png) · [Vista previa](screenshots/after/390-ticket.png)
