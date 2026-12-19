/* =========================================================
   PRODUCTOS — editá acá para agregar, cambiar o sacar modelos
   ---------------------------------------------------------
   Para agregar uno: copiá un bloque { ... }, pegalo y cambiá los datos.
   - slug: la dirección de la ficha (minúsculas y guiones, sin repetir).
     Ej: "borcego-apolo" → producto.html?m=borcego-apolo
   - categoria: "policial" o "laboral" (la línea donde aparece)
   - tipo: "Borcego", "Botín", "Zapato"... (filtro "Tipo" del catálogo)
   - fotos: rutas dentro de img/productos/ (la primera es la principal)
   - colores: si lo dejás vacío, no se pide color al agregar al pedido
   - materiales, suela, caracteristicas: opcionales (vacíos = no se muestran)
   - precio: número sin puntos (ej: 66900) o null para mostrar "Consultar"
   - stock: texto que se ve en la ficha
   - version: botón para ir a otra versión del mismo modelo (opcional)
   - destacado: true para que aparezca en el carrusel del inicio
   - activo: false para ocultarlo sin borrarlo
   ========================================================= */
var PRODUCTOS = [
  {
    nombre: "Borcego clásico",
    slug: "borcego-clasico",
    codigo: "ART-BOR-CLA",
    categoria: "policial",
    tipo: "Borcego",
    descripcion: "Calzado en cuero box (1,82 mm) y cordura con EVA. Base caucho goma vibran pegada y cosida. Resistente al agua, con forrería interna absorbente y plantilla termoformada de 4,5 mm. Con puntera de acero.\n\nTalles del 36 al 47.",
    fotos: ["img/productos/clasico.jpg"],
    colores: [],
    talles: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46", "47"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: 49500, // en el carrito de Segudab figura 49900
    stock: "Stock a confirmar según talle y cantidad.",
    destacado: false,
    activo: true
  },
  {
    nombre: "Zapato premium",
    slug: "zapato-premium",
    codigo: "ART-ZAP-PREM",
    categoria: "laboral",
    tipo: "Zapato",
    descripcion: "Base PU, sistema que no necesita costura. Cuero flor. Cocido y pegado p/ cuero.",
    fotos: ["img/productos/zapato-premium.jpg"],
    colores: [],
    talles: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: null,
    stock: "Stock a confirmar según talle y cantidad.",
    destacado: false,
    activo: true
  },
  {
    nombre: "Borcego Elite premium",
    slug: "borcego-elite-premium",
    codigo: "ART-BOR-ELITE",
    categoria: "policial",
    tipo: "Borcego",
    descripcion: "Calzado en cuero flor (1,8 mm) y cordura con EVA, con cierre lateral curvo de caña alta. Base caucho goma vibran, resistente al agua, forrería interior absorbente y plantilla termoformada de 4,5 mm.\n\nTalles del 36 al 47.",
    fotos: ["img/productos/elite-premium.jpg"],
    colores: [],
    talles: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46", "47"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: 66900, // en el carrito de Segudab figura 59900
    stock: "Stock a confirmar según talle y cantidad.",
    destacado: true,
    activo: true
  },
  {
    nombre: "Borcego Heros",
    slug: "borcego-heros",
    codigo: "ART-BOR-HEROS",
    categoria: "policial",
    tipo: "Borcego",
    descripcion: "Calzado en cuero flor (1,82 mm) y cordura con EVA, con cierre recto. Base caucho goma vibran, resistente al agua, forrería interior absorbente y plantilla termoformada de 4,5 mm.\n\nTalles del 36 al 47.",
    fotos: ["img/productos/heros.jpg"],
    colores: [],
    talles: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46", "47"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: 69900, // en el carrito de Segudab figura 61900
    stock: "Stock a confirmar según talle y cantidad.",
    destacado: true,
    activo: true
  },
  {
    nombre: "Borcego Cronos",
    slug: "borcego-cronos",
    codigo: "ART-BOR-CRONOS",
    categoria: "policial",
    tipo: "Borcego",
    descripcion: "Calzado en cuero flor (1,82 mm) y cordura con EVA, con cierre recto. Base caucho goma vibran, resistente al agua, forrería interior absorbente y plantilla termoformada de 4,5 mm.\n\nTalles del 36 al 47.",
    fotos: ["img/productos/cronos.jpg"],
    colores: [],
    talles: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46", "47"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: 63900, // en el carrito de Segudab figura 55900
    stock: "Stock a confirmar según talle y cantidad.",
    destacado: true,
    activo: true
  },
  {
    nombre: "Borcego Apolo",
    slug: "borcego-apolo",
    codigo: "ART-BOR-APOLO",
    categoria: "policial",
    tipo: "Borcego",
    descripcion: "Calzado de cuero vacuno flor (1,8–2 mm), base caucho goma vibran. Cuenta con forrería doble, fuelle para mayor flexibilidad, ojalillos resistentes y puntera termoformada con talonera reforzada. Incluye cordones con alma (21 hilos) de hasta 180 cm.\n\nEl borcego Apolo cuenta con una versión ecológica, seleccionala desde el botón debajo del precio al abrir el borcego.",
    fotos: ["img/productos/apolo.jpg"],
    colores: [],
    talles: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: 66900, // en el carrito de Segudab figura 69000
    stock: "Stock a confirmar según talle y cantidad.",
    version: { slug: "borcego-apolo-eco", texto: "♻️ Ver versión ecológica" },
    destacado: true,
    activo: true
  },
  {
    nombre: "Borcego Costurado",
    slug: "borcego-costurado",
    codigo: "ART-BOR-COSTS",
    categoria: "policial",
    tipo: "Borcego",
    descripcion: "Calzado con cordura antidesgarro y cuero ecológico con EVA. Puntera y talonera reforzadas, base expansor PVC pegada, ojalillos de ala ancha y cordones reforzados. Resistente al agua.",
    fotos: ["img/productos/costurado.jpg"],
    colores: [],
    talles: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: 43500, // en el carrito de Segudab figura 35000
    stock: "Stock a confirmar según talle y cantidad.",
    destacado: false,
    activo: true
  },
  {
    nombre: "Botín suela PVC",
    slug: "botin-suela-pvc",
    codigo: "ART-BOT-PVC",
    categoria: "laboral",
    tipo: "Botín",
    descripcion: "Cuero descarne pegado. Punta acero.",
    fotos: ["img/productos/botin-suela-pvc.jpg"],
    colores: [],
    talles: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: 29500, // en el carrito de Segudab figura 24900
    stock: "Stock a confirmar según talle y cantidad.",
    destacado: false,
    activo: true
  },
  {
    nombre: "Botín premium",
    slug: "botin-premium",
    codigo: "ART-BOT-PREM",
    categoria: "laboral",
    tipo: "Botín",
    descripcion: "Base de PU sin necesidad de costura, con cuero flor, cocido y pegado para mayor resistencia.",
    fotos: ["img/productos/botin-premium.jpg"],
    colores: [],
    talles: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: null,
    stock: "Stock a confirmar según talle y cantidad.",
    destacado: false,
    activo: true
  },
  {
    nombre: "Borcego Apolo — Versión ecológica ♻️",
    slug: "borcego-apolo-eco",
    codigo: "ART-BOR-APOLO-ECO",
    categoria: "policial",
    tipo: "Borcego",
    descripcion: "Basado en el modelo Apolo, mantiene la resistencia, comodidad y prestaciones para uso intensivo. Base expasor PVC\n\nEsta versión incorpora materiales y/o procesos de menor impacto ambiental, priorizando durabilidad y desempeño.\n\nEl borcego Apolo Eco cuenta con una versión estándar. Podés seleccionarla desde el botón ubicado debajo del precio al abrir el producto. Sus características son las mismas que las del borcego estándar, con excepción del cuero vacuno. El resto de las especificaciones puede consultarse en la sección del borcego estándar.",
    fotos: ["img/productos/apolo-eco.jpg"],
    colores: [],
    talles: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: 53900, // en el carrito de Segudab figura 49000
    stock: "Stock a confirmar.",
    version: { slug: "borcego-apolo", texto: "Ver versión estándar" },
    destacado: false,
    activo: true
  }
];
