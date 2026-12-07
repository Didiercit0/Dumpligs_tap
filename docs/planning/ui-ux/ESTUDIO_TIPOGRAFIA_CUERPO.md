# Estudio de tipografía de cuerpo (solo exploración)

Skill: `impeccable typeset` (preservar familias confirmadas; mejorar su uso; una segunda familia solo con rol propio; 1rem mínimo; 45–75ch; texto claro sobre oscuro con más interlineado/tracking/peso; cargar solo pesos usados; fuentes de reserva con métricas compatibles; usar cifras tabulares donde convenga).
**No se descargó, instaló ni integró ninguna fuente. No se reemplazan Shojumaru ni Chakra Petch.** La decisión final es tuya.

## 1. Estado actual (verificado en código y metadatos)
| Rol | Familia | Archivo | Peso | Formato |
|---|---|---|---|---|
| Títulos y wordmark | **Shojumaru** 400 (OFL; diseñador Astigmatic; subsets latin/latin-ext) | `public/assets/shojumaru-regular.ttf` (69 KB) | 400 | TTF, `font-display: swap` |
| Controles y totales | **Chakra Petch** 700 (OFL; Cadson Demak; latin, latin-ext, thai, vietnamese) | `public/assets/chakra-petch-bold.ttf` (≈ 77 KB) | 700 | TTF |
| Cuerpo | **Arial/Helvetica** (`--sans`) | sistema | 400/700 | sin archivo |
| Texto chino (饺子, 餃子) | fuente del sistema (`lang="zh"`, `lang="zh-Hant"`) | — | — | — |

Observaciones: ambas fuentes de marca se sirven como **TTF** (no WOFF2) y el detector marca `overused-font` en el cuerpo (Arial). Cualquier decisión de cuerpo debe **dejar el CJK en una fuente de reserva**: 饺 (simplificado) no pertenece al juego japonés; una fuente de cuerpo con subset japonés no resolvería el texto chino.

## 2. Las tres opciones

| | **1 · Arial (referencia)** | **2 · Figtree** | **3 · Zen Kaku Gothic New** |
|---|---|---|---|
| Referencia oficial | Monotype (fuente de sistema) | Google Fonts: https://fonts.google.com/specimen/Figtree · repo: https://github.com/erikdkennedy/figtree · metadatos leídos de https://github.com/google/fonts/tree/main/ofl/figtree | Google Fonts: https://fonts.google.com/specimen/Zen+Kaku+Gothic+New · repo: https://github.com/googlefonts/zen-kakugothic · metadatos de https://github.com/google/fonts/tree/main/ofl/zenkakugothicnew |
| Diseñador / año | Monotype | Erik Kennedy · agregada a Google Fonts 2022-07-21 | Yoshimichi Ohira · 2021-10-22 |
| **Licencia comercial** | Licencia propietaria de Monotype, incluida con el sistema operativo. **No se puede alojar un archivo propio**; se usa la que tenga el dispositivo. | **SIL Open Font License 1.1** (verificado: OFL.txt, "Copyright 2022 The Figtree Project Authors"). Uso comercial, alojamiento propio y redistribución permitidos; no se vende la fuente sola y las derivadas llevan la misma licencia. | **SIL OFL 1.1** (verificado: OFL.txt, "Copyright 2022 The Zen Kaku Gothic Project Authors"). Mismos términos. |
| Pesos | Regular y Bold (del sistema) | **Variable 300–900** (eje `wght`), con cursiva variable | **300, 400, 500, 700, 900** (estáticos, sin cursiva) |
| Idiomas / subsets declarados | los del sistema | `latin`, `latin-ext` | `latin`, `latin-ext`, `cyrillic`, `japanese` |
| **Español, acentos, `$`, ¿ ¡** | Sí | Sí: `latin` incluye á é í ó ú ñ ü ¿ ¡ y `$` *(por subset; no se verificó glifo por glifo)* | Sí por `latin`/`latin-ext` *(ídem)* |
| Cifras tabulares (precios) | `tnum` según plataforma; Arial muestra cifras casi tabulares por diseño | **No verificado**: probar `font-variant-numeric: tabular-nums` con una copia local | **No verificado**: ídem |
| Legibilidad móvil (14–16 px) | Buena; conocida, pero genérica y con variación entre Windows/Android/iOS (Arial no existe en Android: se sustituye por Roboto/Liberation) | Geométrica, de buen tamaño de ojo; **no probada en dispositivo** | Gótica clara; trazo uniforme; **no probada en dispositivo**; en bloque de cuerpo largo su ritmo difiere del latino típico |
| Legibilidad de precios y descripciones | Aceptable | Muy probable buena (cifras abiertas); por validar | Probable buena; por validar |
| Compatibilidad con Shojumaru + Chakra Petch | Neutra, sin carácter propio (el único elemento sin identidad) | Neutral-cálida: contrasta con el pincel de Shojumaru sin competir y no repite el aire técnico de Chakra Petch | Su herencia de gótica japonesa **resuena** con el sello 餃子 y con el carácter de Shojumaru; riesgo de sobre-tematizar |
| Rendimiento | 0 KB | **Una fuente variable** (1 archivo, 300–900); peso **no medido** (depende del subset latino en WOFF2) | **Varios archivos estáticos** (uno por peso usado); peso **no medido**; hay que **excluir el subset japonés** (muy pesado) y servir solo latín |
| Alojamiento local | No aplica | Sí (OFL) | Sí (OFL) |
| Fuente de reserva con métricas | Arial/Helvetica | Arial con `size-adjust`/`ascent-override` a calcular | Ídem |
| Pesos recomendados | 400 y 700 (actual) | **400, 500 y 700** (cuerpo, etiquetas, precios) | **400, 500, 700** |
| Ventajas | Cero carga; ningún riesgo | Identidad ligeramente mejor sin romper la marca; 1 archivo; legible; OFL | Personalidad con sentido cultural; legible; OFL |
| Desventajas | Genérico; renderiza distinto por sistema; sin cifras controlables | Es una fuente de moda: menos distintiva por sí sola | Varios archivos; menos familiar para lectura larga; riesgo de confusión con el CJK del sistema; requiere subset latino |

## 3. Recomendación (no vinculante)
**Opción 2 (Figtree)** como candidata principal: mejora la lectura y la identidad con riesgo bajo, una sola fuente variable y licencia clara. La **opción 3** es la apuesta con más carácter; solo conviene si la prueba visual confirma que no cansa en las descripciones. **Quedarse en Arial** es válido hasta decidir (D7).

## 4. Muestras comparativas
Archivo: `docs/planning/ui-ux/muestras/tipografia-cuerpo.html`. Muestra los **mismos textos reales** del sitio (titular del hero, introducción, platillos con precios, descripciones, dirección y horario, total del ticket, indicaciones) en tres columnas, sobre negro y sobre crema, más una línea de acentos/símbolos y una línea de cifras tabulares.
- Ábrelo en tu navegador. **Figtree y Zen Kaku Gothic New se piden a Google Fonts solo al abrirlo** (Google recibe tu IP); en el sitio real se alojarían localmente.
- **Qué comprobé yo y qué no:** validé la maquetación (sin desborde a 1440 y 390; Shojumaru y Chakra Petch cargaron de los archivos locales) **con las peticiones a Google bloqueadas** para respetar "no descargar fuentes". Por eso **no vi cómo se renderizan las opciones 2 y 3** (en mi prueba las tres columnas salieron en Arial). Si me autorizas a cargarlas desde Google en una pestaña de prueba, puedo revisar el render y medir las cifras tabulares.
- Las celdas de "no verificado" de la tabla (cifras tabulares, peso en KB, legibilidad en móvil) se cierran con esa prueba y con una copia local en la Etapa 4 (Bloque F), nunca antes de tu aprobación.

## 5. Si se aprueba una opción (plan de Bloque F)
1. Descargar los archivos de la fuente elegida **desde su fuente oficial** y guardar su `OFL.txt` junto a ellos (como ya se hace con Shojumaru y Chakra Petch).
2. Subset latino (`latin`, `latin-ext`), formato **WOFF2**, solo pesos usados.
3. `@font-face` con `font-display: swap`, `size-adjust` y métricas de reserva (reduce el CLS 0,031 medido), `preload` de la variante de cuerpo.
4. `--sans` pasa a `"<elegida>", Arial, Helvetica, sans-serif`; **CJK** con pila propia (`"Noto Sans SC"`, `"PingFang SC"`, `"Microsoft YaHei"`).
5. `font-variant-numeric: tabular-nums` en precios, totales y cantidades (comprobar soporte).
6. `text-wrap: pretty` en cuerpo y `balance` en titulares; medida 45–75ch en descripciones; texto crema sobre negro con +0,02em de tracking y +0,05 de interlineado.
7. Aviso de licencia: Shojumaru declara un **Reserved Font Name**; antes de convertir o subsetear sus archivos, revisar el `OFL.txt` incluido (`shojumaru-license.txt`) para no incumplir las condiciones de nombre de versiones modificadas.
8. Aceptación: sin FOIT; CLS ≤ 0,01; precios alineados; sin regresión de desborde con la fuente del navegador al 200 %.

## 6. Decisión que necesito de ti
**D7:** ¿Arial, Figtree o Zen Kaku Gothic New? Puedes pedirme antes la prueba visual con las fuentes cargadas.
