# Dirección aprobada — Dumplings Tap (Etapa 3.1)

Estas decisiones son la dirección oficial. **Autorizan propuestas, no implementación.** Documentos de esta etapa: `PROPUESTA_HOME_FINAL.md`, `PROPUESTA_MENU_FINAL.md`, `PROPUESTA_VAPORERA_COMBINED.md`, `ESTUDIO_TIPOGRAFIA_CUERPO.md`, `REFERENCIAS_VISUALES.md`, `PROPUESTA_SISTEMA_VISUAL.md`, `MAPA_DE_IMPLEMENTACION_ETAPA_4.md`, `PLAN_RESPALDO_GIT.md`. Los informes de `docs/audits/` y los de la Etapa 3 se conservan como evidencia histórica.

## 1. Decisiones registradas
| Tema | Decisión |
|---|---|
| Página principal | **Alternativa C — Evolución creativa** |
| Menú digital | **Alternativa B — Evolución visual** |
| Vaporera | **V1 + V3**: apertura rápida y omitible, y animación solo en la primera entrada de cada sesión |
| Tipografía del cuerpo | **Explorar** (3 opciones), sin implementar ni descargar nada; decisión final pendiente |
| Identidad cromática | **Rojo y negro: requisito obligatorio de marca** |
| Identidad comercial | Se conserva **Dumplings Tap** |
| Enfoque | **Evolución de marca, no rebranding** |

## 2. Regla obligatoria: el rojo y el negro son identidad comercial
El rojo y el negro se usan en los establecimientos físicos de Dumplings Tap. Su conservación **no es una preferencia estética**: es un requerimiento. Prevalece sobre cualquier recomendación de Taste, Impeccable o Emil.

### 2.1 Valores reales vigentes (fuente: `DESIGN.md` y `src/styles/site.css`)
| Rol | Token | Valor |
|---|---|---|
| Negro / tinta (fondo predominante) | `--ink` | `#171411` |
| Rojo de marca (énfasis, CTA) | `--red` | `#ef594b` |
| Rojo profundo (bloques, botón sobre crema) | `--deep` | `#a52e25` |
| Rojo del wordmark ("Tap") | (literal) | `#ff7765` |
| Crema (texto sobre negro, ticket, legibilidad) | `--cream` / `--paper` | `#fff4df` / `#f6ead5` |
| Texto secundario | `--body` | `#e1cdb8` |
| Línea | `--line` | `#51443a` |

### 2.2 Verificación contra el espacio físico
Muestreo aproximado (dos o tres recortes por foto con `ffmpeg`, sin conclusiones fuertes) de las fotos reales del local (`cocina.jpg`, `entrada-local.webp`): vigas y columnas rojas ≈ RGB (145–162, 57, 41–59) (con sombra) y cortinas rojas ≈ RGB (234, 52, 78). Es decir, el rojo físico oscila entre un **ladrillo oscuro** (cercano a `--deep #a52e25`) y un **carmesí vivo** (más saturado que `--red #ef594b`, que es algo más coral). Conclusión: la pareja actual (`--red` vivo + `--deep` profundo) **cubre la familia del local**; no se propone cambiar ningún valor. Un posible ajuste hacia un carmesí más fiel al rótulo físico queda como **decisión opcional D-C1**, a aprobar por el dueño con una muestra del color real (p. ej. el pantone del rótulo).

### 2.3 Reglas de uso (válidas para todo el plan)
1. El **negro (`--ink`) domina** fondos y ambientes. Se permiten texturas y luz oscuras (humo, sombra, grano muy sutil), nunca fondos blancos, pasteles ni minimalismo claro.
2. El **rojo** es el color de énfasis y de acción: CTA principal, palabra clave del titular, sello, indicadores activos. No se introducen colores dominantes nuevos.
3. El **crema** es complementario: texto, ticket de pedido, superficies de lectura.
4. **Verde** (`#365749`): se mantiene solo en "Continuar en WhatsApp" (acción que sale del sitio). Es un color semántico, no de identidad.
5. Si un par de colores falla accesibilidad, el ajuste se hace **dentro de la misma familia** y **requiere aprobación previa**. Hoy el único caso medido: `--red #ef594b` sobre crema `#fff4df` da **3,11:1** (no válido para texto normal; sí sobre negro: 5,42:1). Propuesta: usar `--deep #a52e25` (6,38:1) para texto rojo sobre crema, sin tocar `--red`.
6. Fotografías y recursos gráficos reales se conservan; no se inventan ni se generan.

## 3. Cómo incorporar la regla a DESIGN.md y CLAUDE.md (propuesta; NO aplicada)

### 3.1 Texto propuesto para `DESIGN.md` (nueva sección "Identidad cromática obligatoria")
> **Identidad cromática obligatoria.** El negro (`--ink #171411`) y el rojo (`--red #ef594b`, `--deep #a52e25`) son los colores de los establecimientos físicos de Dumplings Tap y son requisitos de marca. El negro predomina en fondos; el rojo marca identidad, énfasis y acción; el crema (`--cream #fff4df`, `--paper #f6ead5`) es complementario (texto, ticket). No se sustituyen por paletas de skills ni se introducen colores dominantes nuevos. Ajustes por accesibilidad solo dentro de la misma familia y con aprobación del dueño. Verde `#365749`: solo acción externa a WhatsApp.
> Corrección pendiente de la sección "Observaciones": los colores hex literales distintos son **108** (146 usos) frente a 73 usos de `var()`.

### 3.2 Texto propuesto para `CLAUDE.md` (nueva regla bajo "Reglas inamovibles")
> **Identidad cromática (obligatoria).** Rojo (`--red`, `--deep`) y negro (`--ink`) son identidad comercial de los locales físicos. Ninguna skill (Taste, Impeccable, Emil) puede sustituirlos, atenuarlos ni cambiar su predominio. Un par que falle accesibilidad se ajusta dentro de su familia solo con aprobación escrita. Cualquier tarea de diseño debe indicar cómo preservó esta regla en su bloque "Skills usadas".
> **Conflicto conocido añadido:** las "house rules" de Taste (páginas claras fuera de tecnología, sin pies de foto, una sección por pantalla) se descartan cuando chocan con DESIGN.md.

Aplicar estos cambios requiere tu autorización (Bloque 0 o inicio de la Etapa 4).

## 4. Qué se conserva (lista corta)
Wordmark de dos líneas y logo; Shojumaru y Chakra Petch; paleta rojo/negro/crema; sello 饺子; foto girada del hero; fotografías reales (platillos, local, equipo, mesa); vaporera (acortada, no eliminada); ticket de papel claro; flujo a WhatsApp y su mensaje; copy factual; sucursales existentes (la tercera sigue sin datos).

## 5. Instrucciones concretas de las skills aplicadas en esta etapa
| Skill | Qué se aplicó (y qué se descartó) |
|---|---|
| **design-taste-frontend** (ya cargada; reinvocada, "instructions unchanged") | Aplicado: el negocio es un *place* → fotografía primero, un hecho duro en la primera pantalla, una acción principal por pantalla, "momentos" de tipo/foto (no efectos de shader), barra de acción móvil, flujo de hover (foto 1,02–1,03, enlaces que se subrayan), hero que entra una vez. Descartado por DESIGN.md: fondo claro, sin pies de foto, una sección por pantalla, "sin loops". |
| **impeccable** (`typeset` + `shape`) | `typeset`: auditar roles tipográficos antes de proponer; 1rem mínimo; 45–75ch; `text-wrap: balance` en titulares y `pretty` en cuerpo; compensar texto claro sobre oscuro (+interlineado, +tracking, +peso); cargar solo pesos usados y métricas de reserva; no tocar CJK. `shape`: briefs por superficie (Persuade = home; Operate = menú) con criterios de aceptación. Modo Persuade permite voz tipográfica y composición fuerte; Operate prioriza precisión. |
| **emil-design-eng** | Marco ¿anima? → propósito → curva → duración; curvas `--ease-out`/`--ease-in-out`/`--ease-drawer`; `scale(.97)` en `:active`; nunca `ease-in`; un menú usado a diario no puede esperar 2,5 s; formato Before/After. |
| **playwright-cli** | Sesiones aisladas; capturas de referencias y activos; medición de datos del catálogo; validación de la página de muestras tipográficas (con Google Fonts **bloqueado** para respetar "no descargar fuentes"). |

## 6. Límites de esta etapa
Sin implementación, sin compilar, sin tocar `src/`, `dist/`, `.openai/`, `catalog.json`, `useOrder.ts`, `CLAUDE.md`, `DESIGN.md` ni `PRODUCT.md`. Tercera sucursal: pendiente de datos reales.
