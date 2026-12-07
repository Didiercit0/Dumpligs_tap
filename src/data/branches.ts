export const branches = [
  {
    id: 'laureles-1',
    name: 'Laureles 1',
    streetAddress: 'Calle Mangos 10, Los Naranjos',
    opens: '12:00',
    closes: '19:40',
    address: 'Calle Mangos #10, entre Palmas y Naranjos, Los Naranjos.',
    hours: 'Martes a domingo, de 12:00 p. m. a 7:40 p. m.',
    mapSearch: 'Dumplings Tap, Calle Mangos 10, Los Naranjos, Tapachula, Chiapas',
  },
  {
    id: 'plaza-kafeto',
    name: 'Plaza Kafeto',
    streetAddress: '4.ª Avenida Sur, entre 18 y 20 Poniente',
    opens: '12:00',
    closes: '21:40',
    address: '4.ª Avenida Sur, entre 18 y 20 Poniente, frente a Plaza Kafeto.',
    hours: 'Martes a domingo, de 12:00 p. m. a 9:40 p. m.',
    mapSearch: 'Dumplings Tap, frente a Plaza Kafeto, 4a Avenida Sur entre 18 y 20 Poniente, Tapachula, Chiapas',
  },
]

export function branchDirections(mapSearch: string) {
  return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(mapSearch)
}
