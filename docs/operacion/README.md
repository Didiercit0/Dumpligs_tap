# Operación y despliegue

Para ejecutar la web en local, consulta el [README del proyecto](../../README.md).

## Mantener la carta y la portada

| Qué actualizar | Dónde |
| --- | --- |
| Platillos, descripciones, precios, variantes y miniaturas | [Catálogo](../../src/features/menu/catalog.json) |
| Sucursales, direcciones y horarios | [Sucursales](../../src/data/branches.ts) |
| Textos, galería y video de la portada | [HomePage.vue](../../src/pages/HomePage.vue) |
| Cálculo del pedido, recogida o entrega y texto de WhatsApp | [useOrder.ts](../../src/features/menu/useOrder.ts) |

Coloca los recursos publicados en [public/assets/](../../public/assets/) y actualiza la ruta donde se usan. Guarda los originales en [images/](../../images/). Las fotos de la web suelen usar WebP, el sello de marca usa SVG y el video del local usa MP4.

El pedido se prepara en el navegador y el mensaje de WhatsApp queda editable. El restaurante verifica los precios de la carta antes de cobrar y cotiza el envío a domicilio según la dirección.

## Preparar GitHub

- Versiona el código, las entradas HTML, `package.json`, `package-lock.json`, `build/` y los archivos de `public/` que necesita la publicación. Puedes versionar también los originales de `images/`.
- Consulta el [`.gitignore`](../../.gitignore) para las exclusiones de dependencias, compilaciones, variables locales y sesiones de prueba.
- Revisa los archivos ya rastreados antes del primer envío. Si `dist/` figura en el índice, `.gitignore` afecta a los archivos nuevos. Se puede retirar la carpeta del seguimiento manteniendo sus archivos en disco con `git rm -r --cached -- dist`. Revisa después el contenido preparado para el commit.

## Publicar en Cloudflare Pages

1. Ejecuta `npm run build`. La compilación genera los archivos estáticos en `dist/`.
2. En **Direct Upload**, sube el contenido compilado como carpeta o ZIP. El ZIP debe tener `index.html` en la raíz. [Guía de Cloudflare Pages](https://developers.cloudflare.com/pages/get-started/direct-upload/)
3. Comprueba el sitio en su URL de Cloudflare. Cuando corresponda, conecta el dominio desde **Custom domains**. [Dominios personalizados](https://developers.cloudflare.com/pages/configuration/custom-domains/)

## Publicar en Cloudflare Workers desde GitHub

En **Settings → Build** del Worker `dumpligs-tap`, usa `npm run build` como comando de compilación y `npx wrangler deploy` como comando de despliegue. Deja la raíz del repositorio como directorio de trabajo. Incluye [`wrangler.jsonc`](../../wrangler.jsonc) en el commit que despliegue Cloudflare. [Configuración de Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)

Wrangler toma los archivos estáticos de `dist/`. [`public/_redirects`](../../public/_redirects) sirve la portada en `/`, las páginas conservan las rutas `.html` y `404.html` responde a las rutas que no existen. [Páginas 404 en Workers](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/)

## Dominio e indexación

Para una prueba en Cloudflare, compila sin definir `SITE_URL`. La portada y la carta reciben `noindex` y la compilación omite el sitemap. `noindex` indica a los buscadores que omitan la página y el enlace sigue siendo accesible.

Para producción, define `SITE_URL` con el origen HTTPS definitivo, sin ruta ni parámetros. Ejemplo en PowerShell:

```powershell
$env:SITE_URL = 'https://ejemplo.com'
npm run build
Remove-Item Env:SITE_URL
```

`vercel.json` contiene la configuración de Vercel. Para configurar cabeceras en Cloudflare Pages se usa un archivo `_headers` en la salida publicada. [Cabeceras de Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/headers/)

### Comprobación después de publicar

- Abre la portada, la carta, los avisos y una ruta inexistente. Comprueba que la ruta inexistente muestra la página 404.
- Prueba la carta en celular, incluidos la vaporera, las categorías, las variantes y las cantidades. Comprueba el total de platillos y el resumen del pedido.
- Comprueba la recogida y la entrega a domicilio. Revisa la sucursal o dirección y la cotización de envío en la vista previa. Termina la prueba antes de enviar el mensaje.
- Comprueba la carga de fotos, el video y el mapa bajo demanda. Al publicar en el dominio definitivo, revisa HTTPS, los metadatos y el sitemap.

Consulta el [historial de validación](../implementation/ui-ux/README.md) para conocer los casos probados en local y los pendientes.
