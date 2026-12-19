# Web de DROCO S.R.L. (versión HTML)

Sitio 100 % estático: HTML, CSS y JavaScript. No necesita servidor ni base de datos.
Se publica con **GitHub Pages**, igual que Segudab.

## Publicarlo

1. Subí **todo el contenido de esta carpeta** a un repositorio de GitHub (que `index.html` quede en la raíz, no adentro de otra carpeta).
2. En el repositorio: **Settings → Pages → Branch: main / (root) → Save**.
3. En **Custom domain** poné el dominio y guardá. GitHub crea solo el archivo `CNAME`.
4. En Canva, en la configuración del dominio, cargá los registros DNS de GitHub Pages, igual que hiciste con Segudab.
5. Cuando GitHub lo permita, activá **Enforce HTTPS**.
6. En `robots.txt` y `sitemap.xml`, reemplazá `TU-DOMINIO.com` por el dominio real.

## Lo que más vas a tocar

### Productos → `js/productos.js`
Cada producto es un bloque `{ ... }`. Para agregar uno, copiá un bloque entero, pegalo debajo y cambiá los datos. Las instrucciones están arriba de todo en ese mismo archivo.

- Las fotos van en `img/productos/` y se escriben así: `"img/productos/apolo-1.jpg"`. La primera foto es la principal.
- `materiales`, `suela` y `caracteristicas` son opcionales: si quedan vacíos, no se muestran.
- `precio`: un número sin puntos (`85000`) o `null` para no mostrarlo.
- `destacado: true`: el producto aparece en el carrusel del inicio.
- `activo: false`: lo oculta sin borrarlo.
- `tipo`: "Borcego", "Botín", "Zapato"… (es el filtro "Tipo" del catálogo).
- `stock`: el texto que se ve en la ficha (ej: "Stock a confirmar.").
- `version`: botón para ir a otra versión del mismo modelo (como Apolo ↔ Apolo ecológico).

La ficha de cada producto queda en `producto.html?m=EL-SLUG`. Ejemplo: `producto.html?m=borcego-apolo`.

### Datos de contacto, WhatsApp, pagos y envíos → `js/config.js`
- **WhatsApp**: a ese número llegan los pedidos del carrito y las consultas (código de país + área + número, sin signos ni espacios).
- Teléfono, email, dirección (también arma el mapa de Contacto), horario y redes sociales.
- Texto de la barra de arriba, aviso amarillo opcional, medios de pago, aclaración de envíos y el mensaje de "Consulta mayorista".

Lo que quede en `null` o vacío no se muestra (en Contacto se ve "[A completar]").

### Otros textos
| Qué | Dónde |
|---|---|
| Historia de la empresa | `empresa.html` (recuadro "[Texto a completar]") |
| Beneficios (Calidad, Fabricación nacional, etc.) | Bloque "beneficios" en `index.html` y `empresa.html` |
| Foto grande del inicio | Reemplazar `img/hero.jpg` (mismo nombre) |
| Fotos de las tarjetas Policial / Laboral | Reemplazar `img/linea-policial.jpg` y `img/linea-laboral.jpg` |
| Colores del sitio | Arriba de todo en `css/estilos.css` |

Las fotos actuales son recortes de la maqueta, solo para la demostración.

## Qué hace el sitio
- **Cotización por mayor** (`cotizacion.html`): el cliente elige modelos, talles y cantidades, completa sus datos, ve cómo va a quedar el mensaje y toca "Confirmar y enviar por WhatsApp". Llega como *Solicitud de cotización* con número, fecha, detalle por talle y total de pares. Todos los botones de "precio por mayor" (fichas, inicio, aviso de arriba, menú, catálogo) llevan a esta página. No hay carrito.
- Medios de pago, envíos y condiciones (en el inicio y en cada modelo), editables en `js/config.js` (`mediosDePago` y `condiciones`).
- El carrusel "Nuestro catálogo" muestra los productos con `destacado: true`.
- Filtros por tipo y precio, y orden por precio.
- Flechas de producto anterior y siguiente en la ficha.
- Inicio con portada, líneas Policial / Laboral, carrusel de destacados y beneficios.
- Catálogo con búsqueda por nombre o código, filtros combinables (categoría + talle + color), orden A→Z / Z→A, contador de resultados y botón para limpiar. Todo sin recargar la página.
- Páginas propias para cada línea (`policial.html`, `laboral.html`).
- Ficha de producto con galería, imagen ampliable (también con las flechas del teclado y Esc), talles, colores y consulta por WhatsApp con el modelo y el código.
- Formulario de contacto validado que arma la consulta y la abre en WhatsApp.
- Buscador en el menú, menú hamburguesa en celulares, botón flotante de WhatsApp.
- Diseño adaptado a computadora, tablet y celular. Las animaciones respetan la opción "reducir movimiento" del sistema.
