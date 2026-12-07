# Bloque D · Pruebas responsive

Chrome aislado en `127.0.0.1:5194`. Se inspeccionaron capturas del primer pliegue y de la página completa en cada tamaño. Las ocho vistas mantienen el ancho del viewport, tres precios de una línea, imágenes disponibles y objetivos de al menos 44 px de alto en los controles de cabecera, sucursales y pie medidos.

| Resolución | Composición observada | Capturas |
|---|---|---|
| 320×568 | Cabecera compacta. Horario y CTA visibles. La foto continúa en el siguiente pliegue. | [Portada](screenshots/validacion-codex/320x568-portada.png) · [Completa](screenshots/validacion-codex/320x568-completa.png) |
| 360×740 | El plato termina en y=707, dentro del primer pliegue. | [Portada](screenshots/validacion-codex/360x740-portada.png) · [Completa](screenshots/validacion-codex/360x740-completa.png) |
| 390×844 | Horario, CTA y foto visibles. Destacados apilados. | [Portada](screenshots/validacion-codex/390x844-portada.png) · [Completa](screenshots/validacion-codex/390x844-completa.png) |
| 430×932 | Hero apilado con entrada a «De la carta» al final de la vista. | [Portada](screenshots/validacion-codex/430x932-portada.png) · [Completa](screenshots/validacion-codex/430x932-completa.png) |
| 768×1024 | Navegación horizontal, hero de dos columnas y destacado principal de ancho completo. | [Portada](screenshots/validacion-codex/768x1024-portada.png) · [Completa](screenshots/validacion-codex/768x1024-completa.png) |
| 1024×768 | Hero de dos columnas, dos sucursales y reparto 7/5 de destacados. | [Portada](screenshots/validacion-codex/1024x768-portada.png) · [Completa](screenshots/validacion-codex/1024x768-completa.png) |
| 1440×900 | Plato, CTA y riel en el primer pliegue. | [Portada](screenshots/validacion-codex/1440x900-portada.png) · [Completa](screenshots/validacion-codex/1440x900-completa.png) |
| 1920×1080 | Composición centrada, contenedor de hasta 1240 px. | [Portada](screenshots/validacion-codex/1920x1080-portada.png) · [Completa](screenshots/validacion-codex/1920x1080-completa.png) |

## Texto ampliado

La raíz se probó a 32 px para simular texto al 200 %. A 320, 390, 768 y 1440 px el ancho del documento volvió a coincidir con el viewport. Se revisaron títulos, precios, horarios y pies. Las tarjetas permiten romper líneas en el título y el pie reorganiza sus columnas según el espacio.

[320](screenshots/validacion-codex/320-texto-200.png) · [390](screenshots/validacion-codex/390-texto-200.png) · [768](screenshots/validacion-codex/768-texto-200.png) · [1440](screenshots/validacion-codex/1440-texto-200.png)
