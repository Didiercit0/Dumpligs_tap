# Bloque G · Compatibilidad

| Entorno | Verificación | Estado |
|---|---|---|
| Chrome de Windows, aislado | Matriz principal de portada, carta, pedido y acceso. Contexto móvil emulado para las pruebas táctiles. | PASS en los casos comprobados |
| Microsoft Edge de Windows, aislado | Foto, CTA, entrada por teclado, selección Plaza Kafeto, vista previa y persistencia al recargar. | PASS |
| Firefox | Ejecutable no localizado en las rutas de instalación revisadas ni motor disponible en el inventario Playwright. | BLOCKED |
| WebKit Playwright | Motor no disponible en el inventario local. | BLOCKED |
| Safari y teléfono físico | La emulación de Chromium no cubre este entorno. | BLOCKED, reservado a Etapa 5 |

El flujo probado en Edge coincidió con Chrome. No se instalaron navegadores. [Ticket en Edge](screenshots/390-edge-ticket.png)
