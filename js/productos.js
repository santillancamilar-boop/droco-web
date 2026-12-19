/* =========================================================
   PRODUCTOS — editá acá para agregar, cambiar o sacar modelos
   ---------------------------------------------------------
   Para agregar uno: copiá un bloque { ... }, pegalo y cambiá los datos.
   - slug: la dirección de la ficha (minúsculas y guiones, sin repetir).
     Ej: "borcego-apolo" → producto.html?m=borcego-apolo
   - categoria: "policial" o "laboral"
   - fotos: rutas a las fotos dentro de img/productos/ (la primera es la principal)
   - materiales, suela, caracteristicas: opcionales. Si los dejás vacíos
     no se muestran. Cargá solo datos verificados.
   - precio: número sin puntos (ej: 85000) o null para no mostrarlo
   - destacado: true para que aparezca en el carrusel del inicio
   - activo: false para ocultarlo sin borrarlo
   - demo: SACAR esta línea en los productos reales
   ========================================================= */
var PRODUCTOS = [
  {
    nombre: "Modelo 1001",
    slug: "modelo-1001",
    codigo: "DEMO-1001",
    categoria: "policial",
    descripcion: "Producto de demostración. Reemplazar con la descripción real.",
    fotos: ["img/productos/modelo-1001.jpg", "img/linea-policial.jpg"],
    colores: ["Negro", "Gris"],
    talles: ["38", "39", "40", "41", "42", "43", "44", "45"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: null,
    destacado: true,
    activo: true,
    demo: true
  },
  {
    nombre: "Modelo 1002",
    slug: "modelo-1002",
    codigo: "DEMO-1002",
    categoria: "policial",
    descripcion: "Producto de demostración. Reemplazar con la descripción real.",
    fotos: ["img/productos/modelo-1002.jpg", "img/hero.jpg"],
    colores: ["Negro", "Marrón"],
    talles: ["39", "40", "41", "42", "43", "44"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: null,
    destacado: true,
    activo: true,
    demo: true
  },
  {
    nombre: "Modelo 1003",
    slug: "modelo-1003",
    codigo: "DEMO-1003",
    categoria: "laboral",
    descripcion: "Producto de demostración. Reemplazar con la descripción real.",
    fotos: ["img/productos/modelo-1003.jpg"],
    colores: ["Negro"],
    talles: ["36", "37", "38", "39", "40", "41", "42"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: null,
    destacado: true,
    activo: true,
    demo: true
  },
  {
    nombre: "Modelo 1004",
    slug: "modelo-1004",
    codigo: "DEMO-1004",
    categoria: "laboral",
    descripcion: "Producto de demostración. Reemplazar con la descripción real.",
    fotos: ["img/productos/modelo-1004.jpg", "img/linea-laboral.jpg"],
    colores: ["Negro", "Marrón"],
    talles: ["38", "39", "40", "41", "42", "43", "44", "45", "46"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: null,
    destacado: true,
    activo: true,
    demo: true
  },
  {
    nombre: "Modelo 1005",
    slug: "modelo-1005",
    codigo: "DEMO-1005",
    categoria: "laboral",
    descripcion: "Producto de demostración. Reemplazar con la descripción real.",
    fotos: ["img/linea-laboral.jpg"],
    colores: ["Marrón"],
    talles: ["40", "41", "42", "43", "44"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: null,
    destacado: false,
    activo: true,
    demo: true
  },
  {
    nombre: "Modelo 1006",
    slug: "modelo-1006",
    codigo: "DEMO-1006",
    categoria: "policial",
    descripcion: "Producto de demostración. Reemplazar con la descripción real.",
    fotos: ["img/linea-policial.jpg"],
    colores: ["Negro"],
    talles: ["37", "38", "39", "40", "41", "42", "43"],
    materiales: [],
    suela: "",
    caracteristicas: [],
    precio: null,
    destacado: false,
    activo: true,
    demo: true
  }
];
