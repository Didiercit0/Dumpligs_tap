# Dumplings Tap

Sitio web y carta digital de Dumplings Tap, restaurante de dumplings, ramen y fideos en Tapachula, Chiapas. El cliente puede consultar la carta, elegir variantes y cantidades, preparar un pedido para recoger en sucursal o recibir a domicilio, y revisar el mensaje antes de continuar en WhatsApp. El restaurante cotiza el envío según la dirección.

El proyecto usa Vue 3, TypeScript, Vite en modo multipágina y CSS propio. Se publica como un sitio estático.

## Iniciar el proyecto

Usa npm con una versión de Node.js compatible con Vite 8 (`^20.19.0` o `>=22.12.0`).

```sh
npm ci
npm run dev
```

Abre [la portada](http://localhost:5173/) o [la carta digital](http://localhost:5173/menu.html). Si el puerto 5173 está ocupado, usa la dirección que Vite muestre en la terminal.

## Compilar y comprobar

```sh
npm run build
npm run preview
```

`npm run build` comprueba TypeScript y genera la salida en `dist/`. La vista previa suele abrir en [localhost:4173](http://localhost:4173/).

## Documentación

- [Índice de documentación](docs/README.md) — arquitectura, decisiones de diseño, auditorías e informes de implementación.
- [Operación y despliegue](docs/operacion/README.md) — dónde actualizar la carta, cómo preparar el proyecto para GitHub y cómo publicar en Cloudflare Pages.
- [Implementación y validación](docs/implementation/ui-ux/README.md) — resultados de los bloques A–G y pruebas pendientes.
