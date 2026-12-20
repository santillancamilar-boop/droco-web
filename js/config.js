/* =========================================================
   DATOS DE LA EMPRESA — editá acá
   Lo que quede en null o vacío no se muestra
   (o se ve como "[A completar]" en Contacto).
   ========================================================= */
var EMPRESA = {
  // WhatsApp: código de país + área + número, SIN signos ni espacios.
  // Ejemplo de formato (no es real): "5491100000000"
  whatsapp: "5491138726502",
  // Cómo se muestra el número en la barra de arriba. Ej: "11 1234-5678"
  telefono: "11 3872-6502",
  // WhatsApp de Marco, dueño de Droco (se muestra en Contacto)
  telefonoDueno: "11 5982-8558",
  whatsappDueno: "5491159828558",

  email: "drocoseguridad@gmail.com",      // ej: "ventas@droco.com.ar"
  direccion: "W. de Tata 5314, B1678CSW Caseros, Provincia de Buenos Aires",  // ej: "Calle 123, Localidad, Buenos Aires" (también se usa para el mapa)
  horario: "Lunes a viernes de 8 a 14 h",    // ej: "Lunes a viernes de 8 a 17 h"

  // Texto de la barra negra de arriba de todo (al lado del WhatsApp)
  barraSuperior: "Calzado policial e industrial",

  // Aviso amarillo debajo del menú (null = no se muestra)
  // ej: "Venta a fuerzas de seguridad con credencial."
  aviso: "Precio por mayor: pedí tu cotización acá",

  // Medios de pago (se muestran en el carrito y en el inicio). Vacío = no se muestran.
  // ej: ["Efectivo", "Transferencia bancaria", "Mercado Pago"]
  mediosDePago: [
    "Efectivo en la fábrica",
    "Tarjeta de crédito y débito",
    "Mercado Pago (link de pago / QR)",
    "Transferencia bancaria"
  ],

  // Aclaración sobre envíos que se muestra en el carrito (null = no se muestra)
  envios: "Envíos por moto en CABA y Gran Buenos Aires (costo según la zona, a coordinar) y al interior del país por Vía Cargo, a cargo del comprador. Sólo envíos a compras MAYORISTAS.",

  // Condiciones de venta y envío (se muestran en el inicio y en cada modelo)
  condiciones: [
    "Catálogo orientativo: los precios pueden variar según talle, modelo y cantidad. Consultá para presupuesto final.",
    "Envíos por moto en CABA y Gran Buenos Aires: costo según la zona, a coordinar.",
    "Envíos al interior del país: se realizan por Vía Cargo y son a cargo del comprador.",
    "Sólo envíos a compras MAYORISTAS.",
    "El costo del envío por Vía Cargo se abona al retirar la mercadería.",
    "Retiro en la fábrica: solo para compras por mayor."
  ],

  // Mensaje que se envía con el botón "Consulta mayorista"
  mensajeMayorista: "Hola Droco, quisiera consultar el precio por mayor. Modelos, talles y cantidades: "
};
