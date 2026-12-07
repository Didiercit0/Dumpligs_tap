# Bloque E · Inventario de partida

Se inventarió la implementación posterior a D y se contrastó con las secuencias del [Bloque A](../bloque-a/PRUEBAS_VAPORERA.md), el [traspaso de C](../bloque-c/DIFERENCIAS_VAPORERA_PARA_BLOQUE_E.md) y las [capturas de D](../bloque-d/screenshots/validacion-codex/).

## Vaporera y carta

| Elemento y propósito | Disparador, duración y curva de partida | Propiedades, estados y riesgos |
|---|---|---|
| Luz del escenario | Carga, 1,4 s `ease-out` | `filter: brightness(.2) → none`; aplicado por un selector descendiente a cualquier `summary`. Coste posible de composición sobre todo el escenario. |
| Cesta con los dumplings | Carga, `steamer-drop` de 1,1 s con 250 ms de retraso y `cubic-bezier(.3,1.35,.5,1)` | Opacidad y transform. Rebote de bienvenida del conjunto. Los dumplings están en el WebP de la cesta y se mueven con ella. |
| Sombra de la cesta | Carga, `shadow-drop` de 1,1 s con 250 ms de retraso y la misma curva | Opacidad y transform, en sincronía con la cesta. Difuminado fijo. |
| Tapa en reposo | Cubierta cerrada, `lid-rattle` de 3,6 s con 2,2 s de retraso, repetido | Transform con dos ligeros saltos. Hover levanta la tapa. Arrastre pausa la vibración y gobierna el alzado y la rotación con `--p`. |
| Mano durante arrastre | Arrastre desde la cubierta cerrada | Opacidad y transform se derivan de la distancia. El gesto vertical de 72 px confirma apertura. Con reduce conserva el gesto y salta el movimiento. |
| Mano y salida de tapa | Toque, Enter/Espacio o gesto; 700 ms | `hand-reach` y `lid-off`. La mano toma la tapa y sale con ella. La tapa levanta hasta 280 ms y pasa a salida con ease-in-out. `--opening-p` continúa desde el arrastre. |
| Indicaciones de la escena | Apertura, 400 ms de desplazamiento y 300 ms de fundido, `cubic-bezier(.23,1,.32,1)`; indicación táctil +30 ms | Los textos salen lateralmente para despejar la vaporera. |
| Vapor de canvas | Reposo/escena abierta, continuo cuando visible. Ráfaga de 23 partículas a 120 ms | Dibujo de sprites, con rAF y observador de intersección. Leía dos rectángulos por partícula en la ráfaga. El canvas no recibe eventos. |
| Velo crema | Entra a 200 ms (250 ms), sale a 480 ms (300 ms), curva de salida rápida | Opacidad máxima 1. Capa fija sin eventos de puntero. Atenúa de forma marcada la etapa final visible antes de la carta. |
| Traspaso a la carta | A 450 ms desbloquea scroll y enfoca «La carta.»; fin lógico a 900 ms; watchdog a 1600 ms | Salto de scroll al banner y animaciones parciales de opacidad con 6 px de desplazamiento (200 y 240 ms). La marca V3 es independiente del pedido. Omitir, hash y recarga omiten la cubierta. |
| Fotos de la carta | Entrada en viewport, timeline de vista | Opacidad y 18 px de desplazamiento horizontal a medida que se hace scroll. No anima los dumplings de la vaporera. |
| Contador de cabecera | Cambio de cantidad, 500 ms con 700 ms de retraso y curva de rebote `(.3,1.8,.5,1)` | Escala hasta 1,7 y cambia de color. El dato ya está actualizado al comenzar el efecto. |
| Agregar, chips y controles | Pulsación y selección, 140 ms, curva de salida rápida para transform | Los radios siguen siendo nativos. Los estados cambian de inmediato. Agregar presiona a .97 y +/− a .92. |
| Cantidad visible | Primera inserción y cada actualización, 140/160 ms | El contenedor aparece con escala/opacidad y el número vuelve desde 1,2. |
| Ticket, error y vista previa | Selección de sucursal, validación, apertura del disclosure | Borde y color de radio 140 ms; validación y detalle inmediatos. Un bloque anulaba estilos de cubierta en la vista previa. |
| Dock y banner manual | Primer pedido / clic en anterior o siguiente | Dock de 250 ms con opacidad y 9 px de desplazamiento, móvil. Mantiene la función sticky. El banner usa sus propias transiciones y presenta un control manual. |

No hay nodos, sprites ni keyframes individuales para mover cada dumpling en la escena instalada. La evidencia histórica inmediata muestra la fotografía del interior revelada por la tapa y el movimiento conjunto de la cesta. Se conserva ese comportamiento y el archivo original.

## Portada

| Elemento | Disparador y temporalidad | Observación |
|---|---|---|
| Wordmark, plato, sello y línea de entrada | Carga; 380 ms, 780 ms, 380 ms con 390 ms de retraso y 520 ms | Movimiento puntual y recorte de la fotografía, sin modificar su layout. |
| Vapor sobre el plato | Carga; 1,4 s, retraso de 700 ms, ease-out | Opacidad y traslación en dos volúmenes difuminados fijos. Vue lo desmonta al terminar. |
| Panel móvil | Pulsación; 200 ms al abrir y 160 ms al cerrar | Opacidad/transform y visibilidad. Inerte al cerrar. Conserva foco y Escape. |
| CTA y destacados | Hover y pulsación; 140–260 ms | Transform/escala y color. Útiles como respuesta directa. El zoom de foto se aplica solo con puntero fino. |
| Mapas | Pulsación; 160 ms de opacidad al abrir, cierre inmediato | Carga remota bajo demanda. El botón mantiene foco y estado expandido. |
| Secciones | Intersección; 480 ms, segundo elemento +100 ms | Opacidad y 14 px de desplazamiento. Un elemento ya visible puede volver a atenuarse. |
| Home ↔ menú | Enlace estándar | Traspaso nativo, compatible con hash y la lógica Combined. |

La hoja de estilo común desactiva las animaciones y transiciones con reduce. La auditoría de E conserva esa base y verifica el resultado en Chrome.
