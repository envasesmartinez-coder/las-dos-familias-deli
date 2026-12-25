/* DATOS DEL NEGOCIO. Se cambian solo aquí (después corre: python tools/build_pages.py).
   whatsapp: número con código de país, sin signos. POR CONFIRMAR que 347-312-6851 tenga WhatsApp.
   horario: dias 0 = domingo ... 6 = sábado. El cierre de viernes a domingo sale en el menú como "11:30", sin AM/PM.
   pagos: vacío hasta que el cliente los confirme. Ejemplo: [["Efectivo", "Cash"]]
   eventosDiasMinimos: días de anticipación para pedidos grandes. POR CONFIRMAR. */
var CONFIG = /*INICIO*/{
  "nombre": "Las Dos Familias Deli",
  "telefono": "347-312-6851",
  "telefono2": "718-513-3230",
  "whatsapp": "13473126851",
  "calle": "1858 Bath Ave",
  "ciudad": "Brooklyn, NY 11214",
  "minimoDomicilio": 15,
  "horario": [
    { "dias": [1, 2, 3, 4], "abre": "10:00", "cierra": "22:30" },
    { "dias": [5, 6, 0], "abre": "10:00", "cierra": "23:30" }
  ],
  "zonaHoraria": "America/New_York",
  "pagos": [],
  "eventosDiasMinimos": 1,
  "redes": []
}/*FIN*/;

(function () {
  "use strict";
  var doc = document, raiz = doc.documentElement, EN = raiz.lang === "en", BASE = raiz.getAttribute("data-raiz") || "";
  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
  function t(es, en) { return EN ? en : es; }
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function usd(n) { return "$" + n.toFixed(2); }
  function icono(d) { return '<svg class="icono" viewBox="0 0 24 24" aria-hidden="true">' + d + "</svg>"; }
  var MAS = icono('<path d="M12 5v14M5 12h14"/>'), LISTO = icono('<path d="M5 12.5l4.5 4.5L19 7.5"/>'), MENOS = icono('<path d="M5 12h14"/>');
  var almacen = {
    leer: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    guardar: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento: el pedido vive mientras la página esté abierta */ } }
  };

  /* Menú */
  var PLATILLOS = {};
  (window.MENU || []).forEach(function (c) { c.platillos.forEach(function (p) { PLATILLOS[p.clave] = { p: p, c: c }; }); });
  function nombre(clave, ingles) {
    var x = PLATILLOS[clave], n = ingles ? x.p.en : x.p.es, cat = (ingles ? x.c.en : x.c.es).replace(/\s*\(.*\)/, "");
    if (!x.c.prefijo || n.toLowerCase().indexOf(cat.toLowerCase().slice(0, 5)) >= 0) return n;
    return cat + ": " + n;
  }
  function opcion(o) { return o ? window.OPCIONES[o][EN ? 1 : 0] : ""; }
  function precioDe(clave, o) { var r = PLATILLOS[clave].p.precios.filter(function (x) { return x[0] === o; })[0]; return r ? r[1] : null; }
  function inicial(clave) { var x = PLATILLOS[clave], pr = x.p.precios; return pr.length ? pr[Math.min(x.c.opcionInicial || 0, pr.length - 1)][0] : ""; }
  function foto(p) { return BASE + "assets/img/platos/" + p.foto + ".webp"; }
  function botonAgregar(clave, chico) {
    return '<button type="button" class="agregar' + (chico ? " mas" : "") + '" data-agregar="' + clave + '" aria-label="' + esc(t("Agregar ", "Add ") + nombre(clave, EN)) + '">' +
      '<span class="normal">' + MAS + (chico ? "" : t("Agregar", "Add")) + '</span><span class="hecho" aria-hidden="true">' + LISTO + (chico ? "" : t("Agregado", "Added")) + "</span></button>";
  }

  /* Carrito */
  var carrito = almacen.leer("ldf-pedido", []).filter(function (r) { return r && PLATILLOS[r.k] && r.n > 0 && (PLATILLOS[r.k].p.precios.length === 0 || precioDe(r.k, r.o) !== null); });
  function piezas() { return carrito.reduce(function (s, r) { return s + r.n; }, 0); }
  function cuentas() {
    var suma = 0, porConfirmar = 0;
    carrito.forEach(function (r) { var v = precioDe(r.k, r.o); if (v === null) porConfirmar += r.n; else suma += v * r.n; });
    return { suma: Math.round(suma * 100) / 100, porConfirmar: porConfirmar };
  }
  function cambiar(k, o, delta) {
    var r = carrito.filter(function (x) { return x.k === k && x.o === o; })[0];
    if (!r) { if (delta < 1) return; r = { k: k, o: o, n: 0 }; carrito.push(r); }
    r.n = Math.min(99, r.n + delta);
    carrito = carrito.filter(function (x) { return x.n > 0; });
    almacen.guardar("ldf-pedido", carrito); pintarCuenta(true);
  }
  function pintarCuenta(salto) {
    var n = piezas(), voz = $("#voz");
    $$(".cuenta").forEach(function (e) {
      e.textContent = n; e.hidden = !n;
      if (salto && n && !quieto.matches && e.animate) e.animate([{ transform: "translateY(0)" }, { transform: "translateY(-6px)" }, { transform: "translateY(0)" }], { duration: 260, easing: "cubic-bezier(.23,1,.32,1)" });
    });
    var b = $("#barra-pedir");
    if (b) {
      b.querySelector("b").textContent = n ? ($("#form-pedido") ? t("Enviar pedido", "Send order") : t("Ver mi pedido", "View my order")) : t("Pedir por WhatsApp", "Order on WhatsApp");
      if (n) { b.href = "pedido.html"; b.removeAttribute("target"); } else { b.href = wa(saludo()); b.target = "_blank"; }
    }
    if (salto && voz) voz.textContent = t("Tu pedido tiene ", "Your order has ") + n + (n === 1 ? t(" platillo", " item") : t(" platillos", " items"));
  }
  function wa(texto) { return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(texto); }
  function saludo() { return t("Hola, quiero hacer un pedido en Las Dos Familias Deli.", "Hi, I'd like to place an order at Las Dos Familias Deli."); }
  function abrirWa(texto) { var u = wa(texto); window.__ultimoWhatsApp = u; var v = window.open(u, "_blank"); if (v) v.opener = null; else location.href = u; }

  doc.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-agregar]"); if (!b) return;
    var k = b.getAttribute("data-agregar"), caja = b.closest(".platillo"), sel = caja && $("input:checked", caja);
    cambiar(k, sel ? sel.value : inicial(k), 1);
    b.classList.add("listo"); clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove("listo"); }, 1400);
  });

  /* Horario en hora de Nueva York */
  function ahoraNY() {
    var p = {}; new Intl.DateTimeFormat("en-US", { timeZone: CONFIG.zonaHoraria, weekday: "short", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(window.__ahora || new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { dia: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), min: +p.hour * 60 + +p.minute, fecha: p.year + "-" + p.month + "-" + p.day };
  }
  function minutos(h) { var a = h.split(":"); return +a[0] * 60 + +a[1]; }
  function hora(h) { var a = h.split(":"), n = +a[0]; return (n % 12 || 12) + ":" + a[1] + (n < 12 ? " AM" : " PM"); }
  function turno(d) { return CONFIG.horario.filter(function (x) { return x.dias.indexOf(d) >= 0; })[0]; }
  function estado() {
    var a = ahoraNY(), h = turno(a.dia);
    if (h && a.min >= minutos(h.abre) && a.min < minutos(h.cierra)) return { abierto: true, texto: t("Abierto ahora, cierra a las ", "Open now, closes at ") + hora(h.cierra) };
    if (h && a.min < minutos(h.abre)) return { abierto: false, cuando: t("hoy a las ", "today at ") + hora(h.abre) };
    for (var i = 1; i < 8; i++) { h = turno((a.dia + i) % 7); if (h) return { abierto: false, cuando: (i === 1 ? t("mañana a las ", "tomorrow at ") : t("pronto, a las ", "soon, at ")) + hora(h.abre) }; }
    return { abierto: false, cuando: "" };
  }
  function pintarEstado() { var s = estado(); $$("[data-estado]").forEach(function (e) { e.textContent = s.abierto ? s.texto : t("Cerrado, abre ", "Closed, opens ") + s.cuando; e.classList.toggle("si", s.abierto); }); }

  /* Menú del celular */
  (function () {
    var m = $("#menu-movil"), abre = $("#abrir-menu"), cierra = $("#cerrar-menu"); if (!m) return;
    m.inert = true;
    function poner(si) { m.classList.toggle("abierto", si); m.inert = !si; abre.setAttribute("aria-expanded", si); doc.body.style.overflow = si ? "hidden" : ""; (si ? cierra : abre).focus(); }
    abre.addEventListener("click", function () { poner(true); }); cierra.addEventListener("click", function () { poner(false); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && m.classList.contains("abierto")) poner(false); });
    window.matchMedia("(min-width: 900px)").addEventListener("change", function (e) { if (e.matches && m.classList.contains("abierto")) poner(false); });
  })();

  /* Aparecer al bajar: solo lo que todavía no se ve */
  function revelar(c) {
    if (!("IntersectionObserver" in window)) return;
    var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visto"); o.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    $$("[data-revelar]", c).forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add("revelar"); o.observe(e); } });
  }

  /* Portada: los platos entran rodando y el fondo cambia de color */
  (function () {
    var ls = $$(".lamina"); if (!ls.length) return;
    var minis = $$(".elige .mini"), pausa = $(".elige .pausa"), ficha = $(".ficha"), i = 0, moviendo = false, corre = !quieto.matches, reloj, encima = false;
    var PAUSA = icono('<path d="M9 6v12M15 6v12"/>'), SIGUE = icono('<path d="M8 5.5v13l10.5-6.5z"/>');
    function pintar() {
      var k = ls[i].getAttribute("data-platillo"), v = precioDe(k, inicial(k));
      ficha.querySelector("strong").textContent = ls[i].getAttribute("data-nombre"); ficha.querySelector(".usd").textContent = usd(v) + (inicial(k) ? " · " + opcion(inicial(k)) : "");
      ficha.querySelector("[data-hueco]").innerHTML = botonAgregar(k);
      minis.forEach(function (m, n) { m.setAttribute("aria-pressed", n === i); });
      pausa.innerHTML = corre ? PAUSA : SIGUE; pausa.setAttribute("aria-label", corre ? t("Pausar los platos", "Pause the plates") : t("Mover los platos", "Play the plates"));
    }
    function ir(n) {
      n = (n + ls.length) % ls.length; if (moviendo || n === i) return;
      var vieja = ls[i], nueva = ls[n], plato = $(".plato", nueva), fin; moviendo = true; i = n;
      var im = $("img", nueva); im.loading = "eager";
      vieja.style.zIndex = 1; nueva.style.zIndex = 2; nueva.classList.add("activa"); pintar();
      if (nueva.animate) {
        if (quieto.matches) fin = nueva.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: "ease" });
        else {
          fin = nueva.animate([{ transform: "translateX(100%)" }, { transform: "none" }], { duration: 900, easing: "cubic-bezier(.77,0,.175,1)" });
          plato.animate([{ transform: "translateX(46%) rotate(150deg)" }, { transform: "none" }], { duration: 1350, easing: "cubic-bezier(.23,1,.32,1)", delay: 160, fill: "backwards" });
        }
      }
      function listo() { vieja.classList.remove("activa"); vieja.style.zIndex = nueva.style.zIndex = ""; moviendo = false; }
      if (fin) fin.onfinish = fin.oncancel = listo; else listo();
    }
    function programar() { clearInterval(reloj); if (corre) reloj = setInterval(function () { if (!doc.hidden && !encima && scrollY < innerHeight * .7) ir(i + 1); }, 5200); }
    minis.forEach(function (m, n) { m.addEventListener("click", function () { corre = false; programar(); ir(n); pintar(); }); });
    pausa.addEventListener("click", function () { corre = !corre; pintar(); programar(); });
    var panel = $(".panel"); panel.addEventListener("pointerenter", function () { encima = true; }); panel.addEventListener("pointerleave", function () { encima = false; });
    panel.addEventListener("focusin", function (e) { if (e.target.matches(":focus-visible")) encima = true; }); panel.addEventListener("focusout", function () { encima = false; });
    ls.forEach(function (l) { var p = $("img", l); p.src = p.getAttribute("data-src") || p.src; });
    pintar(); programar();
  })();

  /* Carrusel de la portada */
  (function () {
    var c = $("#carrusel"); if (!c) return;
    c.innerHTML = c.getAttribute("data-lista").split("|").map(function (x) {
      var a = x.split(":"), k = a[0], pr = PLATILLOS[k].p.precios, desde = Math.min.apply(null, pr.map(function (q) { return q[1]; }));
      return '<li><img src="' + BASE + "assets/img/grandes/" + a[1] + '.webp" alt="' + esc(a[2]) + '" width="720" height="900" loading="lazy" draggable="false"><h3>' + esc(a[2]) +
        '</h3><div class="pie-platillo"><span class="precio">' + (pr.length > 1 ? "<small>" + t("desde", "from") + "</small> " : "") + usd(desde) + "</span>" + botonAgregar(k) + "</div></li>";
    }).join("");
    var inicio, desde, movido = false;
    c.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.button || e.target.closest("button")) return; inicio = e.clientX; desde = c.scrollLeft; movido = false; });
    window.addEventListener("pointermove", function (e) { if (inicio == null) return; var d = e.clientX - inicio; if (Math.abs(d) > 4) { movido = true; c.classList.add("arrastrando"); } if (movido) c.scrollLeft = desde - d; });
    window.addEventListener("pointerup", function () { if (inicio == null) return; inicio = null; if (movido) { var w = c.firstElementChild.offsetWidth + 20, x = Math.round(c.scrollLeft / w) * w; c.scrollTo({ left: x, behavior: quieto.matches ? "auto" : "smooth" }); setTimeout(function () { c.classList.remove("arrastrando"); }, 360); } });
    $$("[data-mover]").forEach(function (b) { b.addEventListener("click", function () { c.scrollBy({ left: +b.getAttribute("data-mover") * (c.firstElementChild.offsetWidth + 24), behavior: quieto.matches ? "auto" : "smooth" }); }); });
  })();

  /* Pestañas de la portada */
  (function () {
    var ts = $$("#pestanas-portada [role=tab]"), panel = $("#panel-portada"); if (!ts.length) return;
    function ver(b, animar) {
      ts.forEach(function (x) { var s = x === b; x.setAttribute("aria-selected", s); x.tabIndex = s ? 0 : -1; }); panel.setAttribute("aria-labelledby", b.id);
      var c = window.MENU.filter(function (x) { return x.clave === b.getAttribute("data-cat"); })[0], nota = EN ? c.notaEn : c.notaEs;
      panel.innerHTML = '<img src="' + BASE + "assets/img/grandes/" + b.getAttribute("data-foto") + '.webp" alt="" width="1000" height="1000"' + (animar ? "" : ' loading="lazy"') + "><div><h3>" + esc(EN ? c.en : c.es) + "</h3>" + (nota ? '<p class="nota">' + esc(nota) + "</p>" : "") + '<ul class="lista-precios">' +
        c.platillos.map(function (p) { return "<li><span>" + esc(EN ? p.en : p.es) + '</span><span class="precio">' + p.precios.map(function (q) { return (p.precios.length > 1 ? "<small>" + esc(opcion(q[0])) + "</small> " : "") + usd(q[1]); }).join(" &nbsp;") + "</span>" + botonAgregar(p.clave, true) + "</li>"; }).join("") + "</ul></div>";
      if (animar && panel.animate) panel.animate(quieto.matches ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: "cubic-bezier(.23,1,.32,1)" });
    }
    ts.forEach(function (b, n) {
      b.addEventListener("click", function () { ver(b, true); });
      b.addEventListener("keydown", function (e) { var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { var o = ts[(n + d + ts.length) % ts.length]; ver(o); o.focus(); } });
    });
    ver(ts[0]);
  })();

  /* Página de menú */
  (function () {
    var caja = $("#menu-completo"); if (!caja) return;
    var tabs = $("#pestanas-menu"), busca = $("#buscar"), vacio = $("#sin-resultados");
    tabs.innerHTML = window.MENU.map(function (c) { return '<a href="#' + c.clave + '">' + esc((EN ? c.en : c.es).replace(/\s*\(.*\)/, "")) + "</a>"; }).join("");
    caja.innerHTML = window.MENU.map(function (c) {
      var nota = EN ? c.notaEn : c.notaEs, una = c.platillos.length > 2 && c.platillos.every(function (p) { return p.foto === c.platillos[0].foto; });
      return '<section class="categoria' + (una ? " una-foto" : "") + '" id="' + c.clave + '"><h2>' + esc(EN ? c.en : c.es) + "</h2>" + (nota ? '<p class="nota">' + esc(nota) + "</p>" : "") + (una ? '<div class="partes"><img class="foto" src="' + foto(c.platillos[0]) + '" alt="' + esc(EN ? c.en : c.es) + '" width="640" height="480" loading="lazy">' : "") + '<div class="rejilla">' + c.platillos.map(function (p) {
        var pr = p.precios, ini = inicial(p.clave), otro = EN ? p.es : p.en, et = [];
        if (p.nuevo) et.push(t("Nuevo", "New")); if (c.etiqueta) et.push(c.etiqueta[EN ? 1 : 0]);
        return '<article class="platillo" data-buscar="' + esc(plano(p.es + " " + p.en + " " + c.es + " " + c.en)) + '">' + (una ? "" : '<img src="' + foto(p) + '" alt="' + esc(nombre(p.clave, EN)) + '" width="640" height="480" loading="lazy" decoding="async">') + '<div class="cuerpo"><h3>' + esc(EN ? p.en : p.es) + "</h3>" +
          (otro !== (EN ? p.en : p.es) ? '<p class="otro" lang="' + (EN ? "es" : "en") + '">' + esc(otro) + "</p>" : "") + (et.length ? '<span class="etiqueta">' + esc(et.join(" · ")) + "</span>" : "") +
          (pr.length > 1 ? '<div class="opciones" role="radiogroup" aria-label="' + esc(t("Opciones de ", "Options for ") + nombre(p.clave, EN)) + '">' + pr.map(function (q) { return '<label><input type="radio" name="o-' + p.clave + '" value="' + q[0] + '"' + (q[0] === ini ? " checked" : "") + "><span>" + esc(opcion(q[0])) + "</span></label>"; }).join("") + "</div>" : "") +
          '<div class="pie-platillo"><span class="precio" data-precio="' + p.clave + '">' + (pr.length ? usd(precioDe(p.clave, ini)) : "<small>" + t("Precio por confirmar", "Price to be confirmed") + "</small>") + "</span>" + (p.proximamente ? "<small>" + t("Próximamente", "Coming soon") + "</small>" : botonAgregar(p.clave)) + "</div></div></article>";
      }).join("") + "</div>" + (una ? "</div>" : "") + "</section>";
    }).join("");
    caja.addEventListener("change", function (e) { if (e.target.type === "radio") { var k = e.target.name.slice(2); $('[data-precio="' + k + '"]').textContent = usd(precioDe(k, e.target.value)); } });
    function filtrar() {
      var q = plano(busca.value).split(/\s+/).filter(Boolean), total = 0;
      $$(".categoria", caja).forEach(function (s) { var v = 0; $$(".platillo", s).forEach(function (p) { var d = p.getAttribute("data-buscar"), si = q.every(function (w) { return d.indexOf(w) >= 0; }); p.hidden = !si; if (si) v++; }); s.hidden = !v; total += v; });
      vacio.hidden = total > 0; $("#cuantos").textContent = q.length ? total + (total === 1 ? t(" platillo", " item") : t(" platillos", " items")) : "";
    }
    busca.addEventListener("input", filtrar);
    $("#limpiar").addEventListener("click", function () { busca.value = ""; filtrar(); busca.focus(); });
    var links = $$("a", tabs), activa;
    function marcar() {
      var y = tabs.parentNode.getBoundingClientRect().bottom + 90, act = null;
      $$(".categoria", caja).forEach(function (s) { if (!s.hidden && s.getBoundingClientRect().top <= y) act = s.id; });
      if (act === activa) return; activa = act;
      links.forEach(function (a) { if (a.hash === "#" + act) { a.setAttribute("aria-current", "true"); tabs.scrollTo({ left: a.offsetLeft - tabs.clientWidth / 2 + a.offsetWidth / 2 }); } else a.removeAttribute("aria-current"); });
    }
    var pend; addEventListener("scroll", function () { if (!pend) pend = requestAnimationFrame(function () { pend = 0; marcar(); }); }, { passive: true });
    marcar();
    if (location.hash) { var d = doc.getElementById(location.hash.slice(1)); if (d) d.scrollIntoView(); }
  })();
  function plano(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }

  function marcarError(campo, texto) {
    var id = campo.id + "-error", e = doc.getElementById(id);
    if (texto) { if (!e) { e = doc.createElement("p"); e.id = id; e.className = "error"; campo.insertAdjacentElement("afterend", e); } e.textContent = texto; campo.setAttribute("aria-invalid", "true"); campo.setAttribute("aria-describedby", id); }
    else { if (e) e.remove(); campo.removeAttribute("aria-invalid"); campo.removeAttribute("aria-describedby"); }
    return !texto;
  }
  function limpio(id) { return doc.getElementById(id).value.replace(/[\u0000-\u0009\u000b-\u001f]/g, " ").trim(); }

  /* Pedido */
  (function () {
    var f = $("#form-pedido"); if (!f) return;
    var lista = $("#renglones"), lleno = $("#pedido-lleno"), vacio = $("#pedido-vacio"), enviar = $("#enviar"), aviso = $("#aviso-minimo"), copia = $("#copiar");
    var datos = almacen.leer("ldf-datos", {}); if (datos.entrega === "domicilio") f.elements.entrega.value = "domicilio";
    if (CONFIG.pagos.length) $("#pagos").innerHTML = '<fieldset class="campo"><legend class="solo-lector">' + t("Forma de pago", "Payment") + "</legend><span>" + t("Forma de pago", "Payment") + '</span><div class="dos">' + CONFIG.pagos.map(function (p, n) { return '<label><input type="radio" name="pago" value="' + esc(p[EN ? 1 : 0]) + '"' + (n ? "" : " checked") + "><span>" + esc(p[EN ? 1 : 0]) + "</span></label>"; }).join("") + "</div></fieldset>";
    function domicilio() { return f.elements.entrega.value === "domicilio"; }
    function falta() { var c = cuentas(); return domicilio() && !c.porConfirmar ? Math.max(0, Math.round((CONFIG.minimoDomicilio - c.suma) * 100) / 100) : 0; }
    function pintar() {
      var c = cuentas(), hay = carrito.length > 0, s = estado(), m = falta();
      lleno.hidden = !hay; vacio.hidden = hay;
      lista.innerHTML = carrito.map(function (r, n) {
        var v = precioDe(r.k, r.o), nom = esc(nombre(r.k, EN));
        return '<li class="renglon"><img src="' + foto(PLATILLOS[r.k].p) + '" alt="" width="76" height="76"><div><strong>' + nom + "</strong>" + (r.o ? '<select data-opcion="' + n + '" aria-label="' + esc(t("Opción de ", "Option for ")) + nom + '">' + PLATILLOS[r.k].p.precios.map(function (q) { return '<option value="' + q[0] + '"' + (q[0] === r.o ? " selected" : "") + ">" + esc(opcion(q[0])) + " " + usd(q[1]) + "</option>"; }).join("") + "</select>" : "") + '</div><div class="abajo"><div class="cantidad"><button type="button" data-n="' + n + '" data-d="-1" aria-label="' + esc(t("Quitar uno: ", "Remove one: ")) + nom + '">' + MENOS + "</button><output>" + r.n + '</output><button type="button" data-n="' + n + '" data-d="1" aria-label="' + esc(t("Agregar uno: ", "Add one: ")) + nom + '">' + MAS + '</button></div><span class="precio">' + (v === null ? "<small>" + t("Por confirmar", "To be confirmed") + "</small>" : usd(v * r.n)) + "</span></div></li>";
      }).join("");
      $("#total").textContent = usd(c.suma);
      $("#por-confirmar").hidden = !c.porConfirmar;
      $("#por-confirmar").textContent = t("No incluye ", "Doesn't include ") + c.porConfirmar + (c.porConfirmar === 1 ? t(" platillo con precio por confirmar. El deli te da el precio al responder.", " item with a price to be confirmed. The deli will tell you when they reply.") : t(" platillos con precio por confirmar. El deli te da el precio al responder.", " items with prices to be confirmed. The deli will tell you when they reply."));
      $("#zona-domicilio").hidden = !domicilio();
      aviso.hidden = !m; aviso.textContent = m ? t("Te faltan ", "Add ") + usd(m) + t(" para el mínimo de entrega a domicilio (", " to reach the delivery minimum (") + usd(CONFIG.minimoDomicilio) + ")." : "";
      enviar.setAttribute("aria-disabled", m > 0);
      enviar.querySelector("b").textContent = s.abierto ? t("Enviar pedido por WhatsApp", "Send order on WhatsApp") : t("Enviar para cuando abra", "Send for when they open");
      $("#fuera").hidden = s.abierto; $("#fuera").textContent = s.abierto ? "" : t("Ahora está cerrado. Abre ", "Closed right now. Opens ") + s.cuando + t(". Puedes dejar tu pedido enviado y te responden al abrir.", ". You can send your order now and they'll reply when they open.");
    }
    function mensaje() {
      var c = cuentas(), l = [t("*Pedido para Las Dos Familias Deli*", "*Order for Las Dos Familias Deli*"), ""];
      if (!estado().abierto) l.splice(1, 0, t("(Enviado fuera de horario, para cuando abran)", "(Sent after hours, for when you open)"));
      carrito.forEach(function (r) {
        var v = precioDe(r.k, r.o), n = nombre(r.k, false), i = nombre(r.k, true);
        l.push(r.n + " x " + n + (EN && i !== n ? " / " + i : "") + (r.o ? " (" + opcion(r.o) + ")" : "") + " - " + (v === null ? t("precio por confirmar", "price to be confirmed") : usd(v * r.n)));
      });
      l.push("", (c.porConfirmar ? t("Total sin lo que falta confirmar: ", "Total before unconfirmed items: ") : t("Total del menú: ", "Menu total: ")) + usd(c.suma), "");
      l.push(t("Entrega: ", "Order type: ") + (domicilio() ? t("a domicilio", "delivery") : t("paso a recoger", "pickup")));
      l.push(t("Nombre: ", "Name: ") + limpio("nombre")); if (limpio("tel")) l.push(t("Teléfono: ", "Phone: ") + limpio("tel"));
      if (domicilio()) { l.push(t("Dirección: ", "Address: ") + limpio("direccion")); if (limpio("referencia")) l.push(t("Referencia: ", "Directions: ") + limpio("referencia")); }
      if (f.elements.pago) l.push(t("Pago: ", "Payment: ") + f.elements.pago.value);
      if (limpio("notas")) l.push(t("Notas: ", "Notes: ") + limpio("notas"));
      return l.join("\n");
    }
    function valido() {
      var a = marcarError($("#nombre"), limpio("nombre") ? "" : t("Escribe tu nombre.", "Enter your name.")), b = marcarError($("#direccion"), !domicilio() || limpio("direccion") ? "" : t("Escribe la dirección de entrega.", "Enter the delivery address."));
      if (!a) $("#nombre").focus(); else if (!b) $("#direccion").focus(); return a && b;
    }
    lista.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; var n = +b.getAttribute("data-n"), d = b.getAttribute("data-d"), r = carrito[n]; cambiar(r.k, r.o, +d); pintar();
      var otra = $('[data-n="' + n + '"][data-d="' + d + '"]', lista) || $("button", lista) || $("#pedido-vacio a"); if (otra) otra.focus({ preventScroll: true });
    });
    lista.addEventListener("change", function (e) {
      if (!e.target.matches("[data-opcion]")) return; var r = carrito[+e.target.getAttribute("data-opcion")], n = r.n, k = r.k, o = e.target.value;
      cambiar(k, r.o, -n); cambiar(k, o, n); pintar(); var s = $$("select", lista).filter(function (x) { return x.value === o; })[0]; if (s) s.focus({ preventScroll: true });
    });
    f.addEventListener("change", function () { almacen.guardar("ldf-datos", { entrega: f.elements.entrega.value }); pintar(); });
    f.addEventListener("submit", function (e) { e.preventDefault(); if (falta()) { aviso.scrollIntoView({ block: "center" }); return; } if (valido()) abrirWa(mensaje()); });
    $("#barra-pedir").addEventListener("click", function (e) { if (carrito.length) { e.preventDefault(); enviar.click(); } });
    copia.addEventListener("click", function () {
      if (falta() || !valido()) return; var x = mensaje(), b = $("b", copia);
      function ya(ok) { b.textContent = ok ? t("Pedido copiado", "Order copied") : t("No se pudo copiar", "Couldn't copy"); setTimeout(function () { b.textContent = t("Copiar el pedido", "Copy the order"); }, 1800); }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(x).then(function () { ya(true); }, function () { ya(false); });
      else { var a = doc.createElement("textarea"); a.value = x; doc.body.appendChild(a); a.select(); var ok = false; try { ok = doc.execCommand("copy"); } catch (err) { ok = false; } a.remove(); ya(ok); }
    });
    pintar(); setInterval(pintarHora, 60000); var antes = estado().abierto; function pintarHora() { var s = estado().abierto; if (s !== antes) { antes = s; pintar(); } }
  })();

  /* Pedidos grandes */
  (function () {
    var f = $("#form-evento"); if (!f) return;
    var a = ahoraNY().fecha.split("-"), d = new Date(Date.UTC(+a[0], +a[1] - 1, +a[2] + CONFIG.eventosDiasMinimos)), min = d.toISOString().slice(0, 10), fecha = $("#fecha"); fecha.min = min;
    function bonita(x) { return new Date(x + "T12:00:00Z").toLocaleDateString(EN ? "en-US" : "es-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric", year: "numeric" }); }
    $$("[data-idea]").forEach(function (b) { b.addEventListener("click", function () { $("#quiere").value = b.getAttribute("data-idea"); f.scrollIntoView({ behavior: quieto.matches ? "auto" : "smooth" }); fecha.focus({ preventScroll: true }); }); });
    f.addEventListener("submit", function (e) {
      e.preventDefault(); var n = +$("#personas").value;
      var r = [[$("#nombre"), limpio("nombre") ? "" : t("Escribe tu nombre.", "Enter your name.")],
        [fecha, !fecha.value ? t("Elige la fecha.", "Choose a date.") : fecha.value < min ? t("Elige una fecha a partir del ", "Choose a date from ") + bonita(min) + "." : ""],
        [$("#personas"), n >= 1 && n <= 2000 && n === Math.floor(n) ? "" : t("Escribe cuántas personas son.", "Enter how many people.")],
        [$("#quiere"), limpio("quiere") ? "" : t("Cuéntanos qué quieres pedir.", "Tell us what you'd like.")]].filter(function (x) { return !marcarError(x[0], x[1]); });
      if (r.length) { r[0][0].focus(); return; }
      abrirWa([t("*Cotización para Las Dos Familias Deli*", "*Quote request for Las Dos Familias Deli*"), "", t("Fecha: ", "Date: ") + bonita(fecha.value), t("Personas: ", "People: ") + n, t("Quiero: ", "I'd like: ") + limpio("quiere"),
        t("Entrega: ", "Order type: ") + (f.elements.entrega.value === "domicilio" ? t("a domicilio", "delivery") : t("paso a recoger", "pickup")), t("Nombre: ", "Name: ") + limpio("nombre")].join("\n"));
    });
  })();

  /* Cookies y mapa: sin aceptar no se carga nada de Google */
  (function () {
    var c = $("#cookies"), v = almacen.leer("ldf-cookies", null);
    function mapa() { $$(".mapa:not([data-listo])").forEach(function (m) { m.setAttribute("data-listo", ""); m.innerHTML = '<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="' + t("Mapa de Las Dos Familias Deli", "Map of Las Dos Familias Deli") + '" src="https://www.google.com/maps?q=' + encodeURIComponent(CONFIG.nombre + ", " + CONFIG.calle + ", " + CONFIG.ciudad) + "&hl=" + (EN ? "en" : "es") + '&output=embed"></iframe>'; }); }
    $$("[data-ver-mapa]").forEach(function (b) { b.addEventListener("click", mapa); });
    if (v === "si") mapa(); else if (v === null && c) addEventListener("scroll", function () { if (v === null) c.hidden = false; }, { once: true, passive: true });
    if (c) $$("[data-cookies]", c).forEach(function (b) { b.addEventListener("click", function () { v = b.getAttribute("data-cookies"); almacen.guardar("ldf-cookies", v); c.hidden = true; if (v === "si") mapa(); }); });
    $$("[data-cambiar-cookies]").forEach(function (b) { b.addEventListener("click", function () { if (c) { c.hidden = false; $("button", c).focus(); } }); });
  })();

  $$("a[data-wa]").forEach(function (a) { a.href = wa(saludo()); });
  pintarCuenta(false); pintarEstado(); setInterval(pintarEstado, 60000); revelar(doc);
  addEventListener("pageshow", function (e) { if (e.persisted) location.reload(); });
})();
