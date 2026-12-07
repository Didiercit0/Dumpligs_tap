# Bloque F · Consistencia cromática

## Inventario actualizado

PostCSS analizó las declaraciones de todos los CSS de `src/`, incluidos gradientes y sombras. Se contó cada literal hex y se normalizaron las abreviaturas para contar colores únicos. Las funciones RGB/RGBA, colores con nombre, SVG y los sprites de Canvas se revisaron por separado y quedan fuera del recuento hex.

| Medida | Before | After |
|---|---:|---:|
| Valores hex distintos, incluidos tokens | 111 | 111 |
| Apariciones hex, incluidas definiciones | 176 | 153 |
| Apariciones hex fuera de definiciones | 169 | 143 |
| Valores distintos que aparecen fuera de tokens | 106 | 103 |

Los 108 de la auditoría describían una revisión anterior del código. El alcance y la normalización de este recuento figuran arriba.

| Categoría | Ejemplos en el código actual | Decisión |
|---|---|---|
| Marca | `#171411`, `#ef594b`, `#a52e25`, `#ff7765` | Mismos valores de tinta, rojo, rojo profundo y palabra Tap. |
| Complementos | `#fff4df`, `#f6ead5`, `#e1cdb8`, `#51443a` | Se reutilizan crema y papel en la carta. |
| Semánticos | `#302019` texto en carta, `#674a39` texto secundario, `#553126` etiquetas de opciones, `#365749` WhatsApp | Tres tokens locales de texto. Los estados de la acción de WhatsApp quedan con sus valores actuales. |
| Variaciones justificadas | `#294639` hover de WhatsApp, `#fff8ed` papel del ticket, `#f6ecd9` superficie de la carta | Conservan su rol y valor. |
| Decorativos | Marrones de marcos, sombras y luz del hero. Rampas del banner encima de las fotografías. | Se conservan los valores de encuadre y de contraste asociados a cada contexto. |
| Animación y escena | `#fffaf0`, `#e9d7be`, `#f2c592`, tintes RGBA del vapor | El velo, las partículas y el foco de cubierta conservan su color. |
| Duplicados comprobados | Varias declaraciones de crema, papel y texto local idénticas, con el mismo rol. | Consolidadas. |
| Posibles inconsistencias | `#ff7765` del wordmark y `#ff7668` del hover de la CTA son próximos. También existen cremas con valores diferentes. | Se conservan por corresponder a contextos o resultados visuales distintos. |

## Tokens aplicados

En `src/features/menu/menu.css` se reutilizan `--cream` y `--paper`. El ámbito `.storefront` define `--menu-text: #302019`, `--ticket-secondary: #674a39` y `--option-text: #553126`. Por ejemplo, el borde del selector de sucursal que ya usaba `#674a39` conserva su literal porque su rol es borde.

Se compararon 16 pares de propiedad computada por Playwright con la misma variante, cantidad y estado del ticket. Incluyeron superficies, textos, opciones seleccionadas y sin seleccionar, CTA de WhatsApp y el resumen del mensaje. Todos coincidieron.

## Valores hex por rol predominante

Un valor puede tener roles secundarios. Se asigna a una fila para contabilizar los 111 valores sin repetirlos. En los duplicados se volvió a revisar cada declaración y su función.

- **Marca (4)** · #171411, #a52e25, #ef594b, #ff7765
- **Complementarios (4)** · #51443a, #e1cdb8, #f6ead5, #fff4df
- **Semánticos (9)** · #294639, #302019, #365749, #553126, #674a39, #782a20, #ece0cf, #f6e4d1, #fff8ed
- **Variaciones justificadas de superficies, estados y bordes (61)** · #0d0907, #1f1814, #201714, #211714, #231a16, #241811, #2b1913, #352722, #36231d, #46231b, #52352a, #524033, #593b2d, #632218, #655040, #68241c, #742b20, #762d21, #765f50, #7e3328, #832b21, #842f24, #8b2a20, #933326, #963525, #976b51, #984b3a, #9b422c, #a54c31, #a83327, #a88d71, #a97c68, #ac4932, #ae7865, #bc9c82, #c3a590, #cbb299, #ceb69f, #d7b394, #e6d6bf, #e7d4ba, #ead8ba, #ead8bd, #efd3b8, #f0dfc6, #f1daca, #f1e4d1, #f3e1c8, #f6ecd9, #f8ad75, #f8ad7570, #ff7668, #ffddc0, #fff1da, #fff3df, #fff6e7, #fff7e8, #fff8eb, #fff9ec, #fff9ee, #fffdf7
- **Decorativos (19)** · #00000088, #180d0970, #180d09bf, #180d09ee, #1d100455, #1d120fe0, #20130e, #321c15, #3a1b14, #42201524, #48251d, #5b2a1f, #613529, #703721, #a15d46, #ffc994, #ffd3a8, #ffdfba, #fff6e5
- **Escena y animación (14)** · #000000, #00000000, #000000cc, #120b08, #21100766, #2b1a11, #3a2316, #7a4a2b, #c37561, #e9d7be, #f2c592, #f8e6cc, #ffb59d, #fffaf0

**Valores repetidos:** #302019 (7), #fff6e5 (2), #976b51 (2), #241811 (2), #fff8ed (2), #674a39 (7), #ceb69f (2), #fffdf7 (5), #f6e4d1 (2), #f6ead5 (2), #782a20 (3), #fff4df (11), #f6ecd9 (5), #201714 (3), #ffddc0 (2), #933326 (2), #d7b394 (2), #553126 (4), #f3e1c8 (2), #842f24 (2), #f2c592 (3), #f8e6cc (3), #000000 (2), #a15d46 (5), #ff7668 (2), #ae7865 (4), #742b20 (2), #f8ad75 (2), #a54c31 (2). El recuento incluye usos en otros roles que se conservaron.
