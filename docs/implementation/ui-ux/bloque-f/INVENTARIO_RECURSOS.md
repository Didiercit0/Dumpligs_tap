# Bloque F · Inventario de recursos

Se cruzaron las rutas de public/assets con entradas HTML, componentes Vue, CSS, catálogo y el generador SEO. Se añadieron las referencias compuestas de destacados y las variantes nuevas de srcset. Las medidas de archivo excluyen cabeceras HTTP.

## Recursos con referencia de sitio

| Archivo en public/assets | Bytes | Dimensiones o tipo | Referencia |
|---|---:|---|---|

| bamboo-wall.svg | 1,254 | Vector | home.css |
| chakra-petch-bold.ttf | 78,384 | - | site.css |
| chakra-petch-license.txt | 4,396 | - | Licencia distribuida con su TTF |
| equipo-local.webp | 77,322 | 640x480 | HomePage.vue |
| logo.svg | 1,406 | Vector | 404.html, HomePage.vue, MenuPage.vue, aviso-legal.html, index.html, menu.html, privacidad.html |
| mesa-local.mp4 | 8,299,196 | 540x960, 47.47 s, H.264/AAC | HomePage.vue |
| mesa-local.webp | 35,502 | 360x640 | HomePage.vue |
| platillos/agua-pura-v2.webp | 15,970 | 480x480 | catalog.json |
| platillos/agua-sabor-v2.webp | 13,966 | 480x480 | catalog.json |
| platillos/buldak.webp | 42,586 | 480x500 | catalog.json |
| platillos/dumplings-mixtos.webp | 92,782 | 720x540 | catalog.json, highlights.ts (ruta compuesta) |
| platillos/fideo-chino.webp | 6,690 | 140x113 | catalog.json |
| platillos/fideo-supremo.webp | 41,768 | 329x320 | catalog.json |
| platillos/fideos-buldak.webp | 20,868 | 244x215 | catalog.json |
| platillos/fideos-con-dumplings.webp | 12,632 | 221x192 | catalog.json |
| platillos/fideos-mesa-720.webp | 101,796 | 720x540 | HomeFeaturedDishes.vue (srcset compuesto) |
| platillos/fideos-mesa.webp | 185,510 | 1080x810 | catalog.json, highlights.ts (ruta compuesta), HomeFeaturedDishes.vue (ruta compuesta) |
| platillos/fideos-salteados.webp | 15,962 | 204x195 | catalog.json |
| platillos/kushiagues.webp | 12,704 | 200x259 | catalog.json |
| platillos/portada-dumplings-720.webp | 93,302 | 720x533 | HomeFeaturedDishes.vue (srcset compuesto) |
| platillos/portada-dumplings.webp | 166,230 | 1080x800 | highlights.ts (ruta compuesta), HomeFeaturedDishes.vue (ruta compuesta) |
| platillos/portada-fideos-768.webp | 107,852 | 768x576 | HomePage.vue, index.html |
| platillos/portada-fideos.webp | 269,634 | 1440x1080 | HomePage.vue, index.html, site-seo.ts, highlights.ts (ruta compuesta) |
| platillos/portada-ramen.webp | 326,940 | 1440x1080 | highlights.ts (ruta compuesta) |
| platillos/ramen-mixto-480.webp | 62,748 | 480x360 | HomeFeaturedDishes.vue (srcset compuesto) |
| platillos/ramen-mixto.webp | 113,384 | 720x540 | catalog.json, HomeFeaturedDishes.vue (ruta compuesta) |
| platillos/ramen-para-compartir.webp | 185,932 | 960x720 | catalog.json, highlights.ts (ruta compuesta) |
| platillos/refresco-v2.webp | 17,666 | 480x480 | catalog.json |
| platillos/shiori-bao-bulltap.webp | 5,098 | 150x93 | catalog.json |
| platillos/shiori-bao.webp | 9,120 | 157x225 | catalog.json |
| platillos/te-helado-v2.webp | 21,858 | 480x480 | catalog.json |
| servicio-local.webp | 204,188 | 768x1022 | HomePage.vue |
| shojumaru-license.txt | 4,432 | - | Licencia distribuida con su TTF |
| shojumaru-regular.ttf | 71,672 | - | site.css |
| steamer-basket-640.webp | 79,044 | 640x333 | SteamerBook.vue |
| steamer-basket.webp | 266,586 | 1200x624 | SteamerBook.vue |
| steamer-hand-480.webp | 20,922 | 480x320 | SteamerBook.vue |
| steamer-hand.webp | 49,234 | 768x512 | SteamerBook.vue |
| steamer-lid-640.webp | 50,714 | 640x242 | SteamerBook.vue |
| steamer-lid.webp | 194,382 | 1200x454 | SteamerBook.vue |

## Candidatos para revisar con el propietario

Para estas filas, la búsqueda no encontró rutas en el sitio, el generador SEO ni los grupos dinámicos identificados. La confianza se refiere al código actual. Se conservaron todos los archivos. Pueden existir usos en campañas o por URL directa.

| Archivo en public/assets | Bytes | Evidencia, confianza y riesgo | Recomendación |
|---|---:|---|---|
| bamboo.jpg | 47,323 | Sin referencias activas encontradas. Confianza alta para las entradas revisadas; riesgo medio por posibles usos visuales o externos. | Mantener hasta que se apruebe un retiro. |
| banner-dumplings-2400.webp | 395,632 | La carta utiliza los platos de highlights.ts. Confianza alta para el sitio; riesgo medio por posible uso editorial. | Mantener el original y confirmar uso externo. |
| banner-dumplings-960.webp | 70,904 | La carta utiliza los platos de highlights.ts. Confianza alta para el sitio; riesgo medio por posible uso editorial. | Mantener el original y confirmar uso externo. |
| banner-fideos-2400.webp | 241,352 | La carta utiliza los platos de highlights.ts. Confianza alta para el sitio; riesgo medio por posible uso editorial. | Mantener el original y confirmar uso externo. |
| banner-fideos-960.webp | 72,072 | La carta utiliza los platos de highlights.ts. Confianza alta para el sitio; riesgo medio por posible uso editorial. | Mantener el original y confirmar uso externo. |
| banner-ramen-2400.webp | 198,708 | La carta utiliza los platos de highlights.ts. Confianza alta para el sitio; riesgo medio por posible uso editorial. | Mantener el original y confirmar uso externo. |
| banner-ramen-960.webp | 54,462 | La carta utiliza los platos de highlights.ts. Confianza alta para el sitio; riesgo medio por posible uso editorial. | Mantener el original y confirmar uso externo. |
| carta-cucumber-referencia.webp | 61,516 | Posible referencia histórica. Confianza alta para el sitio; riesgo medio para la procedencia. | Mantener como referencia. |
| carta-dumplings.webp | 21,400 | Sin referencias activas encontradas. Confianza alta para las entradas revisadas; riesgo medio por posibles usos visuales o externos. | Mantener hasta que se apruebe un retiro. |
| carta-especialidades.webp | 5,396 | Sin referencias activas encontradas. Confianza alta para las entradas revisadas; riesgo medio por posibles usos visuales o externos. | Mantener hasta que se apruebe un retiro. |
| carta-fideos.webp | 18,598 | Sin referencias activas encontradas. Confianza alta para las entradas revisadas; riesgo medio por posibles usos visuales o externos. | Mantener hasta que se apruebe un retiro. |
| carta-iced-tea-referencia.webp | 37,622 | Posible referencia histórica. Confianza alta para el sitio; riesgo medio para la procedencia. | Mantener como referencia. |
| carta-ramen-referencia.webp | 29,234 | Posible referencia histórica. Confianza alta para el sitio; riesgo medio para la procedencia. | Mantener como referencia. |
| carta-ramen.webp | 9,786 | Sin referencias activas encontradas. Confianza alta para las entradas revisadas; riesgo medio por posibles usos visuales o externos. | Mantener hasta que se apruebe un retiro. |
| cocina.jpg | 70,180 | Sin referencias activas encontradas. Confianza alta para las entradas revisadas; riesgo medio por posibles usos visuales o externos. | Mantener hasta que se apruebe un retiro. |
| dumpling.svg | 5,132 | Sin referencias activas encontradas. Confianza alta para las entradas revisadas; riesgo medio por posibles usos visuales o externos. | Mantener hasta que se apruebe un retiro. |
| entrada-local.mp4 | 5,309,883 | Sin solicitudes en la portada o carta. H.264/AAC, 540x960, 49.16 s. Confianza alta en ausencia de uso en el sitio; riesgo medio por URL pública. | Mantener hasta confirmar contenido y enlaces externos. |
| entrada-local.webp | 42,836 | Sin referencias activas encontradas. Confianza alta para las entradas revisadas; riesgo medio por posibles usos visuales o externos. | Mantener hasta que se apruebe un retiro. |
| logo.jpg | 3,417 | Sin referencias activas encontradas. Confianza alta para las entradas revisadas; riesgo medio por posibles usos visuales o externos. | Mantener hasta que se apruebe un retiro. |
| platillos/agua-pura.webp | 1,524 | Sin referencias activas encontradas. Confianza alta para las entradas revisadas; riesgo medio por posibles usos visuales o externos. | Mantener hasta que se apruebe un retiro. |
| platillos/agua-sabor.webp | 1,200 | Sin referencias activas encontradas. Confianza alta para las entradas revisadas; riesgo medio por posibles usos visuales o externos. | Mantener hasta que se apruebe un retiro. |
| platillos/refresco.webp | 1,492 | Sin referencias activas encontradas. Confianza alta para las entradas revisadas; riesgo medio por posibles usos visuales o externos. | Mantener hasta que se apruebe un retiro. |
| platillos/te-helado.webp | 2,060 | Sin referencias activas encontradas. Confianza alta para las entradas revisadas; riesgo medio por posibles usos visuales o externos. | Mantener hasta que se apruebe un retiro. |
| plato.jpg | 72,472 | Sin referencias activas encontradas. Confianza alta para las entradas revisadas; riesgo medio por posibles usos visuales o externos. | Mantener hasta que se apruebe un retiro. |
| vapor.svg | 530 | Sin referencias activas encontradas. Confianza alta para las entradas revisadas; riesgo medio por posibles usos visuales o externos. | Mantener hasta que se apruebe un retiro. |

## Entrega y prioridad

- La foto principal se descubre desde HTML con preload responsivo; la imagen conserva prioridad alta y dimensiones. La variante de 768 px se eligió en la corrida a 390 px.
- Los destacados de portada conservan lazy y decodificación asíncrona. La densidad y el ancho determinan la variante.
- Cesta, tapa y mano cargan en la primera entrada. En un hash o una recarga que abre directo, se omiten las descargas de la cubierta.
- Las miniaturas del catálogo conservan lazy. El destacado de la carta pide cada foto al visitarla.
- La casa conserva dos fotos con lazy. El póster se asigna a menos de 300 px de la vista. mesa-local.mp4 conserva controles, reproducción inline y preload none, y solo se descargó al reproducir.
- Shojumaru y Chakra Petch siguen como TTF locales, 71 672 y 78 384 bytes. Arial viene del sistema. Se conservan las licencias.
- No se identificaron hojas CSS ni componentes completos con evidencia suficiente para retirarlos. Ver [revisión CSS](REVISION_CSS.md).

## Derivadas nuevas

Todas proceden de los WebP originales del mismo directorio, con Pillow instalado, redimensionado LANCZOS y salida WebP de calidad 86. Se conservó el canal alfa de las partes de la vaporera. Se inspeccionaron capturas comparativas a densidad 2×.

| Original | Derivada | Bytes de archivo, original → derivada |
|---|---|---:|
| steamer-basket.webp | steamer-basket-640.webp | 266 586 → 79 044 |
| steamer-lid.webp | steamer-lid-640.webp | 194 382 → 50 714 |
| steamer-hand.webp | steamer-hand-480.webp | 49 234 → 20 922 |
| platillos/portada-dumplings.webp | platillos/portada-dumplings-720.webp | 166 230 → 93 302 |
| platillos/ramen-mixto.webp | platillos/ramen-mixto-480.webp | 113 384 → 62 748 |
| platillos/fideos-mesa.webp | platillos/fideos-mesa-720.webp | 185 510 → 101 796 |
