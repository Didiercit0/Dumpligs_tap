import type { HtmlTagDescriptor, Plugin } from 'vite'
import { branches } from '../src/data/branches.ts'

const pages = new Map([
  ['index.html', '/'],
  ['menu.html', '/menu.html'],
])

function siteOrigin() {
  const host = process.env.SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (!host?.trim()) return undefined
  const url = new URL(host.includes('://') ? host : 'https://' + host)
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_URL debe ser el origen HTTPS público del sitio, sin ruta, credenciales ni parámetros.')
  }
  return url.origin
}

function restaurantData(origin: string) {
  const home = origin + '/'
  return {
    '@context': 'https://schema.org',
    '@graph': branches.map(branch => ({
      '@type': 'Restaurant',
      '@id': home + '#' + branch.id,
      name: 'Dumplings Tap · ' + branch.name,
      url: home + '#' + branch.id,
      telephone: '+52 962 481 5616',
      image: origin + '/assets/platillos/portada-fideos.webp',
      servesCuisine: 'China',
      hasMenu: origin + '/menu.html',
      address: {
        '@type': 'PostalAddress',
        streetAddress: branch.streetAddress,
        addressLocality: 'Tapachula',
        addressRegion: 'Chiapas',
        addressCountry: 'MX',
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: branch.opens,
        closes: branch.closes,
      },
      sameAs: ['https://www.instagram.com/dumplingstap/'],
    })),
  }
}

export function siteSeo(): Plugin {
  const origin = siteOrigin()
  const indexable = Boolean(origin && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production'))
  const image = origin && origin + '/assets/platillos/portada-fideos.webp'
  const meta = (property: string, content: string): HtmlTagDescriptor => ({ tag: 'meta', attrs: { property, content } })

  return {
    name: 'dumplings-site-seo',
    apply: 'build',
    transformIndexHtml(html, context) {
      const file = context.path.split('/').pop() || 'index.html'
      const path = pages.get(file)
      if (!path) return html
      const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? 'Dumplings Tap'
      const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? ''

      const tags: HtmlTagDescriptor[] = [
        meta('og:type', 'website'),
        meta('og:locale', 'es_MX'),
        meta('og:site_name', 'Dumplings Tap'),
        meta('og:title', title),
        meta('og:description', description),
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
      ]
      if (!indexable) tags.push({ tag: 'meta', attrs: { name: 'robots', content: 'noindex' } })
      if (origin && image) {
        const canonical = origin + path
        tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: canonical } },
          meta('og:url', canonical),
          meta('og:image', image),
          meta('og:image:alt', 'Fideos con dumplings servidos en Dumplings Tap'),
        )
        if (path === '/') {
          tags.push({ tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(restaurantData(origin)) })
        }
      }
      return { html, tags }
    },
    generateBundle() {
      const sitemapUrl = indexable ? origin + '/sitemap.xml' : undefined
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: 'User-agent: *\nAllow: /\n' + (sitemapUrl ? 'Sitemap: ' + sitemapUrl + '\n' : ''),
      })
      if (sitemapUrl) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + Array.from(pages.values(), path => '  <url><loc>' + origin + path + '</loc></url>').join('\n')
            + '\n</urlset>\n',
        })
      }
    },
  }
}
