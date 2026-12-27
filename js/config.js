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

  email: "drocoseguridad@gmail.com",      // ej: "ventas@droco.com.ar"
  direccion: "",  // la dirección no se muestra en la web
  horario: "Lunes a viernes de 8 a 14 h",    // ej: "Lunes a viernes de 8 a 17 h"

  // Texto de la barra negra de arriba de todo (al lado del WhatsApp)
  barraSuperior: "Calzado policial e industrial",

  // Aviso amarillo debajo del menú (null = no se muestra)
  // ej: "Venta a fuerzas de seguridad con credencial."
  aviso: "Venta únicamente por mayor: pedí tu cotización acá",

  // Medios de pago (se muestran en el carrito y en el inicio). Vacío = no se muestran.
  // ej: ["Efectivo", "Transferencia bancaria", "Mercado Pago"]
  mediosDePago: [
    "Transferencia bancaria",
    "Mercado Pago"
  ],

  // Aclaración sobre envíos que se muestra en el carrito (null = no se muestra)
  envios: "Envíos por moto en CABA y Gran Buenos Aires (costo según la zona, a coordinar) y al interior del país por Vía Cargo, a cargo del comprador.",

  // Condiciones de venta y envío (se muestran en el inicio y en cada modelo)
  condiciones: [
    "Envíos por moto en CABA y Gran Buenos Aires: costo según la zona, a coordinar.",
    "Envíos al interior del país: se realizan por Vía Cargo y son a cargo del comprador.",
    "El costo del envío por Vía Cargo se abona al retirar la mercadería.",
    "Retiro en la fábrica, a coordinar."
  ],

  // Cartel arriba del catálogo, para todo el calzado (null = no se muestra)
  cartelCalzado: { titulo: "En todo el calzado", detalle: "Si querés cambiar la base por suela Vibram, son $5.000 más por par." },

  // Mensaje que se envía con el botón "Consulta mayorista"
  mensajeMayorista: "Hola Droco, quisiera consultar el precio por mayor. Modelos, talles y cantidades: "
};
