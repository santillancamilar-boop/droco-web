/* =========================================================
   DATOS DE LA EMPRESA — editá acá
   Lo que quede en null o vacío no se muestra
   (o se ve como "[A completar]" en Contacto).
   ========================================================= */
var EMPRESA = {
  // WhatsApp: código de país + área + número, SIN signos ni espacios.
  // Ejemplo de formato (no es real): "5491100000000"
  whatsapp: "5491159828558",
  // Cómo se muestra el número en la barra de arriba. Ej: "11 1234-5678"
  telefono: "11 5982-8558",

  email: null,      // ej: "ventas@droco.com.ar"
  direccion: null,  // ej: "Calle 123, Localidad, Buenos Aires" (también se usa para el mapa)
  horario: null,    // ej: "Lunes a viernes de 8 a 17 h"

  // Texto de la barra negra de arriba de todo (al lado del WhatsApp)
  barraSuperior: "Calzado policial y laboral",

  // Aviso amarillo debajo del menú (null = no se muestra)
  // ej: "Venta a fuerzas de seguridad con credencial."
  aviso: null,

  // Medios de pago (se muestran en el carrito y en el inicio). Vacío = no se muestran.
  // ej: ["Efectivo", "Transferencia bancaria", "Mercado Pago"]
  mediosDePago: [
    "Efectivo en el local",
    "Transferencia bancaria",
    "Tarjeta de crédito/débito y billeteras virtuales vía Mercado Pago"
  ],

  // Aclaración sobre envíos que se muestra en el carrito (null = no se muestra)
  envios: "Envíos al interior del país: se realizan únicamente por Vía Cargo y son a cargo del comprador. Sólo envíos a compras MAYORISTAS. El costo de envío se abona al retirar la mercadería.",

  // Mensaje que se envía con el botón "Consulta mayorista"
  mensajeMayorista: "Hola Droco, quisiera consultar por compras mayoristas.",

  redes: {
    instagram: null, // ej: "https://instagram.com/droco"
    facebook: null,
    youtube: null
  }
};
