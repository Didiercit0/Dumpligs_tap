# Bloque G · Accesibilidad

| Área | Evidencia y clasificación |
|---|---|
| Navegación y recuperación de foco | H03 comprueba orden inicial, foco contenido y Escape. A-KB navega la información del menú y confirma retorno del foco. V02 y V08 comprueban el título al abrir. |
| Radios y nombres | A-KB comprueba ArrowRight en el radio nativo y anillo visible del chip. O05 comprueba el primer radio enfocado, `aria-describedby` y `role=alert`. Botones de cantidad y navegación tienen nombres en el DOM. |
| Regiones dinámicas y banner | El estado del pedido aparece en `role=status`; el banner cambia manualmente por Enter y conserva `aria-live`. La vista previa es un disclosure nativo. |
| Controles y áreas | A-CON midió 48 px en WhatsApp, 51,6 px en chip seleccionado, 44 px en stepper y categoría activa. Son comprobaciones concretas de objetivos táctiles, con 44 px como buena práctica del proyecto. |
| Contraste sólido | CTA 5,42:1, WhatsApp 7,61:1 y chip, stepper e índice activo 6,38:1. No cubre los fondos fotográficos ni todos los estados de foco. |
| Texto al 200 % | Raíz a 32 px probada en portada y carta a 320, 390, 768 y 1440, sin desbordamiento horizontal, choque del banner o chips recortados en la comprobación. |
| Reflow 200 % / 400 % | 640 y 320 CSS px frente a 1280. Es emulación de reflow. Los casos con zoom real quedan BLOCKED. |
| Movimiento reducido | V08 confirma carta operable sin animaciones en curso. Pruebas responsive observaron estados estáticos. |
| Último producto y vaciado | M03 comprueba el control de la última fila y O03 el foco al vaciar. La corrección está descrita en [defectos](REGISTRO_DEFECTOS.md). |
| Funciones multimedia | H05 conserva reproducción, controles y poster. Pistas y requisito de subtítulos necesitan verificación del contenido. |

Se detectó un incumplimiento de foco visible en la prueba inicial de vaciado. Lector de pantalla, zoom real, contraste sobre fotografías y hardware quedan pendientes. La matriz no constituye una declaración de conformidad WCAG.
