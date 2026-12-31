/* =========================================================
   DROCO S.R.L. — Funcionamiento del sitio
   (No hace falta tocar este archivo para cargar productos:
    eso se hace en js/productos.js y js/config.js)
   ========================================================= */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var CATEGORIAS = { policial: "Línea policial", industrial: "Línea industrial" };
  var COLORES = {
    negro: "#111111", gris: "#7a7a7a", "marrón": "#6b4423", marron: "#6b4423", suela: "#b07a3c",
    habano: "#a8692e", camel: "#c19a6b", arena: "#cdb891", beige: "#d8c3a5", azul: "#1f3a68",
    "azul marino": "#1b2440", verde: "#3d5233", "verde oliva": "#556b2f", blanco: "#f2f2f2",
    bordo: "#5c1a1b", coyote: "#81613c"
  };
  var ICONO_FLECHA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  var ICONO_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.31l-.35-.2-3.57.93.96-3.48-.23-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44a9.38 9.38 0 0 1 9.44 9.45c0 5.2-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.7l6.1-1.6a11.32 11.32 0 0 0 5.36 1.37h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.33-8.05"/></svg>';

  var FLECHA_IZQ = ICONO_FLECHA.replace("m9 18 6-6-6-6", "m15 18-6-6 6-6");

  // ---------- Utilidades ----------
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function normalizar(t) { return String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }
  function colorMuestra(nombre) { return COLORES[String(nombre).trim().toLowerCase()] || "#444444"; }
  function ordenarTalles(t) { return t.slice().sort(function (a, b) { return (parseFloat(a) - parseFloat(b)) || String(a).localeCompare(b); }); }
  function lista(v) { return Array.isArray(v) ? v.filter(function (x) { return String(x).trim() !== ""; }) : []; }
  function unicos(arr) { return arr.filter(function (v, i) { return arr.indexOf(v) === i; }); }

  function esCalzado(p) { return !p || (p.tipo !== "Cinto" && lista(p.talles).length > 0); }
  function unidad(p, n) {
    var calzado = esCalzado(p);
    return calzado ? (n === 1 ? " par" : " pares") : (n === 1 ? " unidad" : " unidades");
  }
  function precioTexto(p) {
    var n = Number(p);
    return p != null && p !== "" && n > 0 ? "$" + n.toLocaleString("es-AR") : "Consultar";
  }
  function textoDescripcion(p) { return Array.isArray(p.descripcion) ? p.descripcion.join(". ") : (p.descripcion || ""); }
  // Precio mayorista si está cargado; si no, "Consultar precio"
  function precioMayor(p) {
    return tienePrecio(p) ? '<span class="consultar-precio">' + precioTexto(p.precio) + ' <small>Precio mayorista</small></span>'
      : '<span class="consultar-precio">Consultar precio <small>Solo mayorista</small></span>';
  }
  function tienePrecio(p) { return p.precio != null && p.precio !== "" && Number(p.precio) > 0; }

  function productosActivos() {
    return (window.PRODUCTOS || []).filter(function (p) { return p.activo !== false; });
  }

  // ---------- WhatsApp ----------
  function createWhatsAppLink(phone, productName, productCode) {
    var message = "Hola, quisiera consultar por el modelo " + productName + ".";
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
  }
  function linkMayor(p) {
    return "cotizacion?m=" + encodeURIComponent(p.slug);
  }
  function linkWhatsApp(mensaje) {
    return "https://wa.me/" + ((window.EMPRESA && EMPRESA.whatsapp) || "") + "?text=" + encodeURIComponent(mensaje);
  }

  // ---------- Tarjeta de producto ----------
  function tarjeta(p) {
    var foto = lista(p.fotos)[0];
    var colores = lista(p.colores).map(function (c) {
      return '<li title="' + esc(c) + '" style="background:' + colorMuestra(c) + '"><span class="sr-only">' + esc(c) + "</span></li>";
    }).join("");
    return '<a class="producto-card card revelar" href="producto?m=' + encodeURIComponent(p.slug) + '">' +
      '<div class="foto">' +
        (foto ? '<img src="' + esc(foto) + '" alt="' + esc(p.nombre + " — " + CATEGORIAS[p.categoria]) + '" loading="lazy">' : "") +
        (p.demo ? '<span class="badge-demo">Demo</span>' : "") +
      "</div>" +
      '<div class="info">' +
        '<p class="cat">' + esc(p.tipo || "Calzado") + "</p>" +
        "<h3>" + esc(p.nombre) + "</h3>" +
        (colores ? '<ul class="colores" aria-label="Colores disponibles">' + colores + "</ul>" : "") +
        '<p class="precio-card">' + precioMayor(p) + '</p>' +
        '<span class="ver"><span>Ver producto</span><span>' + ICONO_FLECHA + "</span></span>" +
      "</div></a>";
  }

  // ---------- Aparición al desplazarse ----------
  var observador = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("visible"); observador.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -60px 0px" })
    : null;
  function revelar(ctx) {
    $$(".revelar:not(.visible)", ctx).forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i, 8) * 0.05 + "s";
      if (observador) observador.observe(el); else el.classList.add("visible");
    });
  }

  // ---------- Menú, buscador y pie ----------
  function iniciarNavegacion() {
    var btnMenu = $(".hamburguesa"), menu = $(".menu-movil");
    var btnBuscar = $(".btn-buscar"), panel = $(".panel-buscar");
    if (btnMenu) btnMenu.addEventListener("click", function () {
      var abierto = menu.classList.toggle("abierto");
      btnMenu.setAttribute("aria-expanded", abierto);
      btnMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });
    if (btnBuscar) btnBuscar.addEventListener("click", function () {
      var abierto = panel.classList.toggle("abierto");
      btnBuscar.setAttribute("aria-expanded", abierto);
      if (abierto) setTimeout(function () { $("input", panel).focus(); }, 150);
    });
  }

  function completarDatosEmpresa() {
    var E = window.EMPRESA || {};
    $$("[data-empresa]").forEach(function (el) {
      var v = E[el.getAttribute("data-empresa")];
      var k = el.getAttribute("data-empresa");
      if (v && k === "email") el.innerHTML = '<a class="link-dato" href="mailto:' + esc(v) + '">' + esc(v) + "</a>";
      else if (v && k === "telefonoDueno" && E.whatsappDueno) el.innerHTML = '<a class="link-dato" href="https://wa.me/' + esc(E.whatsappDueno) + "?text=" + encodeURIComponent("Hola Marco, quisiera hacer una consulta.") + '" target="_blank" rel="noopener noreferrer">' + esc(v) + "</a>";
      else if (v && k === "telefono" && E.whatsapp) el.innerHTML = '<a class="link-dato" href="' + linkWhatsApp("Hola Droco, quisiera hacer una consulta.") + '" target="_blank" rel="noopener noreferrer">' + esc(v) + "</a>";
      else el.innerHTML = v ? esc(v) : '<span class="pendiente">[A completar]</span>';
    });
    var redes = $(".redes");
    if (redes) {
      var iconos = {
        instagram: "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z",
        facebook: "M24 12.1C24 5.4 18.6 0 12 0S0 5.4 0 12.1c0 6 4.4 11 10.1 11.9v-8.4h-3v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9v2.3h3.3l-.5 3.5h-2.8V24C19.6 23.1 24 18.1 24 12.1z",
        youtube: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"
      };
      var html = Object.keys(iconos).filter(function (k) { return E.redes && E.redes[k]; }).map(function (k) {
        return '<a href="' + esc(E.redes[k]) + '" target="_blank" rel="noopener noreferrer" aria-label="' + k + '"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + iconos[k] + '"/></svg></a>';
      }).join("");
      redes.innerHTML = html || '<p class="pendiente" style="font-size:.75rem">[Redes a completar en js/config.js]</p>';
    }
    var flotante = $(".wa-flotante");
    if (flotante) flotante.href = linkWhatsApp("Hola, quisiera hacer una consulta sobre sus productos.");
    var anio = $("[data-anio]");
    if (anio) anio.textContent = new Date().getFullYear();
  }

  // ---------- Inicio: carrusel ----------
  function iniciarCarrusel() {
    var pista = $(".carrusel-pista");
    if (!pista) return;
    var destacados = productosActivos().filter(function (p) { return p.destacado; });
    pista.innerHTML = destacados.length
      ? destacados.map(tarjeta).join("")
      : '<p class="card vacio muted">Todavía no hay productos destacados.</p>';
    $$(".flecha").forEach(function (b) {
      b.addEventListener("click", function () {
        pista.scrollBy({ left: (b.classList.contains("der") ? 1 : -1) * pista.clientWidth * 0.8, behavior: "smooth" });
      });
    });
  }

  // ---------- Catálogo con filtros ----------
  function iniciarCatalogo() {
    var raiz = $("[data-catalogo]");
    if (!raiz) return;
    var fija = raiz.getAttribute("data-catalogo") || ""; // "policial", "laboral" o ""
    var todos = productosActivos().filter(function (p) { return !fija || p.categoria === fija; });

    var q = $("#f-q"), cat = $("#f-categoria"), tipo = $("#f-tipo"), precio = $("#f-precio"), talle = $("#f-talle"), color = $("#f-color"), orden = $("#f-orden");
    // Cartel para todo el calzado (se oculta si se filtra algo que no es calzado, ej: cintos)
    var cartel = window.EMPRESA && EMPRESA.cartelCalzado ? document.createElement("div") : null;
    if (cartel) {
      cartel.className = "cartel-calzado";
      cartel.innerHTML = '<strong class="display">' + esc(EMPRESA.cartelCalzado.titulo) + "</strong><p>" + esc(EMPRESA.cartelCalzado.detalle) + "</p>";
      $("#resultados").insertAdjacentElement("beforebegin", cartel);
    }
    var grilla = $("#resultados"), contador = $("#contador"), limpiar = $("#limpiar"), vacio = $("#vacio");

    function opciones(sel, valores) {
      valores.forEach(function (v) { sel.insertAdjacentHTML("beforeend", '<option value="' + esc(v) + '">' + esc(v) + "</option>"); });
      sel.closest("div").hidden = valores.length === 0;
    }
    opciones(tipo, unicos(todos.map(function (p) { return p.tipo; }).filter(Boolean)).sort(function (a, b) { return a.localeCompare(b, "es"); }));
    opciones(talle, ordenarTalles(unicos([].concat.apply([], todos.map(function (p) { return lista(p.talles); })))));
    opciones(color, unicos([].concat.apply([], todos.map(function (p) { return lista(p.colores); }))).sort(function (a, b) { return a.localeCompare(b, "es"); }));

    // Rangos de precio armados según los precios cargados
    // Venta solo por mayor: los precios no se muestran, así que no hay filtro ni orden por precio
    var precios = [];
    if (precios.length >= 2) {
      var redondear = function (n) { return Math.round(n / 5000) * 5000; };
      var fmt = function (n) { return "$" + n.toLocaleString("es-AR"); };
      var cortes = unicos([redondear(precios[Math.floor(precios.length / 3)]), redondear(precios[Math.floor(precios.length * 2 / 3)])])
        .filter(function (c) { return c > precios[0] && c <= precios[precios.length - 1]; });
      var rangos = [];
      if (cortes.length) {
        rangos.push(["0-" + cortes[0], "Menos de " + fmt(cortes[0])]);
        if (cortes[1]) rangos.push([cortes[0] + "-" + cortes[1], "Entre " + fmt(cortes[0]) + " y " + fmt(cortes[1])]);
        rangos.push([(cortes[1] || cortes[0]) + "-", "Desde " + fmt(cortes[1] || cortes[0])]);
      }
      rangos.push(["consultar", "Precio a consultar"]);
      rangos.forEach(function (r) { precio.insertAdjacentHTML("beforeend", '<option value="' + r[0] + '">' + r[1] + "</option>"); });
    }
    precio.closest("div").hidden = precios.length < 2;
    if (precios.length < 2) $$('#f-orden option[value^="precio"]').forEach(function (o) { o.remove(); });

    // Valores iniciales desde la dirección (ej: catalogo.html?q=apolo)
    var params = new URLSearchParams(location.search);
    q.value = params.get("q") || "";
    if (cat) cat.value = params.get("categoria") || "";
    tipo.value = params.get("tipo") || "";
    precio.value = params.get("precio") || "";
    talle.value = params.get("talle") || "";
    color.value = params.get("color") || "";
    orden.value = params.get("orden") || "az";
    if (!orden.value) orden.value = "az";

    function enRango(p, r) {
      if (!r) return true;
      if (r === "consultar") return !tienePrecio(p);
      if (!tienePrecio(p)) return false;
      var lim = r.split("-"), n = Number(p.precio);
      return n >= Number(lim[0] || 0) && (lim[1] === "" || n < Number(lim[1]));
    }

    function filtrar() {
      var texto = normalizar(q.value), c = cat ? cat.value : "", t = talle.value, col = normalizar(color.value), tp = tipo.value, pr = precio.value;
      var res = todos.filter(function (p) {
        return (!c || p.categoria === c) &&
          (!tp || p.tipo === tp) &&
          enRango(p, pr) &&
          (!t || lista(p.talles).indexOf(t) >= 0) &&
          (!col || lista(p.colores).some(function (x) { return normalizar(x) === col; })) &&
          (!texto || normalizar(p.nombre).indexOf(texto) >= 0 || normalizar(p.codigo).indexOf(texto) >= 0 || normalizar(textoDescripcion(p)).indexOf(texto) >= 0);
      });
      res.sort(function (a, b) { return a.nombre.localeCompare(b.nombre, "es", { numeric: true }); });
      if (orden.value === "za") res.reverse();
      if (orden.value === "precio-asc" || orden.value === "precio-desc") {
        var dir = orden.value === "precio-asc" ? 1 : -1;
        res.sort(function (a, b) {
          var pa = tienePrecio(a) ? Number(a.precio) : null, pb = tienePrecio(b) ? Number(b.precio) : null;
          if (pa === null && pb === null) return 0;
          if (pa === null) return 1;
          if (pb === null) return -1;
          return (pa - pb) * dir;
        });
      }

      grilla.innerHTML = res.map(tarjeta).join("");
      grilla.hidden = res.length === 0;
      vacio.hidden = res.length !== 0;
      if (cartel) cartel.hidden = !res.some(esCalzado);
      contador.innerHTML = "<strong>" + res.length + "</strong> " + (res.length === 1 ? "resultado" : "resultados");
      limpiar.hidden = !(q.value || (cat && cat.value) || t || color.value || tp || pr);
      revelar(grilla);

      var sp = new URLSearchParams();
      if (q.value) sp.set("q", q.value);
      if (cat && cat.value) sp.set("categoria", cat.value);
      if (tp) sp.set("tipo", tp);
      if (pr) sp.set("precio", pr);
      if (t) sp.set("talle", t);
      if (color.value) sp.set("color", color.value);
      if (orden.value !== "az") sp.set("orden", orden.value);
      var qs = sp.toString();
      history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
    }

    function borrarFiltros() {
      q.value = ""; if (cat) cat.value = ""; tipo.value = ""; precio.value = ""; talle.value = ""; color.value = "";
      filtrar();
    }

    [q, cat, tipo, precio, talle, color, orden].forEach(function (el) {
      if (el) el.addEventListener(el === q ? "input" : "change", filtrar);
    });
    limpiar.addEventListener("click", borrarFiltros);
    $("#limpiar-vacio").addEventListener("click", borrarFiltros);

    var btnFiltros = $(".btn-filtros"), campos = $(".filtros-campos");
    btnFiltros.addEventListener("click", function () {
      var cerrado = campos.classList.toggle("cerrado");
      btnFiltros.setAttribute("aria-expanded", !cerrado);
    });

    filtrar();
  }

  // ---------- Ficha de producto ----------
  function iniciarFicha() {
    var raiz = $("[data-ficha]");
    if (!raiz) return;
    var slug = new URLSearchParams(location.search).get("m");
    var p = productosActivos().filter(function (x) { return x.slug === slug; })[0];

    if (!p) {
      document.title = "Producto no encontrado | DROCO S.R.L.";
      raiz.innerHTML = '<div class="no-encontrado"><p class="display num">404</p><h1 class="display">Producto no encontrado</h1>' +
        '<p>El modelo que buscás no existe o ya no está disponible.</p><a class="btn" href="catalogo">Ir al catálogo</a></div>';
      return;
    }

    // SEO: título y descripción de la página
    var desc = (textoDescripcion(p) || (p.nombre + " — " + CATEGORIAS[p.categoria] + " de DROCO S.R.L.")).slice(0, 155);
    document.title = p.nombre + " | Droco S.R.L.";
    var meta = $('meta[name="description"]'); if (meta) meta.setAttribute("content", desc);
    var ogt = $('meta[property="og:title"]'); if (ogt) ogt.setAttribute("content", p.nombre + " | DROCO S.R.L.");
    var ogi = $('meta[property="og:image"]'); if (ogi && lista(p.fotos)[0]) ogi.setAttribute("content", lista(p.fotos)[0]);

    var fotos = lista(p.fotos);
    var wa = createWhatsAppLink((window.EMPRESA && EMPRESA.whatsapp) || "", p.nombre, p.codigo);
    var paginaLinea = p.categoria;

    function bloque(titulo, contenido) { return '<div class="dato"><h2>' + titulo + "</h2>" + contenido + "</div>"; }
    var datos = "";
    if (lista(p.colores).length) datos += bloque("Colores", '<ul class="chips">' + lista(p.colores).map(function (c) {
      return '<li class="chip-color"><i style="background:' + colorMuestra(c) + '"></i>' + esc(c) + "</li>"; }).join("") + "</ul>");
    if (lista(p.talles).length) datos += bloque(esCalzado(p) ? "Talles" : "Medidas", '<ul class="chips">' + ordenarTalles(lista(p.talles)).map(function (t) {
      return '<li class="chip-talle">' + esc(t) + "</li>"; }).join("") + "</ul>");
    if (lista(p.materiales).length) datos += bloque("Materiales", '<ul class="lista-tecnica">' + lista(p.materiales).map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>");
    if (p.suela) datos += bloque("Suela", "<p>" + esc(p.suela) + "</p>");
    if (lista(p.caracteristicas).length) datos += bloque("Características técnicas", '<ul class="lista-tecnica">' + lista(p.caracteristicas).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>");

    var galeria = fotos.length
      ? '<button type="button" class="galeria-principal card" aria-label="Ampliar imagen"><img id="foto-principal" src="' + esc(fotos[0]) + '" alt="' + esc(p.nombre) + ' — foto 1 de ' + fotos.length + '"><span class="lupa"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg></span></button>' +
        (fotos.length > 1 ? '<div class="miniaturas">' + fotos.map(function (f, i) {
          return '<button type="button" data-i="' + i + '" class="' + (i === 0 ? "activa" : "") + '" aria-label="Ver foto ' + (i + 1) + '"><img src="' + esc(f) + '" alt="" loading="lazy"></button>'; }).join("") + "</div>" : "")
      : '<div class="galeria-principal card"></div>';

    var precio = '<p class="precio">' + precioMayor(p) + '</p>';
    // Mismo orden que la página principal: primero los destacados, después el resto
    var activos = productosActivos();
    activos = activos.filter(function (x) { return x.destacado; }).concat(activos.filter(function (x) { return !x.destacado; }));
    var idx = activos.indexOf(p);
    var anterior = activos[(idx - 1 + activos.length) % activos.length], siguiente = activos[(idx + 1) % activos.length];
    var version = p.version && activos.filter(function (x) { return x.slug === p.version.slug; })[0]
      ? '<a class="btn-borde version" href="producto?m=' + encodeURIComponent(p.version.slug) + '">' + esc(p.version.texto) + "</a>" : "";
    var mayor =
      '<div class="caja-mayor">' +
        '<p class="caja-mayor-titulo display">Precio único mayorista</p>' +
        '<p><strong>Somos fabricantes y vendemos directo de fábrica, únicamente por mayor.</strong> Consultanos el precio por WhatsApp indicando ' + (esCalzado(p) ? "talles" : (lista(p.colores).length > 1 ? "colores, medidas" : "medidas")) + ' y cantidades.</p>' +
        '<a class="btn btn-mayor" href="' + linkMayor(p) + '">' + ICONO_WA + " Consultar precio por mayor</a>" +
      "</div>";

    raiz.innerHTML =
      '<div class="container">' +
        '<div class="ficha">' +
          '<div><nav class="migas" aria-label="Ruta"><a href="./">Inicio</a>' + ICONO_FLECHA.replace('stroke-width="3"', 'stroke-width="2" width="14" height="14"') +
          '<a href="catalogo">Catálogo</a>' + ICONO_FLECHA.replace('stroke-width="3"', 'stroke-width="2" width="14" height="14"') +
          "<span>" + esc(p.nombre) + "</span></nav>" +
          galeria + "</div>" +
          "<div>" +
            '<div class="ficha-cat"><a href="catalogo">' + esc(p.tipo || "Calzado") + "</a></div>" +
            '<h1 class="display">' + esc(p.nombre) + "</h1>" +
            precio + version +
            (Array.isArray(p.descripcion)
              ? '<ul class="lista-tecnica descripcion-items">' + p.descripcion.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>"
              : (p.descripcion ? '<p class="descripcion">' + esc(p.descripcion) + "</p>" : "")) +
            (p.stock ? '<p class="stock">' + esc(p.stock) + "</p>" : "") +
            '<div class="ficha-detalles">' + datos + "</div>" +
            '<a class="btn-wa btn-wa-secundario" href="' + wa + '" target="_blank" rel="noopener noreferrer">' + ICONO_WA + " Consultar por WhatsApp</a>" +
            mayor +
          "</div>" +
        "</div>" +
        '<div class="ficha-condiciones">' +
          '<div data-pagos hidden><h2>Medios de pago</h2><ul></ul></div>' +
          '<div data-condiciones hidden><h2>Envíos y condiciones</h2><ul></ul></div>' +
        "</div>" +
        (activos.length > 1 ? '<nav class="pasar-modelo" aria-label="Pasar de modelo">' +
          '<a class="ant" href="producto?m=' + encodeURIComponent(anterior.slug) + '" aria-label="Modelo anterior: ' + esc(anterior.nombre) + '">' + FLECHA_IZQ + "<span>" + esc(anterior.nombre) + "</span></a>" +
          '<a class="sig" href="producto?m=' + encodeURIComponent(siguiente.slug) + '" aria-label="Modelo siguiente: ' + esc(siguiente.nombre) + '">' + ICONO_FLECHA + "<span>" + esc(siguiente.nombre) + "</span></a></nav>" : "") +
      "</div>" +
      '<div class="wa-fijo">' +
        (activos.length > 1 ? '<a class="fijo-flecha" href="producto?m=' + encodeURIComponent(anterior.slug) + '" aria-label="Anterior: ' + esc(anterior.nombre) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></a>' : "") +
        '<a class="btn-fijo-pedido" href="' + linkMayor(p) + '">' + ICONO_WA + ' Precio por mayor</a>' +
        (activos.length > 1 ? '<a class="fijo-flecha" href="producto?m=' + encodeURIComponent(siguiente.slug) + '" aria-label="Siguiente: ' + esc(siguiente.nombre) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></a>' : "") +
      "</div>";

    completarExtras();

    // Pasar de modelo más rápido: se adelantan las fotos de los vecinos y sirven las flechas del teclado
    if (activos.length > 1) {
      window.addEventListener("load", function () {
        [siguiente, anterior].forEach(function (x) { if (lista(x.fotos)[0]) new Image().src = lista(x.fotos)[0]; });
      });
      document.addEventListener("keydown", function (e) {
        if (e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || $(".lightbox").classList.contains("abierto")) return;
        if (e.key === "ArrowRight") location.href = "producto?m=" + encodeURIComponent(siguiente.slug);
        if (e.key === "ArrowLeft") location.href = "producto?m=" + encodeURIComponent(anterior.slug);
      });
    }

    // Relacionados
    var otros = productosActivos().filter(function (x) { return x.tipo === p.tipo && x.slug !== p.slug; }).slice(0, 4);
    var rel = $("#relacionados");
    if (rel && otros.length) {
      rel.hidden = false;
      $(".grilla", rel).innerHTML = otros.map(tarjeta).join("");
      revelar(rel);
    }

    // Galería + imagen ampliada
    if (!fotos.length) return;
    var actual = 0, principal = $("#foto-principal"), lb = $(".lightbox"), lbImg = $("img", lb);
    function mostrar(i) {
      actual = (i + fotos.length) % fotos.length;
      principal.src = fotos[actual];
      principal.alt = p.nombre + " — foto " + (actual + 1) + " de " + fotos.length;
      lbImg.src = fotos[actual];
      $$(".miniaturas button").forEach(function (b, k) { b.classList.toggle("activa", k === actual); });
    }
    $$(".miniaturas button").forEach(function (b) { b.addEventListener("click", function () { mostrar(+b.getAttribute("data-i")); }); });
    // Tocar un color muestra la foto de ese color (si hay una con ese nombre)
    $$(".chip-color").forEach(function (ch) {
      var nombre = normalizar(ch.textContent);
      var k = fotos.map(function (f) { return normalizar(f); }).findIndex(function (f) { return f.indexOf("-" + nombre + ".") >= 0; });
      if (k < 0) return;
      ch.classList.add("con-foto"); ch.setAttribute("role", "button"); ch.setAttribute("tabindex", "0");
      function ir() { mostrar(k); $$(".chip-color").forEach(function (o) { o.classList.toggle("activo", o === ch); }); }
      ch.addEventListener("click", ir);
      ch.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ir(); } });
    });
    function abrir() { lbImg.src = fotos[actual]; lbImg.alt = principal.alt; lb.classList.add("abierto"); document.body.style.overflow = "hidden"; $(".lb-cerrar").focus(); }
    function cerrar() { lb.classList.remove("abierto"); document.body.style.overflow = ""; }
    $(".galeria-principal").addEventListener("click", abrir);
    $(".lb-cerrar").addEventListener("click", cerrar);
    lb.addEventListener("click", function (e) { if (e.target === lb) cerrar(); });
    $(".lb-ant").hidden = $(".lb-sig").hidden = fotos.length < 2;
    $(".lb-ant").addEventListener("click", function () { mostrar(actual - 1); });
    $(".lb-sig").addEventListener("click", function () { mostrar(actual + 1); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("abierto")) return;
      if (e.key === "Escape") cerrar();
      if (e.key === "ArrowRight") mostrar(actual + 1);
      if (e.key === "ArrowLeft") mostrar(actual - 1);
    });
  }

  // ---------- Formulario de contacto ----------
  function iniciarContacto() {
    var form = $("#form-contacto");
    if (!form) return;
    var reglas = {
      nombre: function (v) { return v.trim().length >= 2 ? "" : "Ingresá tu nombre"; },
      telefono: function (v) { return !v.trim() || /^[0-9+()\s-]{6,20}$/.test(v.trim()) ? "" : "Ingresá un teléfono válido"; },
      mensaje: function (v) { return v.trim().length >= 10 ? "" : "Contanos un poco más (mínimo 10 caracteres)"; }
    };
    function validar(campo) {
      var el = form.elements[campo], err = reglas[campo](el.value), caja = $("#err-" + campo);
      el.setAttribute("aria-invalid", err ? "true" : "false");
      caja.textContent = err; caja.hidden = !err;
      return !err;
    }
    Object.keys(reglas).forEach(function (c) {
      form.elements[c].addEventListener("blur", function () { validar(c); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = Object.keys(reglas).map(validar).every(Boolean);
      if (!ok) { var primero = $('[aria-invalid="true"]', form); if (primero) primero.focus(); return; }
      var f = form.elements;
      var texto = "Hola, soy " + f.nombre.value.trim() + (f.empresa.value.trim() ? " (" + f.empresa.value.trim() + ")" : "") + ".\n" +
        "Tipo de consulta: " + f.tipo.options[f.tipo.selectedIndex].text + ".\n" +
        (f.telefono.value.trim() ? "Teléfono: " + f.telefono.value.trim() + ".\n" : "") +
        "\n" + f.mensaje.value.trim();
      window.open(linkWhatsApp(texto), "_blank", "noopener");
      $(".ok", form).classList.add("visible");
      form.reset();
    });
  }

  // ---------- Outlet: consulta por WhatsApp ----------
  function iniciarOutlet() {
    var form = $("#form-outlet");
    if (!form) return;
    var f = form.elements;
    var calzado = productosActivos().filter(esCalzado);
    function opciones(sel, valores) {
      valores.forEach(function (v) { sel.insertAdjacentHTML("beforeend", '<option value="' + esc(v) + '">' + esc(v) + "</option>"); });
    }
    opciones(f.modelo, calzado.map(function (p) { return p.nombre; }).sort(function (a, b) { return a.localeCompare(b, "es"); }));
    opciones(f.talle, ordenarTalles(unicos([].concat.apply([], calzado.map(function (p) { return lista(p.talles); })))));
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nombre = f.nombre.value.trim(), n = parseInt(f.cantidad.value, 10);
      var texto = "Hola Droco" + (nombre ? ", soy " + nombre : "") + ". Quisiera consultar por el OUTLET (borcegos con fallas).\n\n" +
        "Compra: " + f.compra.value + "\n" +
        "Modelo: " + (f.modelo.value || "cualquiera") + "\n" +
        "Talle: " + (f.talle.value || "cualquiera") + "\n" +
        "Cantidad: " + (n > 0 ? n + (n === 1 ? " par" : " pares") : "a definir") + "\n\n" +
        "¿Qué tienen disponible, qué falla tiene y qué precio?";
      window.open(linkWhatsApp(texto), "_blank", "noopener");
      $(".ok", form).classList.add("visible");
    });
  }

  // ---------- Carrito de pedido (se guarda en el navegador) ----------
  var CARRITO_KEY = "droco-carrito";
  var carrito = [];
  function cargarCarrito() {
    try { var c = JSON.parse(localStorage.getItem(CARRITO_KEY) || "[]"); if (Array.isArray(c)) carrito = c; } catch (e) { carrito = []; }
  }
  function guardarCarrito() { try { localStorage.setItem(CARRITO_KEY, JSON.stringify(carrito)); } catch (e) {} }
  function mismoItem(a, b) { return a.slug === b.slug && (a.talle || "") === (b.talle || "") && (a.color || "") === (b.color || ""); }
  function variante(it) {
    return [it.talle ? "Talle " + it.talle : "", it.color ? it.color : ""].filter(Boolean).join(" · ") || "A coordinar";
  }

  function agregarAlCarrito(item) {
    var existente = carrito.filter(function (x) { return mismoItem(x, item); })[0];
    if (existente) existente.cantidad += item.cantidad;
    else carrito.push(item);
    guardarCarrito();
    renderCarrito();
  }
  function cambiarCantidad(i, delta) {
    if (!carrito[i]) return;
    carrito[i].cantidad = Math.max(1, carrito[i].cantidad + delta);
    guardarCarrito(); renderCarrito();
  }
  function quitarDelCarrito(i) { carrito.splice(i, 1); guardarCarrito(); renderCarrito(); }

  function totales() {
    var total = 0, unidades = 0, sinPrecio = 0;
    carrito.forEach(function (it) {
      unidades += it.cantidad;
      if (Number(it.precio) > 0) total += Number(it.precio) * it.cantidad; else sinPrecio++;
    });
    return { total: total, unidades: unidades, sinPrecio: sinPrecio };
  }

  function renderCarrito() {
    var t = totales();
    $$(".contador-carrito").forEach(function (el) { el.textContent = t.unidades; el.hidden = t.unidades === 0; });
    var lista = $("#carrito-items");
    if (!lista) return;
    if (!carrito.length) {
      lista.innerHTML = '<p class="carrito-vacio">Todavía no agregaste productos.<br><a href="catalogo">Ver catálogo</a></p>';
    } else {
      lista.innerHTML = carrito.map(function (it, i) {
        var sub = Number(it.precio) > 0 ? precioTexto(Number(it.precio) * it.cantidad) : "Consultar";
        return '<div class="carrito-item">' +
          (it.foto ? '<img src="' + esc(it.foto) + '" alt="">' : "<span></span>") +
          '<div class="carrito-item-info">' +
            '<a href="producto?m=' + encodeURIComponent(it.slug) + '" class="carrito-item-nombre">' + esc(it.nombre) + "</a>" +
            '<span class="carrito-item-meta">' + esc(variante(it)) + "</span>" +
            '<div class="carrito-item-acciones">' +
              '<button type="button" data-accion="menos" data-i="' + i + '" aria-label="Restar uno">−</button>' +
              '<span aria-label="Cantidad">' + it.cantidad + "</span>" +
              '<button type="button" data-accion="mas" data-i="' + i + '" aria-label="Sumar uno">+</button>' +
              '<button type="button" class="quitar" data-accion="quitar" data-i="' + i + '" aria-label="Quitar ' + esc(it.nombre) + '">Quitar</button>' +
            "</div>" +
          "</div>" +
          '<span class="carrito-item-sub">' + sub + "</span>" +
        "</div>";
      }).join("");
    }
    $("#carrito-total").textContent = "$" + t.total.toLocaleString("es-AR");
    var nota = $("#carrito-sin-precio");
    nota.hidden = !t.sinPrecio;
    nota.textContent = t.sinPrecio ? "+ " + t.sinPrecio + (t.sinPrecio === 1 ? " producto" : " productos") + " a consultar" : "";
    $("#carrito-vaciar").hidden = !carrito.length;
  }

  function iniciarCarrito() {
    cargarCarrito();
    var panel = $(".carrito"), fondo = $(".carrito-fondo");
    if (!panel) return;
    function abrir() { panel.classList.add("abierto"); fondo.classList.add("abierto"); panel.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; setTimeout(function () { $(".carrito-cerrar").focus(); }, 50); }
    function cerrar() { panel.classList.remove("abierto"); fondo.classList.remove("abierto"); panel.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
    window.DROCO_abrirCarrito = abrir;
    $$(".btn-carrito").forEach(function (b) { b.addEventListener("click", abrir); });
    $(".carrito-cerrar").addEventListener("click", cerrar);
    fondo.addEventListener("click", cerrar);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("abierto")) cerrar(); });

    $("#carrito-items").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-accion]");
      if (!b) return;
      var i = +b.getAttribute("data-i"), a = b.getAttribute("data-accion");
      if (a === "mas") cambiarCantidad(i, 1);
      if (a === "menos") cambiarCantidad(i, -1);
      if (a === "quitar") quitarDelCarrito(i);
    });
    $("#carrito-vaciar").addEventListener("click", function () {
      if (confirmarVaciar.hidden) { confirmarVaciar.hidden = false; return; }
    });
    var confirmarVaciar = $("#carrito-confirmar");
    $("#vaciar-si").addEventListener("click", function () { carrito = []; guardarCarrito(); renderCarrito(); confirmarVaciar.hidden = true; });
    $("#vaciar-no").addEventListener("click", function () { confirmarVaciar.hidden = true; });

    // Enviar pedido por WhatsApp
    $("#form-pedido").addEventListener("submit", function (e) {
      e.preventDefault();
      var f = e.target.elements, error = $("#pedido-error");
      var nombre = f.nombre.value.trim(), tel = f.telefono.value.trim(), email = f.email.value.trim();
      var msg = "";
      if (!carrito.length) msg = "Primero agregá productos al carrito.";
      else if (!nombre || !tel) msg = "Completá nombre y teléfono para enviar el pedido.";
      else if (!/^[0-9+()\s-]{6,20}$/.test(tel)) msg = "Revisá el teléfono.";
      error.textContent = msg; error.hidden = !msg;
      f.nombre.setAttribute("aria-invalid", carrito.length && !nombre ? "true" : "false");
      f.telefono.setAttribute("aria-invalid", carrito.length && (!tel || !/^[0-9+()\s-]{6,20}$/.test(tel)) ? "true" : "false");
      if (msg) return;

      var t = totales();
      var texto = "Hola Droco, quiero hacer un pedido desde la web:\n\n" +
        "Nombre: " + nombre + "\n" +
        "Teléfono: " + tel + "\n" +
        (email ? "Email: " + email + "\n" : "") +
        "\nProductos:\n" +
        carrito.map(function (it) {
          return "- " + it.cantidad + " x " + it.nombre + " — " + variante(it) +
            (Number(it.precio) > 0 ? " — " + precioTexto(it.precio) + " c/u" : " — precio a consultar");
        }).join("\n") +
        "\n\nTotal estimado: $" + t.total.toLocaleString("es-AR") +
        (t.sinPrecio ? " (+ " + t.sinPrecio + " a consultar)" : "") +
        "\n\n¿Me podrían confirmar stock, precio final y formas de pago?";
      window.open(linkWhatsApp(texto), "_blank", "noopener");
      $("#pedido-ok").hidden = false;
    });
    renderCarrito();
  }

  // ---------- Barra superior, aviso, pagos, envíos, mayorista, mapa ----------
  function completarExtras() {
    var E = window.EMPRESA || {};
    var barra = $(".barra-superior");
    if (barra) {
      var partes = [];
      if (E.telefono || E.whatsapp) partes.push('<a href="' + linkWhatsApp("Hola, quisiera hacer una consulta.") + '" target="_blank" rel="noopener noreferrer">WhatsApp de la fábrica ' + esc(E.telefono || "") + "</a>");
      if (E.barraSuperior) partes.push("<span>" + esc(E.barraSuperior) + "</span>");
      barra.querySelector(".container").innerHTML = partes.join("");
      barra.hidden = !partes.length;
      document.body.classList.toggle("sin-barra", !partes.length);
    }
    var aviso = $(".aviso");
    if (aviso) {
      var propio = aviso.hasAttribute("data-propio"); // la página trae su propio aviso (ej: Outlet)
      aviso.hidden = !propio && !E.aviso;
      if (E.aviso && !propio) aviso.innerHTML = '<a href="cotizacion">' + esc(E.aviso) + " →</a>";
    }
    var pagos = lista(E.mediosDePago);
    $$("[data-pagos]").forEach(function (box) {
      box.hidden = !pagos.length;
      var ul = $("ul", box); if (ul) ul.innerHTML = pagos.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("");
    });
    $$("[data-envios]").forEach(function (el) { el.hidden = !E.envios; el.querySelector("p").textContent = E.envios || ""; });
    var conds = lista(E.condiciones);
    $$("[data-condiciones]").forEach(function (box) {
      box.hidden = !conds.length;
      var ul = $("ul", box); if (ul) ul.innerHTML = conds.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("");
    });
    $$("[data-envios-texto]").forEach(function (el) { el.textContent = E.envios || ""; el.hidden = !E.envios; });
    $$("[data-mayorista]").forEach(function (a) { a.href = "cotizacion"; a.removeAttribute("target"); });
    var mapa = $("#mapa");
    if (mapa) {
      if (E.direccion) {
        mapa.hidden = false;
        var ifr = $("iframe", mapa), q = encodeURIComponent(E.direccion);
        if (!ifr.src) ifr.src = "https://www.google.com/maps?q=" + q + "&z=16&output=embed";
        var ir = $("#como-llegar"); if (ir) ir.href = "https://www.google.com/maps/dir/?api=1&destination=" + q;
      } else mapa.hidden = true;
    }
  }

  // ---------- Página de cotización por mayor ----------
  function iniciarCotizacion() {
    var form = $("#form-cotizacion");
    if (!form) return;
    var E = window.EMPRESA || {};
    var productos = productosActivos();
    var cont = $("#cot-items"), totalEl = $("#cot-total");
    var CLAVE = "droco-cotizacion";

    lista(E.mediosDePago).forEach(function (m) { $("#cot-pago").insertAdjacentHTML("beforeend", '<option>' + esc(m) + "</option>"); });

    function opcionesModelos(sel) {
      var orden = productos.slice().sort(function (a, b) { return a.nombre.localeCompare(b.nombre, "es", { numeric: true }); });
      return '<option value="">Elegí un modelo</option>' + orden.map(function (p) {
        return '<option value="' + esc(p.slug) + '"' + (p.slug === sel ? " selected" : "") + ">" + esc(p.nombre) + "</option>";
      }).join("");
    }
    function buscar(slug) { return productos.filter(function (p) { return p.slug === slug; })[0]; }

    function agregarFila(slug, cantidades) {
      var fila = document.createElement("div");
      fila.className = "cot-item";
      fila.innerHTML =
        '<div class="cot-item-cabecera">' +
          '<img class="cot-item-foto" alt="">' +
          '<div class="cot-item-modelo"><label class="label">Modelo</label><select class="input cot-modelo" aria-label="Modelo">' + opcionesModelos(slug) + "</select></div>" +
          '<button type="button" class="cot-quitar" aria-label="Quitar este modelo">✕</button>' +
        "</div>" +
        '<div class="cot-talles"></div>' +
        '<p class="cot-subtotal"></p>';
      cont.appendChild(fila);
      var sel = $(".cot-modelo", fila);
      function armarTalles() {
        var p = buscar(sel.value), caja = $(".cot-talles", fila), foto = $(".cot-item-foto", fila);
        foto.src = p && lista(p.fotos)[0] ? lista(p.fotos)[0] : "img/silueta-borcego.svg";
        foto.classList.toggle("silueta", !p);
        if (!p) { caja.innerHTML = '<p class="cot-vacio">Elegí un modelo para cargar los talles.</p>'; actualizar(); return; }
        var talles = ordenarTalles(lista(p.talles)), porColor = false, cols = lista(p.colores);
        var nombreT = esCalzado(p) ? "talle" : "medida";
        if (!esCalzado(p)) { armarCombos(p, caja, talles, cols); cantidades = null; actualizar(); return; }
        if (!talles.length && cols.length) { talles = cols; porColor = true; nombreT = "color"; }
        if (!talles.length) talles = ["Único"];
        caja.innerHTML = '<span class="label">Cantidad por ' + nombreT + '</span><div class="cot-talles-grilla' + (esCalzado(p) ? "" : " ancha") + '">' + talles.map(function (t) {
          var v = cantidades && cantidades[t] ? cantidades[t] : "";
          return '<label class="cot-talle"><span>' + esc(t) + '</span><input type="number" min="0" inputmode="numeric" data-talle="' + esc(t) + '" value="' + esc(v) + '" placeholder="0" aria-label="Cantidad ' + nombreT + " " + esc(t) + '"></label>';
        }).join("") + "</div>";
        cantidades = null;
        actualizar();
      }
      // Cintos y accesorios: elegir color y medida en listas, con su cantidad
      function armarCombos(p, caja, medidas, cols) {
        var variosColores = cols.length > 1;
        function opts(arr, v, ph) { return '<option value="">' + ph + "</option>" + arr.map(function (x) { return '<option' + (x === v ? " selected" : "") + ">" + esc(x) + "</option>"; }).join(""); }
        function filaCombo(color, medida, cant) {
          return '<div class="cot-combo">' +
            (variosColores ? '<select class="input cot-combo-color" aria-label="Color">' + opts(cols, color, "Color") + "</select>" : "") +
            (medidas.length ? '<select class="input cot-combo-medida" aria-label="Medida">' + opts(medidas, medida, "Medida") + "</select>" : "") +
            '<input class="input cot-combo-cant" type="number" min="0" inputmode="numeric" placeholder="Cant." aria-label="Cantidad" value="' + (cant || "") + '">' +
            '<button type="button" class="cot-combo-quitar" aria-label="Quitar">✕</button></div>';
        }
        var inicial = [];
        if (cantidades) Object.keys(cantidades).forEach(function (k) {
          var partes = k.split(" · "), c = variosColores ? partes[0] : "", m = variosColores ? (partes[1] || "") : partes[0];
          inicial.push(filaCombo(c, m, cantidades[k]));
        });
        if (!inicial.length) inicial.push(filaCombo(variosColores ? "" : "", "", ""));
        caja.innerHTML = '<span class="label">Elegí ' + (variosColores ? "color, " : "") + (medidas.length ? "medida " : "") + 'y cantidad</span>' +
          '<div class="cot-combos">' + inicial.join("") + "</div>" +
          '<button type="button" class="cot-combo-mas">+ Agregar otro ' + (variosColores ? "color o medida" : "medida") + "</button>";
        var lista_ = $(".cot-combos", caja);
        function claves() {
          $$(".cot-combo", lista_).forEach(function (r) {
            var c = $(".cot-combo-color", r), m = $(".cot-combo-medida", r), inp = $(".cot-combo-cant", r);
            var listo = (!c || c.value) && (!m || m.value);
            var k = [c ? c.value : "", m ? m.value : ""].filter(Boolean).join(" · ") || (cols[0] || "Único");
            if (listo) inp.setAttribute("data-talle", k); else inp.removeAttribute("data-talle");
            r.classList.toggle("incompleta", !listo && (parseInt(inp.value, 10) || 0) > 0);
          });
        }
        caja.addEventListener("input", claves);
        caja.addEventListener("change", function () { claves(); actualizar(); });
        caja.addEventListener("click", function (e) {
          if (e.target.closest(".cot-combo-mas")) { lista_.insertAdjacentHTML("beforeend", filaCombo("", "", "")); claves(); }
          var q = e.target.closest(".cot-combo-quitar");
          if (q) { q.parentNode.remove(); if (!lista_.children.length) lista_.insertAdjacentHTML("beforeend", filaCombo("", "", "")); claves(); actualizar(); }
        });
        claves();
      }
      sel.addEventListener("change", armarTalles);
      $(".cot-quitar", fila).addEventListener("click", function () {
        fila.remove();
        if (!cont.children.length) agregarFila("");
        actualizar();
      });
      fila.addEventListener("input", actualizar);
      armarTalles();
    }

    function leerItems() {
      return $$(".cot-item", cont).map(function (fila) {
        var p = buscar($(".cot-modelo", fila).value);
        var talles = $$("input[data-talle]", fila).map(function (i) {
          return { talle: i.getAttribute("data-talle"), cant: Math.max(0, parseInt(i.value, 10) || 0) };
        }).filter(function (t) { return t.cant > 0; }).reduce(function (acc, t) {
          var ya = acc.filter(function (x) { return x.talle === t.talle; })[0];
          if (ya) ya.cant += t.cant; else acc.push(t);
          return acc;
        }, []);
        var sub = talles.reduce(function (a, t) { return a + t.cant; }, 0);
        $(".cot-subtotal", fila).textContent = p ? (sub ? "Subtotal: " + sub + unidad(p, sub) : "Cargá al menos una cantidad") : "";
        return { p: p, talles: talles, sub: sub };
      });
    }

    function totalTexto(validos, total) {
      var pares = 0, unidades = 0;
      validos.forEach(function (it) { if (esCalzado(it.p)) pares += it.sub; else unidades += it.sub; });
      if (pares && unidades) return pares + unidad(null, pares) + " + " + unidades + unidad({}, unidades);
      if (unidades) return unidades + unidad({}, unidades);
      return total + unidad(null, total);
    }

    function numero() {
      var d = new Date(), z = function (n) { return ("0" + n).slice(-2); };
      return "DRC-" + z(d.getMonth() + 1) + z(d.getDate()) + "-" + z(d.getHours()) + z(d.getMinutes());
    }

    function armarMensaje(items, nro) {
      var f = form.elements, d = new Date();
      var validos = items.filter(function (it) { return it.p && it.sub; });
      var total = validos.reduce(function (a, it) { return a + it.sub; }, 0);
      var txt = "*SOLICITUD DE COTIZACIÓN POR MAYOR*\n" +
        "N° " + nro + " · " + d.toLocaleDateString("es-AR") + "\n\n" +
        "Cliente: " + (f.nombre.value.trim() || "—") + "\n" +
        (f.empresa.value.trim() ? "Empresa: " + f.empresa.value.trim() + "\n" : "") +
        "Teléfono: " + (f.telefono.value.trim() || "—") + "\n" +
        "Localidad: " + (f.localidad.value.trim() || "—") + "\n\n" +
        "*DETALLE*\n" +
        (validos.length ? validos.map(function (it, i) {
          return (i + 1) + ". " + it.p.nombre + "\n" +
            "   " + it.talles.map(function (t) { return (esCalzado(it.p) ? "Talle " : (lista(it.p.talles).length ? "" : "Color ")) + t.talle + " x " + t.cant; }).join(" · ") + "\n" +
            "   Subtotal: " + it.sub + unidad(it.p, it.sub);
        }).join("\n") : "(todavía sin modelos)") + "\n\n" +
        "*TOTAL: " + totalTexto(validos, total) + "*\n" +
        "Entrega: " + f.entrega.value + "\n" +
        "Medio de pago: " + (f.pago.value || "A definir") + "\n" +
        "Observaciones: " + (f.observaciones.value.trim() || "—") + "\n\n" +
        "Quedo a la espera del precio por mayor y disponibilidad. ¡Gracias!";
      return { texto: txt, total: total, totalTxt: totalTexto(validos, total), validos: validos.length };
    }

    function aHtml(txt) {
      return esc(txt).replace(/\*([^*\n]+)\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
    }

    function guardar(items) {
      try {
        var f = form.elements;
        sessionStorage.setItem(CLAVE, JSON.stringify({
          items: items.filter(function (it) { return it.p; }).map(function (it) {
            var c = {}; it.talles.forEach(function (t) { c[t.talle] = t.cant; }); return { slug: it.p.slug, cant: c };
          }),
          datos: { nombre: f.nombre.value, empresa: f.empresa.value, telefono: f.telefono.value, localidad: f.localidad.value, entrega: f.entrega.value, pago: f.pago.value, observaciones: f.observaciones.value }
        }));
      } catch (e) {}
    }

    var nro = numero();
    function actualizar() {
      var items = leerItems();
      var m = armarMensaje(items, nro);
      totalEl.innerHTML = m.total ? "Total: <strong>" + m.totalTxt + "</strong> en " + m.validos + (m.validos === 1 ? " modelo" : " modelos")
        : '<span class="cot-total-vacio">Todavía no cargaste ningún producto.</span>';
      guardar(items);
    }

    // Recuperar lo cargado (si volvió a la página) y sumar el modelo que viene en la dirección
    var guardado = null;
    try { guardado = JSON.parse(sessionStorage.getItem(CLAVE) || "null"); } catch (e) {}
    var desde = new URLSearchParams(location.search).get("m");
    if (guardado && guardado.datos) Object.keys(guardado.datos).forEach(function (k) { if (form.elements[k]) form.elements[k].value = guardado.datos[k] || form.elements[k].value; });
    var iniciales = (guardado && guardado.items) || [];
    if (desde && buscar(desde) && !iniciales.some(function (it) { return it.slug === desde; })) iniciales.push({ slug: desde, cant: null });
    if (iniciales.length) iniciales.forEach(function (it) { agregarFila(it.slug, it.cant); });
    else agregarFila("");

    $("#cot-agregar").addEventListener("click", function () {
      agregarFila("");
      var ultimo = cont.lastElementChild; $(".cot-modelo", ultimo).focus();
    });
    function limpiarErrores() {
      Object.keys(reglas).forEach(function (k) {
        var el = form.elements[k];
        if (el.getAttribute("aria-invalid") === "true" && !reglas[k](el.value)) {
          el.setAttribute("aria-invalid", "false"); $("#err-cot-" + k).hidden = true;
        }
      });
      var errItems = $("#cot-error-items");
      if (!errItems.hidden && leerItems().some(function (it) { return it.p && it.sub; })) errItems.hidden = true;
    }
    form.addEventListener("input", function () { actualizar(); limpiarErrores(); });
    form.addEventListener("change", function () { actualizar(); limpiarErrores(); });

    var reglas = {
      nombre: function (v) { return v.trim().length >= 2 ? "" : "Ingresá tu nombre."; },
      telefono: function (v) { return /^[0-9+()\s-]{6,20}$/.test(v.trim()) ? "" : "Ingresá un teléfono válido."; },
      localidad: function (v) { return v.trim().length >= 2 ? "" : "Indicá tu localidad y provincia."; }
    };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var items = leerItems();
      var errItems = $("#cot-error-items");
      var sinItems = !items.some(function (it) { return it.p && it.sub; });
      errItems.textContent = sinItems ? "Elegí al menos un modelo y cargá la cantidad por talle." : "";
      errItems.hidden = !sinItems;
      var primero = sinItems ? $(".cot-modelo", cont) : null;
      Object.keys(reglas).forEach(function (k) {
        var el = form.elements[k], msg = reglas[k](el.value), caja = $("#err-cot-" + k);
        el.setAttribute("aria-invalid", msg ? "true" : "false"); caja.textContent = msg; caja.hidden = !msg;
        if (msg && !primero) primero = el;
      });
      if (primero) { primero.focus(); primero.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
      nro = numero();
      var m = armarMensaje(items, nro);
      window.open(linkWhatsApp(m.texto), "_blank", "noopener");
      $("#cot-ok").hidden = false;
    });
    actualizar();
  }

  document.addEventListener("DOMContentLoaded", function () {
    iniciarNavegacion();
    completarDatosEmpresa();
    completarExtras();
    iniciarCarrusel();
    iniciarCatalogo();
    iniciarFicha();
    iniciarContacto();
    iniciarOutlet();
    iniciarCotizacion();
    revelar();
  });
})();
