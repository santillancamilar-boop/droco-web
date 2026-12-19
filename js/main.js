/* =========================================================
   DROCO S.R.L. — Funcionamiento del sitio
   (No hace falta tocar este archivo para cargar productos:
    eso se hace en js/productos.js y js/config.js)
   ========================================================= */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var CATEGORIAS = { policial: "Línea policial", laboral: "Línea laboral" };
  var COLORES = {
    negro: "#111111", gris: "#7a7a7a", "marrón": "#6b4423", marron: "#6b4423", suela: "#b07a3c",
    habano: "#a8692e", camel: "#c19a6b", arena: "#cdb891", beige: "#d8c3a5", azul: "#1f3a68",
    "azul marino": "#1b2440", verde: "#3d5233", "verde oliva": "#556b2f", blanco: "#f2f2f2",
    bordo: "#5c1a1b", coyote: "#81613c"
  };
  var ICONO_FLECHA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  var ICONO_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.31l-.35-.2-3.57.93.96-3.48-.23-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44a9.38 9.38 0 0 1 9.44 9.45c0 5.2-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.7l6.1-1.6a11.32 11.32 0 0 0 5.36 1.37h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.33-8.05"/></svg>';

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

  function productosActivos() {
    return (window.PRODUCTOS || []).filter(function (p) { return p.activo !== false; });
  }

  // ---------- WhatsApp ----------
  function createWhatsAppLink(phone, productName, productCode) {
    var message = "Hola, quisiera consultar por el modelo " + productName + " (" + productCode + ").";
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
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
    return '<a class="producto-card card revelar" href="producto.html?m=' + encodeURIComponent(p.slug) + '">' +
      '<div class="foto">' +
        (foto ? '<img src="' + esc(foto) + '" alt="' + esc(p.nombre + " — " + CATEGORIAS[p.categoria]) + '" loading="lazy">' : "") +
        (p.demo ? '<span class="badge-demo">Demo</span>' : "") +
      "</div>" +
      '<div class="info">' +
        '<p class="cat">' + esc(CATEGORIAS[p.categoria]) + "</p>" +
        "<h3>" + esc(p.nombre) + "</h3>" +
        '<p class="codigo">Cód. ' + esc(p.codigo) + "</p>" +
        (colores ? '<ul class="colores" aria-label="Colores disponibles">' + colores + "</ul>" : "") +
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
      el.innerHTML = v ? esc(v) : '<span class="pendiente">[A completar]</span>';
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

    var q = $("#f-q"), cat = $("#f-categoria"), talle = $("#f-talle"), color = $("#f-color"), orden = $("#f-orden");
    var grilla = $("#resultados"), contador = $("#contador"), limpiar = $("#limpiar"), vacio = $("#vacio");

    ordenarTalles(unicos([].concat.apply([], todos.map(function (p) { return lista(p.talles); })))).forEach(function (t) {
      talle.insertAdjacentHTML("beforeend", '<option value="' + esc(t) + '">' + esc(t) + "</option>");
    });
    unicos([].concat.apply([], todos.map(function (p) { return lista(p.colores); }))).sort(function (a, b) { return a.localeCompare(b, "es"); }).forEach(function (c) {
      color.insertAdjacentHTML("beforeend", '<option value="' + esc(c) + '">' + esc(c) + "</option>");
    });

    // Valores iniciales desde la dirección (ej: catalogo.html?q=1004)
    var params = new URLSearchParams(location.search);
    q.value = params.get("q") || "";
    if (cat) cat.value = params.get("categoria") || "";
    talle.value = params.get("talle") || "";
    color.value = params.get("color") || "";
    orden.value = params.get("orden") === "za" ? "za" : "az";

    function filtrar() {
      var texto = normalizar(q.value), c = cat ? cat.value : "", t = talle.value, col = normalizar(color.value);
      var res = todos.filter(function (p) {
        return (!c || p.categoria === c) &&
          (!t || lista(p.talles).indexOf(t) >= 0) &&
          (!col || lista(p.colores).some(function (x) { return normalizar(x) === col; })) &&
          (!texto || normalizar(p.nombre).indexOf(texto) >= 0 || normalizar(p.codigo).indexOf(texto) >= 0);
      });
      res.sort(function (a, b) { return a.nombre.localeCompare(b.nombre, "es", { numeric: true }); });
      if (orden.value === "za") res.reverse();

      grilla.innerHTML = res.map(tarjeta).join("");
      grilla.hidden = res.length === 0;
      vacio.hidden = res.length !== 0;
      contador.innerHTML = "<strong>" + res.length + "</strong> " + (res.length === 1 ? "resultado" : "resultados");
      limpiar.hidden = !(q.value || (cat && cat.value) || t || color.value);
      revelar(grilla);

      // Actualiza la dirección para poder compartir la búsqueda (sin recargar)
      var sp = new URLSearchParams();
      if (q.value) sp.set("q", q.value);
      if (cat && cat.value) sp.set("categoria", cat.value);
      if (t) sp.set("talle", t);
      if (color.value) sp.set("color", color.value);
      if (orden.value === "za") sp.set("orden", "za");
      var qs = sp.toString();
      history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
    }

    function borrarFiltros() {
      q.value = ""; if (cat) cat.value = ""; talle.value = ""; color.value = "";
      filtrar();
    }

    [q, cat, talle, color, orden].forEach(function (el) {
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
        '<p>El modelo que buscás no existe o ya no está disponible.</p><a class="btn" href="catalogo.html">Ir al catálogo</a></div>';
      return;
    }

    // SEO: título y descripción de la página
    var desc = (p.descripcion || (p.nombre + " (" + p.codigo + ") — " + CATEGORIAS[p.categoria] + " de DROCO S.R.L.")).slice(0, 155);
    document.title = p.nombre + " (" + p.codigo + ") | DROCO S.R.L.";
    var meta = $('meta[name="description"]'); if (meta) meta.setAttribute("content", desc);
    var ogt = $('meta[property="og:title"]'); if (ogt) ogt.setAttribute("content", p.nombre + " | DROCO S.R.L.");
    var ogi = $('meta[property="og:image"]'); if (ogi && lista(p.fotos)[0]) ogi.setAttribute("content", lista(p.fotos)[0]);

    var fotos = lista(p.fotos);
    var wa = createWhatsAppLink((window.EMPRESA && EMPRESA.whatsapp) || "", p.nombre, p.codigo);
    var paginaLinea = p.categoria + ".html";

    function bloque(titulo, contenido) { return '<div class="dato"><h2>' + titulo + "</h2>" + contenido + "</div>"; }
    var datos = "";
    if (lista(p.colores).length) datos += bloque("Colores", '<ul class="chips">' + lista(p.colores).map(function (c) {
      return '<li class="chip-color"><i style="background:' + colorMuestra(c) + '"></i>' + esc(c) + "</li>"; }).join("") + "</ul>");
    if (lista(p.talles).length) datos += bloque("Talles", '<ul class="chips">' + ordenarTalles(lista(p.talles)).map(function (t) {
      return '<li class="chip-talle">' + esc(t) + "</li>"; }).join("") + "</ul>");
    if (lista(p.materiales).length) datos += bloque("Materiales", '<ul class="lista-tecnica">' + lista(p.materiales).map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>");
    if (p.suela) datos += bloque("Suela", "<p>" + esc(p.suela) + "</p>");
    if (lista(p.caracteristicas).length) datos += bloque("Características técnicas", '<ul class="lista-tecnica">' + lista(p.caracteristicas).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>");
    if (p.demo) datos += '<p class="nota-demo">Materiales, suela y características técnicas se mostrarán cuando se carguen los datos reales.</p>';

    var galeria = fotos.length
      ? '<button type="button" class="galeria-principal card" aria-label="Ampliar imagen"><img id="foto-principal" src="' + esc(fotos[0]) + '" alt="' + esc(p.nombre) + ' — foto 1 de ' + fotos.length + '"><span class="lupa"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg></span></button>' +
        (fotos.length > 1 ? '<div class="miniaturas">' + fotos.map(function (f, i) {
          return '<button type="button" data-i="' + i + '" class="' + (i === 0 ? "activa" : "") + '" aria-label="Ver foto ' + (i + 1) + '"><img src="' + esc(f) + '" alt="" loading="lazy"></button>'; }).join("") + "</div>" : "")
      : '<div class="galeria-principal card"></div>';

    var precio = p.precio != null && p.precio !== ""
      ? '<p class="precio">' + Number(p.precio).toLocaleString("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }) + "</p>" : "";

    raiz.innerHTML =
      '<div class="container">' +
        '<div class="ficha">' +
          '<div><nav class="migas" aria-label="Ruta"><a href="index.html">Inicio</a>' + ICONO_FLECHA.replace('stroke-width="3"', 'stroke-width="2" width="14" height="14"') +
          '<a href="' + paginaLinea + '">' + CATEGORIAS[p.categoria] + "</a>" + ICONO_FLECHA.replace('stroke-width="3"', 'stroke-width="2" width="14" height="14"') +
          "<span>" + esc(p.nombre) + "</span></nav>" + galeria + "</div>" +
          "<div>" +
            '<div class="ficha-cat"><a href="' + paginaLinea + '">' + CATEGORIAS[p.categoria] + "</a>" + (p.demo ? '<span class="badge-demo">Demo</span>' : "") + "</div>" +
            '<h1 class="display">' + esc(p.nombre) + "</h1>" +
            '<p class="codigo">Código: <span>' + esc(p.codigo) + "</span></p>" +
            precio +
            (p.descripcion ? '<p class="descripcion">' + esc(p.descripcion) + "</p>" : "") +
            '<a class="btn-wa" href="' + wa + '" target="_blank" rel="noopener noreferrer">' + ICONO_WA + " Consultar por WhatsApp</a>" +
            "<div>" + datos + "</div>" +
          "</div>" +
        "</div>" +
      "</div>" +
      '<div class="wa-fijo"><a class="btn-wa" href="' + wa + '" target="_blank" rel="noopener noreferrer">' + ICONO_WA + " Consultar " + esc(p.codigo) + "</a></div>";

    // Relacionados
    var otros = productosActivos().filter(function (x) { return x.categoria === p.categoria && x.slug !== p.slug; }).slice(0, 4);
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

  document.addEventListener("DOMContentLoaded", function () {
    iniciarNavegacion();
    completarDatosEmpresa();
    iniciarCarrusel();
    iniciarCatalogo();
    iniciarFicha();
    iniciarContacto();
    revelar();
  });
})();
