# CLAUDE.md — Doompligs (marca en el código: "Dumplings Tap")

Sitio web + menú digital de un restaurante de dumplings, ramen y fideos en Tapachula, Chiapas. El menú se consulta sobre todo desde el celular, vía códigos QR, y el pedido se confirma por WhatsApp.

> El código, los textos y el SEO usan **"Dumplings Tap"**. "Doompligs" es el nombre del proyecto/carpeta. No renombrar nada sin autorización.

Consulta el [índice de documentación](docs/README.md) para ubicar las guías, las decisiones y las pruebas del proyecto.

## Stack

- Vue 3.5 (`<script setup lang="ts">`) + Vite 8 en modo **MPA** + TypeScript 6. CSS propio. Las pruebas de interfaz se documentan por bloque.
- Páginas HTML en la raíz: `index.html`, `menu.html`, `privacidad.html`, `aviso-legal.html`, `404.html`. Entradas en `src/entries/`.
- `src/pages/` (Home, Menu), `src/features/menu/` (catálogo, pedido, SteamerBook), `src/data/branches.ts`, `src/styles/site*.css`, `src/features/menu/*.css`.
- Datos del menú en `src/features/menu/catalog.json`. Assets en `public/assets/`. SEO en `build/site-seo.ts`. El despliegue actual se describe en la [guía de Cloudflare Pages](docs/operacion/README.md#publicar-en-cloudflare-pages). `vercel.json` contiene la configuración de Vercel.
- Comandos: `npm run dev` (puerto 5173), `npm run build` (`vue-tsc --noEmit && vite build`), `npm run preview`.

## Reglas inamovibles

- No tocar lógica de negocio: `useOrder.ts`, construcción del enlace de WhatsApp, precios, `catalog.json`, `branches.ts`.
- No instalar dependencias ni ejecutar scripts externos sin autorización. No acceder a credenciales ni producción.
- No hacer commit ni push salvo petición explícita.
- Cambios de diseño solo con autorización explícita; antes, auditar y proponer.
- Respetar la identidad documentada en `DESIGN.md`. Si una skill sugiere algo que la contradice, gana `DESIGN.md` (ver "Conflictos").
- **Mobile-first**: se diseña, prueba y aprueba primero a 390 px (y 360/320). Escritorio es secundario. Tap targets ≥ 44 px, texto legible a pleno sol, carga rápida en datos móviles, sin scroll horizontal.
- Todo movimiento respeta `prefers-reduced-motion` (el proyecto ya lo hace; no regresar).

## Las cuatro skills (en `.claude/skills/`)

| Skill | Rol | Cuándo manda |
|---|---|---|
| `design-taste-frontend` (Taste) | Dirección artística, composición, personalidad | Qué se ve y cómo se compone |
| `impeccable` | Calidad visual, accesibilidad, consistencia, UX | Si algo está bien hecho y es usable |
| `emil-design-eng` (Emil Kowalski) | Animaciones, transiciones, microinteracciones, rendimiento | Cómo se mueve y se siente |
| `playwright-cli` | Inspección visual, capturas, pruebas funcionales y responsive | Evidencia de que funciona |

### Tareas integrales de diseño (rediseño de sección/página, nueva pantalla, auditoría completa)

Invocar **explícitamente las cuatro con la herramienta Skill**, en este orden:

1. **Playwright**: capturar el estado actual (390, 768, 1440; ver "Playwright") como línea base.
2. **Taste**: dirección y composición, filtrada por `DESIGN.md`.
3. **Impeccable**: `shape`/`critique`/`audit` antes de editar; `polish` al final.
4. **Emil**: movimiento y microinteracciones; revisión con tabla Before/After (formato que exige esa skill).
5. **Playwright**: capturas posteriores, flujo funcional, responsive, consola sin errores.

### Cambios pequeños

Elegir solo las skills pertinentes y **justificar la selección en una línea**. Guía: texto/espaciado/color → Impeccable (+ Playwright para verificar); hover/transición/animación → Emil (+ Playwright); nueva composición visual → Taste + Impeccable; cualquier cambio visible → verificar con Playwright al menos a 390 px.

### Aplicar, no mencionar

Cada skill invocada se lee y se aplica de verdad (su `SKILL.md` y las referencias que indique). Al cerrar la tarea, incluir un bloque **"Skills usadas"**: skill, qué instrucciones concretas se aplicaron, qué decisión cambió por ello y qué se descartó por conflicto.

## Conflictos conocidos entre skills y el proyecto (resolución por defecto)

1. **Taste vs identidad actual.** Taste prescribe páginas oscuras solo para tech, sin pies de foto, y un `.taste-skill/` con gate propio; el sitio es oscuro y usa `figcaption`. Taste aporta criterio de composición, **no** reemplaza paleta, tipografías ni logotipo de `DESIGN.md`. Sus "house rules" que choquen con la marca se registran y se descartan. Fuera de alcance de Taste mientras no se autorice: sustituir fotos, imponer sistema `system.css`, Node-gate obligatorio.
2. **Taste y Emil sobre animación.** Taste exige hero de entrada y "momentos"; Emil pide preguntar primero si debe animar y evitar animación en acciones frecuentes. En un menú de consulta rápida por QR gana Emil: rendimiento y velocidad antes que espectáculo. Los momentos de Taste solo en la home, nunca en el catálogo/pedido.
3. **Impeccable** usa `PRODUCT.md` y `DESIGN.md`. El launcher `scripts/impeccable` puede **descargar un binario en la primera ejecución**. Si no está disponible, leer las referencias del proyecto directamente. Los hooks de `.claude/settings.local.json` pertenecen al entorno local de Claude Code.
4. **Hook Stop de Taste** ejecuta `gate.mjs` (Node) solo si existe `.taste-skill/build.json`; hoy no aplica.
5. **Impeccable `document`** reescribiría `DESIGN.md`; aquí `DESIGN.md` ya existe: se complementa, no se regenera.
6. **Emil**: al invocarse sin pregunta responde con una sola frase de bienvenida; al revisar exige tabla Before/After.
7. **Proyecto vs skills sobre movimiento**: el sitio ya usa `prefers-reduced-motion`; cualquier propuesta que lo omita se rechaza.

## Playwright

- `playwright-cli` (v0.1.25) está en el PATH. Servir con `npm run dev` (5173) o `npm run preview`; no usar producción.
- Viewports mínimos: **390×844** (principal), 360×740, 768×1024, 1440×900. Probar `menu.html` además a 320.
- Flujos a verificar: Home → "Armar mi pedido"; en el menú abrir la vaporera (SteamerBook), agregar platillo con opciones, ajustar cantidades, elegir sucursal, ver el enlace de WhatsApp generado (**no enviarlo**); abrir "Información"; "Mostrar mapa".
- Guardar capturas fuera del repo o en `.playwright-cli/` (ya está en `.gitignore`).
- Revisar consola/red sin errores, scroll horizontal, tap targets, foco visible y reduced-motion.

## Verificación mínima antes de dar algo por hecho

`npm run build` sin errores + capturas a 390 px del antes/después + resumen "Skills usadas".
