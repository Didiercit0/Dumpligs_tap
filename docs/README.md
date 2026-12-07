# Documentación de Dumplings Tap

Empieza desde el [README del proyecto](../README.md) para instalar, ejecutar o compilar la web.

| Si necesitas… | Consulta |
| --- | --- |
| Actualizar platillos, precios, sucursales, fotos o videos | [Guía de operación](operacion/README.md#mantener-la-carta-y-la-portada) |
| Preparar GitHub o publicar en Cloudflare Pages | [GitHub y despliegue](operacion/README.md#preparar-github) |
| Entender a quién sirve la web y cómo funciona el pedido | [Contexto de producto](../PRODUCT.md) |
| Consultar colores, tipografías, componentes y movimiento | [Identidad y diseño](../DESIGN.md) |
| Trabajar con Codex o Claude Code | [Instrucciones y skills](#instrucciones-y-skills) |
| Buscar las pruebas, las capturas o los resultados de un bloque | [Implementación y validación](implementation/ui-ux/README.md) |

## Arquitectura

Vite genera la portada, la carta, las páginas legales y el 404 como entradas separadas. Vue compone la portada y la carta. La selección del pedido funciona en el navegador y se convierte en un mensaje editable de WhatsApp.

| Ruta | Responsabilidad |
| --- | --- |
| [vite.config.ts](../vite.config.ts) y [src/entries/](../src/entries/) | Entradas de la compilación y montaje de páginas. |
| [src/pages/](../src/pages/) | Composición de la portada y la carta. |
| [src/features/menu/](../src/features/menu/) | Catálogo, vaporera, carrusel, controles y pedido. |
| [src/data/](../src/data/) | Datos comerciales compartidos. |
| [src/styles/](../src/styles/) | Estilos compartidos y de la portada. |
| [public/assets/](../public/assets/) e [images/](../images/) | Recursos del sitio y originales de referencia. |
| [build/site-seo.ts](../build/site-seo.ts) | Metadatos, datos estructurados, `robots.txt` y sitemap. |

## Instrucciones y skills

| Archivo o carpeta | Uso |
| --- | --- |
| [AGENTS.md](../AGENTS.md) | Instrucciones de Codex para todo el repositorio. Permanece en la raíz para la carga automática. [Guía de Codex](https://learn.chatgpt.com/docs/agent-configuration/agents-md) |
| [CLAUDE.md](../CLAUDE.md) | Instrucciones de proyecto para Claude Code. Permanece en la raíz y enlaza este índice. [Guía de Claude Code](https://code.claude.com/docs/en/memory) |
| `.agents/skills/` | Skills de Codex instaladas en el proyecto. [Ubicaciones de instalación](https://developers.openai.com/api/reference/cli) |
| `.claude/skills/` | Skills de Claude Code instaladas en el proyecto. [Ubicaciones de instalación](https://code.claude.com/docs/en/skills#choose-where-skills-load) |
| [skills-lock.json](../skills-lock.json) | Registro de origen y versiones de las skills que cubre el archivo. |

Las skills son herramientas de trabajo. `npm run build` usa TypeScript y Vite, y Cloudflare recibe el resultado de `dist/`. Para compartir el sitio con el cliente, basta con el código, sus recursos y la documentación. Puedes conservar las instalaciones en tu equipo y versionar las skills que quieras compartir con otros colaboradores.

El inventario local encontró 24 carpetas de skills en cada entorno y unos 75 MiB entre ambas copias. Hay archivos diferentes entre las dos instalaciones y el lock registra 22 skills. Revisa los hooks locales y las diferencias antes de consolidar o retirar una instalación. La [verificación inicial de herramientas](audits/preflight/REPORT.md) conserva los resultados de la Etapa 1.1.

## Planificación y decisiones de diseño

Los documentos de [planificación](planning/ui-ux/) guardan el alcance y las decisiones de cada etapa. Consulta la guía de operación para el despliegue vigente.

- [Dirección aprobada](planning/ui-ux/DIRECCION_APROBADA.md) y [mapa de implementación de la Etapa 4](planning/ui-ux/MAPA_DE_IMPLEMENTACION_ETAPA_4.md).
- [Portada](planning/ui-ux/PROPUESTA_HOME_FINAL.md), [menú](planning/ui-ux/PROPUESTA_MENU_FINAL.md) y [vaporera](planning/ui-ux/PROPUESTA_VAPORERA_COMBINED.md).
- [Sistema visual](planning/ui-ux/PROPUESTA_SISTEMA_VISUAL.md), [animaciones](planning/ui-ux/PROPUESTA_ANIMACIONES.md), [estudio tipográfico](planning/ui-ux/ESTUDIO_TIPOGRAFIA_CUERPO.md) y [referencias visuales](planning/ui-ux/REFERENCIAS_VISUALES.md).

## Auditorías

- [Verificación de herramientas](audits/preflight/REPORT.md) y [resumen ejecutivo de UI/UX](audits/ui-ux/RESUMEN_EJECUTIVO.md).
- [Interfaz y accesibilidad](audits/ui-ux/AUDITORIA_UI_UX.md), [dirección artística](audits/ui-ux/AUDITORIA_DIRECCION_ARTISTICA.md), [animaciones](audits/ui-ux/AUDITORIA_ANIMACIONES.md) y [rendimiento](audits/ui-ux/AUDITORIA_RENDIMIENTO.md).
- [Pruebas del pedido](audits/ui-ux/PRUEBAS_FLUJO_PEDIDO.md), [pruebas responsive](audits/ui-ux/PRUEBAS_RESPONSIVE.md) y [plan de mejoras](audits/ui-ux/PLAN_DE_MEJORAS.md).
