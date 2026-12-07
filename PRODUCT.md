# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Clientes de Dumplings Tap en Tapachula, Chiapas, con el mismo peso en dos situaciones: en el local, escaneando un código QR con el celular para ver la carta; y a distancia, llegando desde redes o buscadores para revisar la carta y pedir para recoger o recibir a domicilio. El uso es principalmente móvil.

## Product Purpose

Sitio web y menú digital de un restaurante de dumplings, ramen y fideos. Permite explorar la carta, armar el pedido, elegir recogida en sucursal o entrega a domicilio y confirmarlo por WhatsApp. Éxito: el cliente llega de la carta a un pedido enviado sin fricción.

## Positioning

Carta amplia de cocina asiática en un solo lugar: dumplings, ramen y fideos, con varias sucursales. (El sitio actual además afirma "dumplings hechos en casa, receta original china"; el usuario eligió la carta amplia como diferenciador.)

## Operating Context

- El pedido se confirma por WhatsApp (`wa.me/529624815616`). El restaurante confirma por ese medio la cobertura y el costo de un envío a domicilio.
- Acceso frecuente por QR impreso en el local.
- Sucursales documentadas en el sitio (`src/data/branches.ts`): Laureles 1 y Plaza Kafeto, martes a domingo.

## Capabilities and Constraints

- Catálogo en `src/features/menu/catalog.json`; lógica de pedido en `useOrder.ts`.
- **Decisión abierta:** el negocio tiene tres sucursales, pero el sitio solo muestra dos. La tercera no está documentada; el usuario aún no tiene sus datos. No inventar nombre, dirección ni horario.
- Nombre del proyecto/carpeta ("Doompligs") distinto del nombre público.

## Brand Commitments

- Nombre público: **Dumplings Tap** (en el código y SEO). "Doompligs" es solo el nombre del proyecto.

## Evidence on Hand

Fotos reales de platillos, banners por categoría, fotos y video del local en `public/assets/`; catálogo con precios en `catalog.json`. No hay reseñas, premios, promociones ni cifras de respaldo: no fabricarlas.

## Product Principles

1. El pedido por WhatsApp es el camino principal; todo lo demás lo sirve.
2. Móvil primero: la carta debe ser rápida y clara en un celular desde un QR.
3. Solo hechos confirmados: precios, horarios, sucursales y claims salen de los datos del proyecto o del dueño.
4. La carta amplia (dumplings, ramen, fideos) debe entenderse de un vistazo.
