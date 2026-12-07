# Auditoría de rendimiento visual

## Qué es y qué no es
Todo lo de este documento son **mediciones de laboratorio locales** (Chrome en esta máquina, `localhost`, con red y CPU simuladas por CDP). **No son métricas de usuarios reales** (no hay CrUX, RUM ni Vercel Analytics consultados; no se accedió a producción). No se calculó ninguna puntuación Lighthouse.

## Cómo se midió
- `dist/` vigente (compilado el 2026-12-03 18:19, posterior al último cambio en `src`, 18:09) servido con `vite preview` en 5182 (servidor propio). Se usó `dist` porque el servidor de desarrollo sirve módulos sin empaquetar y no representa producción.
- Caché desactivada. Perfil "Slow 4G": 1,6 Mbps de bajada, 750 kbps de subida, 150 ms de latencia, CPU ×4. Viewport 390×844.
- `PerformanceObserver` para `layout-shift`, `largest-contentful-paint`, `longtask`; recursos con `transferSize`.

## Resultados

| Escenario | Carga | FCP | LCP | CLS | Peso | Solicitudes | Tareas largas |
|---|---|---|---|---|---|---|---|
| Home, sin límite | 102 ms | 92 ms | 124 ms | 0,0053 | 784 KB | 14 | 0 |
| Home, Slow 4G + CPU ×4 | 4 438 ms | 652 ms | **3 452 ms** | 0,0053 | 784 KB | 14 | 0 |
| Menú, sin límite | 86 ms | 88 ms | 88 ms | 0,0308 | 695 KB | 11 | 0 |
| Menú, Slow 4G + CPU ×4 | 4 005 ms | 724 ms | **3 724 ms** | 0,0307 | 695 KB | 11 | 1 (89 ms) |
| Abrir la carta (Slow 4G + CPU ×4) | — | — | — | Δ 0 | +565 KB | — | 2 (89, 52 ms) |

- **Experiencia inicial del menú:** la cubierta carga `steamer-basket.webp` (261 KB) y `steamer-lid.webp` (190 KB), más las dos fuentes locales (≈ 77 + 70 KB) antes de poder interactuar. Tocar la cubierta toma 2,5 s hasta ver la carta aunque la red sea inmediata (MOT-01); en Slow 4G fue 2 559 ms, es decir, la espera es de animación, no de red. Tras abrir se descargan 565 KB más (fotos de platillos).
- **Home:** los recursos más pesados de la carga fueron `fideos-mesa.webp` (181 KB), `portada-dumplings.webp` (163 KB), `ramen-mixto.webp` (111 KB) y `portada-fideos-768.webp` (106 KB, hero con `srcset`). No se verificó qué elemento usa cada una ni cuál es el elemento LCP; que fotos fuera del primer pliegue compitan con el hero es una hipótesis (H). En Slow 4G el LCP queda en 3,45 s.
- **Estabilidad del layout:** CLS 0,031 en el menú (lab) por el cambio de fuente en la cabecera; sin desplazamientos al abrir, agregar o cambiar cantidades.
- **Reposo de la cubierta:** `requestAnimationFrame` a ~60 fps con un canvas de 390×780 (PERF-03). No se midió consumo de CPU, GPU ni batería.
- **Reduced motion:** carta utilizable en 76 ms, 0 animaciones activas.

## Imágenes y activos (tamaños en `public/assets`, que es lo que sirve Vercel)
- Bien: WebP en platos y banners, `srcset` en banners (960/2400) y en el hero (768/1440), `width`/`height` declarados, `loading="lazy"` y `decoding="async"` en fotos de platillo y galería, `fetchpriority="high"` en el hero, fuentes locales (≈ 70–78 KB cada una) con `font-display: swap`, video `preload="none"`.
- Revisar: `banner-dumplings-2400.webp` 386 KB, `portada-ramen.webp` 319 KB, `portada-fideos.webp` 263 KB, `steamer-basket.webp` 260 KB, `steamer-lid.webp` 189 KB.
- Sin uso: `entrada-local.mp4` 5,2 MB (no referenciado en `src`, `index.html` ni `menu.html`) y posiblemente `carta-*-referencia.webp`, `cocina.jpg`, `plato.jpg` (no verificado). `mesa-local.mp4` 8,1 MB se carga solo al reproducir.
- Fuentes: Shojumaru y Chakra Petch se declaran con `font-display: swap`, sin `preload` (PERF-02).

## Animaciones y repintados
Ver `AUDITORIA_ANIMACIONES.md`. Resumen: casi todo es `transform`/`opacity`; las excepciones son `filter`/`background-color` en `stage-light` (una vez), el canvas de vapor y la animación ligada al scroll de las fotos de platillo. No se grabó un perfil de fotogramas ni se probó en un teléfono real.

## Recomendaciones (propuestas, sin aplicar)
1. Versiones móviles de `steamer-*.webp` y de los `portada-*` (PERF-01).
2. `preload` de la fuente display y de la imagen de la cubierta; revisar `lazy` en las fotos justo bajo el primer pliegue del home.
3. Retirar o enlazar `entrada-local.mp4`.
4. Medir en producción real (Vercel Analytics/Speed Insights o CrUX) antes de fijar metas; los números de este informe solo permiten comparar antes/después en la misma máquina y perfil.

## Limitaciones
Una sola ejecución por escenario (sin mediana); sin navegador móvil real; el throttling de CPU de escritorio no modela GPU ni memoria de un teléfono económico; solo Chrome.
