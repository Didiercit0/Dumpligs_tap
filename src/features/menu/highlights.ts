import { sections } from './catalog'

const selections = [
  {
    sectionId: 'promos',
    product: 'Promo de dumplings mixtos',
    title: 'Dumplings mixtos',
    image: 'dumplings-mixtos',
    imageWidth: 720,
    imageLarge: 'portada-dumplings',
    imageLargeWidth: 1080,
  },
  {
    sectionId: 'promos',
    product: 'Promo de ramen mixto',
    title: 'Ramen para compartir',
    image: 'ramen-para-compartir',
    imageWidth: 960,
    imageLarge: 'portada-ramen',
    imageLargeWidth: 1440,
  },
  {
    sectionId: 'paquetes',
    product: 'Fideos con dumplings',
    title: 'Fideos con dumplings',
    image: 'fideos-mesa',
    imageWidth: 1080,
    imageLarge: 'portada-fideos',
    imageLargeWidth: 1440,
  },
]

export const highlights = selections.flatMap(selection => {
  const section = sections.find(item => item.id === selection.sectionId)
  const dish = section?.dishes.find(item => item.product === selection.product)
  if (!section || !dish) return []

  const option = dish.options[0]
  const isPromotion = section.id === 'promos'

  return [{
    title: selection.title,
    image: '/assets/platillos/' + selection.image + '.webp',
    srcset: [
      '/assets/platillos/' + selection.image + '.webp ' + selection.imageWidth + 'w',
      '/assets/platillos/' + selection.imageLarge + '.webp ' + selection.imageLargeWidth + 'w',
    ].join(', '),
    price: option?.price ?? dish.price,
    detail: option?.label ?? dish.description,
    note: isPromotion ? section.note : '',
    href: '#' + section.id,
    linkLabel: isPromotion ? 'Ver promociones' : 'Ver paquetes',
  }]
})
