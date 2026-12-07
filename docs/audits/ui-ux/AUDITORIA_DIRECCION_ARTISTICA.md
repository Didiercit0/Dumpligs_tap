# Auditoría de dirección artística (criterio de Taste)

Taste (`design-taste-frontend`) se usó **solo como criterio**: no se ejecutó ningún script ni se creó `.taste-skill/`. Sus "house rules" se filtraron a través de `DESIGN.md`: cuando chocan con la identidad, gana la identidad (ver "Descartado" en `PLAN_DE_MEJORAS.md`). Base visual: capturas de `screenshots/` observadas una por una (home 390/768/1440; menú cerrado y abierto 320/390/768/1440).

Tipo de negocio según Taste: **place** (restaurante al que la gente va), con acción principal "armar el pedido / obtener indicaciones".

## Qué funciona (y por qué conservarlo)

| Aspecto | Observación | Veredicto |
|---|---|---|
| Personalidad de marca | Shojumaru en mayúsculas, "Tap" en rojo, sello 饺子, bordes y sellos de papel; suena a casa de dumplings y no a plantilla. Detector de Impeccable: sin patrones de "UI genérica de IA" relevantes (los 6–8 avisos son rasgos de marca). | **Fuerte** |
| Fotografía | Platos reales, bien encuadrados (fideos con dumplings, cesta de vapor, ramen). La luz cálida concuerda con el fondo tinta. | **Fuerte** |
| Paleta | Tinta `#171411`, crema `#fff4df`, rojo `#ef594b`/`#a52e25`; alterna oscuro / crema / rojo / oscuro a lo largo del home, dando ritmo. | **Fuerte** |
| Escena de la vaporera | Idea memorable y propia: la carta se "destapa". Es el mayor diferenciador frente a un menú digital común. | **Fuerte** (con ajuste de tiempo, MOT-01) |
| Ticket de pedido | Tarjeta clara con tipografía cuidada y total destacado; contrapunto limpio al fondo oscuro. | Bueno |
| Jerarquía del home | h1 grande, un CTA primario ("Armar mi pedido") y uno secundario de texto; tres platos con precio muy legibles. | Bueno |
| Ubicación | Dos sucursales con horarios y "Cómo llegar"; mapa bajo demanda. Honesto y sin ruido. | Bueno |

## Qué podría elevar la calidad (recomendaciones estéticas, no obligatorias)

1. **Coherencia home ↔ menú (E).** El home es oscuro con bloque crema; el menú abierto es crema/claro con banner fotográfico. El paso entre ambos funciona gracias a la vaporera, pero los botones cambian de lenguaje: rojo sólido en el home, texto sin contenedor ("+ Agregar"), verde sólido en el ticket y píldora crema en el banner (UX-03). Un único lenguaje de botones reforzaría la marca.
2. **Presentación de platillos (E).** Algunas filas llevan miniatura de 72 px y otras no; el alineado del nombre cambia entre filas (TASTE-01). Dar a todas el mismo bloque (foto o sello) daría ritmo más limpio. Ya hay varias fotos de platillos en `public/assets/platillos/`; **no inventar fotos** para las que faltan.
3. **Banner del menú (E/UX-05).** En móvil la promoción ocupa la primera pantalla y compite con el catálogo. La promoción es valiosa, pero las categorías y los primeros precios deberían asomar sin scroll.
4. **Aire y ritmo del home (E).** Hay espacio vacío bajo "De la carta" (a 1440 y 768) y una tarjeta huérfana a 768 (UX-07).5. **Repetición del mensaje (E, TASTE-02).** "Hechos en casa / receta original china" se dice en el eyebrow, el h1, la sección "La cocina" y el sello. Reducir la repetición haría más fuerte cada aparición. El copy no se toca sin tu autorización.
6. **Tipografía de cuerpo (E/TOK-01).** Arial/Helvetica es el único elemento tipográfico sin identidad frente a dos tipografías con carácter; el detector lo marca (`overused-font`). Cambiarla es decisión de marca, no un arreglo.
7. **Elementos decorativos.** El borde girado de la foto del hero, el sello rojo y la sombra dura del sello son rasgos de la marca; el detector los marca como `hard-offset-shadow`/`kicker-above-heading`, pero son parte de DESIGN.md y se conservan.
8. **Pies de foto de la galería.** "El equipo de Dumplings Tap", "Alrededor de la mesa", "Listo para servir": Taste recomienda no poner pies de foto. Se descarta por no ser accesibilidad ni identidad rota (aportan contexto al video y las fotos).

## Diferenciación frente a diseños genéricos
Alta. Lo que lo separa de una plantilla: escena de la vaporera, tipografía display con raíces visuales asiáticas, fotografía propia y un ticket con voz de la casa. Lo que lo acerca a lo genérico: la rejilla de tres tarjetas de "De la carta" y el bloque de llamada final son estándar; se sostienen por la fotografía y el color, no por la composición.

## Límites
Evaluación visual propia a partir de capturas en Chrome; sin pruebas con clientes ni comparación con la competencia local.
