# Bloque E · Validación de accesibilidad

| Caso | Resultado en Chrome local |
|---|---|
| Apertura por teclado | Enter en la cubierta enfocó `#menu-title` tras desbloquear la página. El botón directo permanece disponible antes de la apertura. |
| Movimiento reducido | Space abrió la carta con foco en el título, sin velo, scroll bloqueado ni animaciones en ejecución. Cambiar la preferencia mientras abría canceló la escena de forma segura. El vapor del hero se omite con reduce. |
| Hoja de la portada | Con Enter, opacidad 1, cero transiciones y foco dentro. Shift+Tab recorrió el límite y Escape devolvió el foco al disparador. Con puntero se conserva la transición. |
| Controles de pedido | Al agregar desde teclado, el foco pasa al botón +. El número y el total cambian de inmediato. La selección y el error por sucursal conservan sus indicadores y semántica. |
| Disclosure de WhatsApp | El `summary` interno conserva h=44 px, w=328 px en el viewport de 390 px, fondo propio sin animación, anillo sólido y apertura por Enter. |
| Mapa de sucursal | El botón conserva foco al abrir y cerrar. El iframe solo se monta al solicitarlo. |
| Táctil | Deslizamiento emulado de 90 px abre la cubierta. El hover que mueve la tapa y el hover de botones se limitan a puntero fino. |

La comprobación se limita a estos escenarios. No reemplaza una auditoría con lectores de pantalla, dispositivos físicos y otros motores de navegador.
