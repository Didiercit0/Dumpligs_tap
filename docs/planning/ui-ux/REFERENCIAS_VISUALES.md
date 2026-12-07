# Referencias visuales (inspiración, no copia)

**Cómo se obtuvieron.** Tuve navegación externa. Abrí cada sitio con Playwright (Chrome, sesión aislada, sin credenciales), comprobé que responde y **miré las capturas** a 1440 px y, cuando indico, a 390 px. Las capturas fueron temporales y **no se guardaron en el repositorio** (son material de terceros). Las descripciones son lo que vi el 2026-12-04; los sitios cambian.
**Límites:** (1) mi segundo lote de visitas (menús de pedido de P.F. Chang's, Panda Express, Din Tai Fung/Wagamama y Ippudo) **fue denegado por el modo automático** (incluía clics en banners de cookies de sitios de terceros) y **no lo reintenté**; (2) Shake Shack devolvió 403; (3) Momofuku y Sweetgreen mostraron ventanas de consentimiento/suscripción que tapaban la página, así que **no los uso**. Por eso **no tengo referencias verificadas de interfaces de pedido en vivo** (controles de cantidad y navegación por categorías); para ese punto cito estándares, no sitios (sección 3).
Nada de aquí es una propuesta implementada.

## 1. Referencias verificadas

### R1 · Din Tai Fung (EE. UU.) — https://dtf.com/en-us
*(`https://www.dintaifungusa.com/` redirige aquí; respuesta 200.)*
- **Qué vi (1440):** hero a pantalla completa con foto real de una **vaporera de bambú y una mano** destapándola, sobre negro; caracteres chinos rojos grandes de trazo pincel; dos CTA en píldora (**"Reserve" rojo sólido** y **"Order" de contorno**); partículas rojas decorativas; barra roja superior; navegación centrada en mayúsculas.
- **Inspira:** composición foto-primero con la **vaporera como protagonista** (idéntica a nuestra idea), dupla de CTA rojo sólido + contorno, y rojo sobre negro como identidad.
- **Adaptación a Dumplings Tap:** hero con nuestra foto real del plato, vapor sutil de una sola pasada, "Armar mi pedido" (rojo sólido) + "Cómo llegar" (contorno), y sello 饺子 propio. La vaporera del menú ya es nuestra versión de esa idea.
- **No copiar:** sus caracteres de marca, el campo de destellos rojos (decoración sin propósito y animación continua), el layout de navegación centrada con cuatro textos, ni el tono "tradición/artesanal" de su copy.

### R2 · Wagamama — https://www.wagamama.com/
- **Qué vi (1440 y 390):** fondo negro con cortina roja y foto del plato; titular blanco grande; **botón rojo sólido** y CTA de contorno blanco en la cabecera ("book a table"); en móvil, cabecera de logotipo + menú hamburguesa; carrusel con puntos.
- **Inspira:** uso profesional del **negro dominante con rojo como acción**; la cabecera con un único CTA de contorno; jerarquía simple (titular → texto corto → botón).
- **Adaptación:** cabecera con "Pedir" como contorno en escritorio y compacto en móvil; CTA rojo en el hero; titular en Shojumaru en lugar de su sans en minúsculas.
- **No copiar:** carrusel con avance (nuestro hallazgo UX-04), párrafo largo centrado sobre foto (a 390 px el texto y el aviso de cookies tapan el plato), ni su ventana de cookies a pantalla casi completa en móvil.

### R3 · Ippudo (EE. UU.) — https://www.ippudous.com/
*(`https://www.ippudony.com/` redirige aquí; respuesta 200; vi 1440 y 390.)*
- **Qué vi:** titular gigante condensado en negro con **una sola palabra en rojo** ("CRAVING"), eyebrow en mayúsculas muy espaciadas, foto de ramen en cuenco rojo con **vapor fotografiado**, barra roja arriba. Fondo claro texturizado.
- **Inspira:** la **palabra clave en rojo** dentro del titular (ya lo hacemos con "hechos en casa."), eyebrow espaciado (ya existe) y **vapor real en la foto**; la jerarquía de titular > frase > imagen.
- **Adaptación:** mantener el recurso pero sobre negro; si el dueño aporta fotos con vapor real, usarlas en hero y banner (antes que vapor generado).
- **No copiar:** el fondo claro (contradice la regla negro-dominante), el kerning negativo extremo del titular, ni la barra roja superior como elemento (nuestro sistema usa el riel de bambú).

### R4 · Dishoom — https://www.dishoom.com/
- **Qué vi (1440):** negro casi puro; navegación en mayúsculas espaciadas con carrito y botón "Book a table" de contorno; un bloque centrado con una **cita breve** en serif sobre negro; aviso de cookies como tarjeta discreta abajo a la derecha.
- **Inspira:** un **momento editorial de una sola frase** sobre negro (para nuestra sección de identidad, usando **una cita real** del dueño, no inventada), icono de carrito en la cabecera, cookies no invasivas.
- **Adaptación:** sección "La casa": una frase real en Shojumaru o en el cuerpo elegido sobre negro, con una foto real al lado.
- **No copiar:** su serif ornamentada ni la identidad india; el mayúsculas con tracking en toda la navegación (menos legible en móvil).

### R5 · Ichiran — https://ichiran.com/
- **Qué vi:** el sitio es un **escenario ilustrado** de un mostrador con rótulos de madera (la interfaz es el local); al entrar muestra una ventana promocional.
- **Inspira:** que la **cultura del lugar se pueda sentir en la interfaz**; para nosotros, el riel de bambú y el sello hacen ese trabajo con mucha menos carga.
- **No copiar:** UI ilustrada completa, modal al entrar, peso y complejidad.

## 2. Candidatas sin revisar (aparecieron en búsquedas; no abiertas, no se afirma nada sobre su diseño)
- https://order.toasttab.com/online/tampopo-ramen
- https://order.toasttab.com/online/umamimadison
- https://order.online/en-CA/store/kung-fu-little-steamed-buns-ramen-new-york-24144
- https://www.sitebuilderreport.com/inspiration/restaurant-websites
- https://dorik.com/blog/restaurant-website-examples

(Son páginas de pedido de terceros y artículos recopilatorios; no las usé como evidencia de diseño.)

## 3. Estándares verificados que sustentan los patrones de menú
Leídos el 2026-12-04 (los resumió un sub-agente de lectura; son fuentes públicas):
- **Tamaño de objetivo mínimo (WCAG 2.2, 2.5.8, AA):** 24×24 px CSS con excepción de espaciado (círculo de 24 px sin cruce con otros objetivos): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html. Sustenta el control de cantidad ≥ 44 px (buena práctica) y que los controles de cantidad no queden pegados.
- **Pausar, detener, ocultar (2.2.2, nivel A):** contenido que se actualiza solo y corre en paralelo necesita mecanismo de pausa: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html. Sustenta el control manual/pausa del carrusel.
- **Steppers (HIG de Apple):** https://developer.apple.com/design/human-interface-guidelines/steppers — la URL responde, pero **el contenido no se pudo extraer**; no cito nada de su texto.

## 4. Resumen por tema pedido
| Tema | Referencia verificada | Qué falta |
|---|---|---|
| Rojo y negro profesional | R1, R2 (R3 en parte) | — |
| Foto gastronómica sobre fondo oscuro | R1, R2 | — |
| Hero expresivo | R1, R3 | — |
| Animación gastronómica | R1 (destellos: **no** copiar), R3 (vapor fotografiado) | Referencia de vapor animado en vivo |
| Tipografía y jerarquía | R2, R3, R4 | — |
| Menú digital intuitivo, controles de cantidad, navegación por categorías | **Ninguna verificada** | Revisar 2–3 sitios de pedido en vivo (requiere tu autorización para visitarlos con clics de cookies) |

## 5. Wireframes que traducen las referencias a Dumplings Tap
Ver `PROPUESTA_HOME_FINAL.md` (hero C, "De la carta", "La casa", sucursales) y `PROPUESTA_MENU_FINAL.md` (cabecera, fila de platillo, stepper, ticket). Las referencias **no** sustituyen esos diseños: son contexto.
