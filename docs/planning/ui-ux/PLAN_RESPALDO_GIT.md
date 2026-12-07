# Plan de respaldo y recuperación con Git (solo plan; nada ejecutado)

**Estado de la decisión:** por indicación tuya, **Git queda pospuesto hasta la etapa final**. Este documento deja la estrategia lista y **no ejecuta ningún comando que modifique Git** (no hay commits, ramas, etiquetas, `add`, `stash` ni cambios de configuración). Todas las lecturas se hicieron con `git -c safe.directory=*` por comando, sin tocar la configuración global.

> **Riesgo que asumes al posponer:** hoy el código Vue **no tiene ninguna copia en Git** y el repositorio **no tiene remoto**; si un bloque de la Etapa 4 rompe algo, la única reversión sería manual. Recomendación mínima mientras tanto: la **copia local** del Bloque 0 (D-0). Si prefieres no hacerla, la implementación avanza sin red de seguridad.

## 1. Verificación del repositorio (lecturas ya hechas)
| Hecho | Resultado |
|---|---|
| Repositorio | Propiedad con otro SID: Git muestra *dubious ownership* sin `safe.directory` |
| Rama | Solo `main`; sin otras ramas, sin `stash` |
| Historial | **12 commits**, el último `8dd1f4f` ("Update Site source", 2026-12-02) |
| **Remoto** | **Ninguno configurado**: no hay copia fuera de esta máquina |
| Archivos rastreados | Solo `dist/` (20 archivos del sitio estático anterior: `styles.css`, `order.js`, `motion.js`…) y `.openai/hosting.json` |
| Árbol de trabajo | 3 modificados (`dist/index.html`, `dist/menu.html`, `dist/assets/dumpling.svg`), **6 eliminados** (`.openai/hosting.json`, `dist/styles.css`, `dist/order.css`, `dist/order.js`, `dist/motion.js`, `dist/assets/steamed-dumplings.webp`) y **21 entradas sin rastrear** |
| **No rastreado y no ignorado** | **1 973 archivos**: `.claude/skills` 1 738, `docs/audits` 89, `public/assets` 59, `docs/planning` 15, `src` ≈ 23, `.claude/agents` 5, además de `vite.config.ts`, `vercel.json`, `tsconfig.json`, `skills-lock.json`, HTML raíz, `package*.json`, `build/`, `CLAUDE.md`, `DESIGN.md`, `PRODUCT.md`, `images/` |
| `.gitignore` | **Existe pero está sin rastrear**; ignora `node_modules/`, `dist/`, `.vercel/`, `*.local`, `.playwright-cli/`. `dist/` figura ignorado **y a la vez rastreado** (los archivos ya rastreados siguen rastreados). |
| Ignorados por fuera del repositorio | `.claude/settings.local.json` lo ignora el **gitignore global del usuario** (`~/.config/git/ignore`); `.impeccable/config.local.json` lo ignora `.git/info/exclude` (local). **Ninguno viaja con un clon**: conviene declararlos también en `.gitignore`. |
| Secretos | Búsqueda por **nombre** (`.env*`, `*.pem`, `*.key`, `credentials*`, `*secret*`, `.npmrc`): **sin coincidencias**. No se leyó contenido de archivos de usuario. |
| `.openai/hosting.json` | Configuración de despliegue (`project_id` y `static.directory: "dist"`); no contiene credenciales. Está **eliminado** en el árbol de trabajo. |
| Tamaños | `docs/` 40 MB (capturas), `.claude/` 42 MB, `public/` 18 MB, `node_modules/` 86 MB |
| Archivos pesados a incluir | `mesa-local.mp4` ≈ 8,1 MB y `entrada-local.mp4` ≈ 5,2 MB (el escaneo exhaustivo por tamaño excedió el tiempo y se canceló; estas cifras vienen de la Etapa 2) |
| Fin de línea | `core.autocrlf` no consultado con éxito; en Windows conviene fijarlo para evitar diferencias CRLF/LF |

## 2. Decisiones que condicionan la estrategia
| # | Decisión | Opciones |
|---|---|---|
| **D-G1** | ¿Quién publica el sitio? Hay `vercel.json` (`buildCommand: npm run build`, `outputDirectory: dist`) **y** `.openai/hosting.json` (`static.directory: "dist"`) | Si algún host sirve el `dist/` **versionado**, `dist/` debe seguir rastreado y reconstruirse; si Vercel compila en su lado, `dist/` se puede dejar de rastrear. **No tocar `dist/` ni `.openai/` hasta decidirlo.** |
| D-G2 | `.claude/skills` (1 738 archivos, 42 MB): ¿versionar o ignorar? | Versionar da reproducibilidad exacta; ignorar y restaurar desde `skills-lock.json` aligera el repositorio. Recomiendo versionar `skills-lock.json`, `CLAUDE.md`, `.claude/launch.json` y `.claude/agents/`, y **ignorar** `.claude/skills/` si el equipo puede reinstalarlas |
| D-G3 | Capturas de `docs/` (40 MB) | Versionar (evidencia) o ignorar `docs/**/screenshots/`; el texto de `docs/` sí se versiona |
| D-G4 | Remoto privado (p. ej. GitHub) | **Recomendado**: sin remoto no hay respaldo externo |
| D-G5 | `.openai/hosting.json` eliminado: ¿restaurar o aceptar la eliminación? | Restaurar si ese hosting sigue en uso |

## 3. Estrategia propuesta (cuando lo autorices)
### Fase 0 — Verificación (solo lectura)
```
git -c safe.directory=* status --porcelain
git -c safe.directory=* ls-files --others --exclude-standard | head
git -c safe.directory=* check-ignore -v <rutas>
git -c safe.directory=* diff --stat
```
### Fase 1 — Copias de seguridad **antes de cualquier escritura en Git**
1. **Paquete de Git** (copia completa del historial): `git bundle create ..\Doompligs-historial-AAAAMMDD.bundle --all` (fuera del repositorio).
2. **Copia del árbol de trabajo** fuera del repositorio, sin `node_modules/` (PowerShell: copiar con exclusión, o `Compress-Archive` de las rutas listadas en el Bloque 0). Verificar recuento y tamaño.
3. Guardar ambas en otra unidad o en la nube privada (no solo en el mismo disco).
### Fase 2 — Higiene de `.gitignore` (propuesto, no aplicado)
Añadir (además de lo existente): `.claude/settings.local.json`, `.impeccable/config.local.json`, `.impeccable/hook.cache.json`, `.impeccable/questions/`, `.impeccable/mocks/`, `.impeccable/review/`, `.env`, `.env.*`, `*.log`, `Thumbs.db`, `.DS_Store`; y, según D-G2/D-G3, `.claude/skills/` y/o `docs/**/screenshots/`. Rastrear el propio `.gitignore`. **No** ignorar `dist/` hasta resolver D-G1.
### Fase 3 — Línea base recuperable
1. Rama nueva desde `main` (la actual queda intacta): `git switch -c baseline-vue`.
2. **Revisión de secretos antes de preparar**: listar con `git ls-files --others --exclude-standard`, buscar patrones (`api[_-]?key`, `secret`, `token`, `BEGIN .* PRIVATE KEY`) solo en el listado de **nombres** y, si hay dudas, abrir el archivo concreto con tu aprobación.
3. Preparar por **rutas explícitas** (nunca `git add -A`): `.gitignore`, `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `vercel.json`, `index.html`, `menu.html`, `privacidad.html`, `aviso-legal.html`, `404.html`, `src/`, `public/`, `build/`, `images/`, `CLAUDE.md`, `DESIGN.md`, `PRODUCT.md`, `skills-lock.json`, `docs/` (según D-G3) y lo que decidas de `.claude/` (D-G2).
4. Resolver el estado de `dist/` y `.openai/` según D-G1/D-G5 **en un commit aparte** y con mensaje explícito (`chore: …`), de modo que revertirlo no afecte al código.
5. `git diff --cached --stat` y `git diff --cached --name-only` para revisar; confirmar que no entran `node_modules`, `.env*`, `*.local*` ni credenciales.
6. Commit base con mensaje descriptivo y etiqueta: `git tag baseline-vue-AAAA-MM-DD`.
### Fase 4 — Ramas y commits durante la Etapa 4
- `baseline-vue` es la referencia inmutable. Una rama por bloque: `etapa4/bloque-a`, `etapa4/bloque-b`, … creada desde la base (o desde el bloque anterior ya aprobado).
- **Un commit por cambio lógico**, con prefijo del hallazgo (`fix(UX-01): …`, `feat(menu): stepper`, …).
- Antes de cada fusión: compilación, capturas antes/después y el guion de pedido; fusionar con `--no-ff` y **etiquetar** (`etapa4-bloque-a-ok`).
- `main` solo recibe fusiones aprobadas al final.
### Fase 5 — Remoto (D-G4)
Crear un repositorio **privado**, `git remote add origin <URL>` y `git push -u origin baseline-vue --tags` (con tu autorización y sin incluir credenciales en la URL; usar el gestor de credenciales del sistema).

## 4. Procedimientos de reversión
| Situación | Procedimiento |
|---|---|
| Un commit de un bloque rompió algo | `git revert <hash>` (conserva el historial) |
| Un bloque entero no convence | Descartar la rama (`git switch baseline-vue` y no fusionar) o `git reset --hard <etiqueta>` **solo en esa rama** y con tu aprobación |
| Recuperar un archivo concreto | `git restore --source=baseline-vue-AAAA-MM-DD -- <ruta>` |
| Cambios sin confirmar que estorban | `git stash push -u -m "…"` y luego `git stash pop` |
| Desastre local | Restaurar desde el **bundle** y la **copia del árbol** de la Fase 1, o clonar desde el remoto |
| Sin Git (mientras siga pospuesto) | Restaurar archivo por archivo desde la copia local del Bloque 0 |
Regla: **ninguna operación destructiva** (`reset --hard`, `clean -fd`, `push --force`, `checkout -- .`) sin tu autorización expresa.

## 5. Conservación de cambios existentes
Los 6 archivos eliminados y 3 modificados de `dist/`/`.openai/` y los 21 elementos sin rastrear **no se descartan ni se sobrescriben**: o se versionan tal cual (línea base) o se resuelven en un commit aparte tras D-G1/D-G5. El historial anterior (12 commits en `main`) permanece intacto.

## 6. Observación sobre `safe.directory`
Para trabajar con Git sin pasar `-c` en cada comando tendrías que ejecutar tú (o autorizar) `git config --global --add safe.directory C:/Users/didie/Desktop/proyecto/Doompligs` (cambia la configuración **global**, por lo que no lo hice). Alternativa: corregir el propietario del directorio `.git`.

## 7. Criterios de aceptación del respaldo
1. Existe el bundle y la copia del árbol, verificados, fuera del repositorio.
2. Existe la etiqueta `baseline-vue-AAAA-MM-DD` con **todo** el código Vue y los HTML raíz.
3. `git ls-files` incluye `src/`, `vite.config.ts` y los HTML; **no** incluye `node_modules/`, secretos ni configuración local.
4. `git clone` en una carpeta nueva + `npm ci` + `npm run build` funciona (verificación en carpeta temporal).
5. Hay un remoto privado con la rama y las etiquetas (si D-G4 = sí).
