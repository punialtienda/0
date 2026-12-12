const $ = id => document.getElementById(id);
const fmt = n => new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", minimumFractionDigits: 2 }).format(n);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const wsp = texto => `https://wa.me/${MARCA.whatsapp}` + (texto ? `?text=${encodeURIComponent(texto)}` : "");
const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.style.setProperty("--aspecto-base", ASPECTO_BASE);

// ---------- Marca y contacto ----------
$("frase").textContent = MARCA.frase;
$("btn-wsp").href = wsp();
$("f-wsp").href = wsp();
$("f-mail").href = `mailto:${MARCA.email}`;
$("f-mail").textContent = MARCA.email;
$("f-ig").href = `https://instagram.com/${MARCA.instagram}`;
$("f-ig").textContent = `@${MARCA.instagram}`;
$("f-arrep").href = `mailto:${MARCA.email}?subject=${encodeURIComponent("Botón de arrepentimiento")}&body=${encodeURIComponent("Nombre completo:\nEmail de la compra:\nTeléfono:\nProducto:\nMotivo:")}`;

// ---------- Helpers de producto ----------
const tienePrecio = p => typeof p.precio === "number";
const enOferta = p => tienePrecio(p) && p.precioAnterior > p.precio;
const descuento = p => Math.round((1 - p.precio / p.precioAnterior) * 100);
const coloresDe = p => (p.estampa ? (p.colores || []).filter(c => BASES[c]) : []);
const tallesDe = p => p.talles || (p.estampa ? TALLES : []);

function precioHTML(p) {
  if (!tienePrecio(p)) return p.proximamente ? "<strong>Próximamente!</strong>" : "<strong>Consultar</strong>";
  return (enOferta(p) ? `<s>${fmt(p.precioAnterior)}</s> ` : "") + `<strong>${fmt(p.precio)}</strong>`;
}
function linkMP(p, color, talle) {
  if (!tienePrecio(p)) return "";
  if (typeof p.mp === "string") return p.mp;
  return (p.mp && p.mp[[color, talle].filter(Boolean).join("-")]) || "";
}

const IZQ = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const DER = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

// Un producto se arma con "capas" superpuestas: los colores de una remera, las imágenes de un
// producto, o un recuadro de texto cuando no hay imagen.
const imagenesDe = p => (p.imagenes && p.imagenes.length ? p.imagenes : (p.imagen ? [p.imagen] : []));
const nCapas = p => coloresDe(p).length || imagenesDe(p).length || 1;
const apilaCapas = p => p.efecto === "apilar" && !coloresDe(p).length;
const capaActiva = (p, k, idx) => (apilaCapas(p) ? k <= idx : k === idx);   // apilar: se suman; alternar: una sola

function capasHTML(p, idx, conGiro) {
  const colores = coloresDe(p), imgs = imagenesDe(p);
  let capas = "";
  if (colores.length) {
    capas = colores.map((c, k) => {
      const base = BASES[c], e = p.estampa;
      return `<span class="capa remera${capaActiva(p, k, idx) ? " activa" : ""}"><img class="base" src="${esc(base.imagen)}" alt="" loading="lazy"><img class="estampa" src="img/estampas/${esc(e.archivo)}-${base.tinta}.png" alt="" style="left:${e.x}%;top:${e.y}%;width:${e.ancho}%" loading="lazy"></span>`;
    }).join("");
  } else if (imgs.length) {
    capas = imgs.map((src, k) => `<span class="capa${capaActiva(p, k, idx) ? " activa" : ""}"><img class="plana${p.sombra ? " sombra" : ""}" src="${esc(src)}" alt="${esc((p.alts && p.alts[k]) || p.alt || p.nombre)}" loading="lazy"></span>`).join("");
  } else {
    capas = `<span class="capa activa"><span class="placa">${esc(p.placa || p.nombre)}</span></span>`;
  }
  const g = conGiro && colores.length && p.giro ? ` style="--giro:${p.giro}deg;--escala:.94"` : "";
  const rol = colores.length ? ` role="img" aria-label="${esc(p.nombre)}, remera"` : "";
  return `<span class="capas"${g}${rol}>${capas}</span>`;
}
function aplicarCapas(cont, p, idx) {
  cont.querySelectorAll(".capa").forEach((c, k) => c.classList.toggle("activa", capaActiva(p, k, idx)));
}
function flechasHTML(p) {
  const et = coloresDe(p).length ? "Ver otro color" : "Ver otra imagen";
  return nCapas(p) > 1
    ? `<button class="flecha izq" type="button" aria-label="${et}">${IZQ}</button><button class="flecha der" type="button" aria-label="${et}">${DER}</button>`
    : "";
}

// ---------- Tarjetas y secciones ----------
let contador = 0;
function crearTarjeta(p) {
  const n = contador++;
  const L = nCapas(p);
  const estado = { idx: coloresDe(p).length ? n % L : 0 };   // las remeras arrancan alternando colores, como tablero
  const el = document.createElement("article");
  el.className = "tarjeta" + (p.sinStock ? " agotado" : "");
  el.dataset.nombre = norm(p.nombre);
  const etiqueta = enOferta(p) ? `<span class="etiqueta">${descuento(p)}% OFF</span>` : "";
  el.innerHTML = `
    <div class="visor">
      <button class="foto" type="button" aria-label="Ver ${esc(p.nombre)}">${capasHTML(p, estado.idx, true)}${etiqueta}${p.sinStock ? '<span class="sello">SIN STOCK</span>' : ""}</button>
      ${flechasHTML(p)}
    </div>
    <div class="linea"><h3>${esc(p.nombre)}</h3><span class="precio">${precioHTML(p)}</span></div>
    <button class="mas" type="button">Ver más</button>`;

  let pausaTarjeta = false, pausaDialogo = false, detenido = false, timer = null;
  const mostrar = i => {
    estado.idx = (i + L) % L;
    aplicarCapas(el, p, estado.idx);
  };
  const api = { estado, mostrar, pausar: v => { pausaDialogo = v; } };

  el.querySelectorAll(".flecha").forEach(b => b.addEventListener("click", () => {
    detenido = true; clearInterval(timer);            // si el cliente toma el control, deja de correr solo
    mostrar(estado.idx + (b.classList.contains("izq") ? -1 : 1));
  }));
  if (L > 1 && !sinMovimiento) {
    setTimeout(() => {
      if (detenido) return;
      timer = setInterval(() => { if (!pausaTarjeta && !pausaDialogo && !document.hidden) mostrar(estado.idx + 1); }, p.intervalo || 4200);
    }, 800 + n * 700);                                 // cada tarjeta cambia en un momento distinto
    el.addEventListener("mouseenter", () => { pausaTarjeta = true; });
    el.addEventListener("mouseleave", () => { pausaTarjeta = false; });
    el.addEventListener("focusin", () => { pausaTarjeta = true; });
    el.addEventListener("focusout", () => { pausaTarjeta = false; });
  }
  el.querySelectorAll(".foto, .mas").forEach(b => b.addEventListener("click", () => abrirDetalle(p, api)));
  return el;
}

const menu = [];
SECCIONES.forEach(s => {
  const items = PRODUCTOS.filter(p => s.novedad ? p.novedad : s.oferta ? enOferta(p) : p.categoria === s.categoria);
  if (!items.length) return;
  const sec = document.createElement("section");
  sec.className = "seccion";
  sec.id = s.id;
  sec.innerHTML = `<div class="titulo"><h2>${esc(s.titulo)}</h2><span class="barra"></span></div><div class="grilla"></div>`;
  items.forEach(p => sec.querySelector(".grilla").appendChild(crearTarjeta(p)));
  $("secciones").appendChild(sec);
  menu.push(`<a href="#${s.id}">${esc(s.titulo)}</a>`);
});
$("menu-secciones").innerHTML = menu.join("");

// ---------- Búsqueda ----------
$("btn-buscar").addEventListener("click", () => {
  const b = $("buscador");
  b.hidden = !b.hidden;
  if (!b.hidden) $("q").focus();
});
$("q").addEventListener("input", () => {
  const q = norm($("q").value.trim());
  let total = 0;
  document.querySelectorAll(".seccion").forEach(sec => {
    let visibles = 0;
    sec.querySelectorAll(".tarjeta").forEach(t => {
      const ok = !q || t.dataset.nombre.includes(q);
      t.hidden = !ok;
      if (ok) visibles++;
    });
    sec.hidden = visibles === 0;
    total += visibles;
  });
  $("vacio").hidden = total > 0;
});

// ---------- Detalle ----------
const dlg = $("detalle");
let alCerrar = null;
function setLink(a, url) {
  if (url) { a.href = url; a.removeAttribute("aria-disabled"); }
  else { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); }
}

function abrirDetalle(p, api) {
  const colores = coloresDe(p), L = nCapas(p), talles = tallesDe(p);
  const consulta = !tienePrecio(p);
  let idx = api ? api.estado.idx : 0;                 // arranca en el color que se veía en la tarjeta

  $("det-nombre").textContent = p.nombre;
  $("det-desc").textContent = p.descripcion || "";
  $("det-lista").innerHTML = precioHTML(p) + (enOferta(p) ? ` <span class="etiqueta-fija">${descuento(p)}% OFF</span>` : "");
  const ampliable = !colores.length && imagenesDe(p).length > 0;          // hojas, afiches y fotos se amplían al tocarlas
  $("det-img").innerHTML = `<div class="visor siempre">${ampliable ? '<button class="foto" type="button" aria-label="Ampliar imagen">' : '<div class="foto">'}${capasHTML(p, idx, false)}${ampliable ? "</button>" : "</div>"}${flechasHTML(p)}</div>`;
  if (ampliable) $("det-img").querySelector(".foto").addEventListener("click", () => abrirZoom(p, idx, i => { idx = i; if (api) api.mostrar(i); actualizar(); }));
  $("det-talle").innerHTML = talles.map(t => `<option>${esc(t)}</option>`).join("");
  $("det-talle-label").hidden = !talles.length;
  $("det-botones").hidden = !!p.sinStock || consulta;
  $("det-sinstock").hidden = !p.sinStock;
  $("det-wsp").textContent = p.boton || (p.proximamente ? "Avisame cuando salga" : "Consultar por WhatsApp");
  $("det-wsp").classList.toggle("principal", consulta || !!p.sinStock);

  function actualizar() {
    const color = colores.length ? colores[idx] : "";
    const talle = talles.length ? $("det-talle").value : "";
    aplicarCapas($("det-img"), p, idx);
    $("det-sr").textContent = color ? `Color: ${color}` : (L > 1 ? `Imagen ${idx + 1} de ${L}` : "");
    setLink($("det-mp"), linkMP(p, color, talle));
    const variante = [color, talle && `talle ${talle}`].filter(Boolean).join(", ");
    $("det-wsp").href = wsp(p.mensaje || (p.proximamente ? `Hola! Quiero que me avisen cuando salga: ${p.nombre}.` : `Hola! Quiero consultar por: ${p.nombre}${variante ? ` (${variante})` : ""}.`));
  }
  $("det-img").querySelectorAll(".flecha").forEach(b => b.addEventListener("click", () => {
    idx = (idx + (b.classList.contains("izq") ? -1 : 1) + L) % L;
    if (api) api.mostrar(idx);
    actualizar();
  }));
  $("det-talle").onchange = actualizar;
  actualizar();

  if (api) api.pausar(true);
  alCerrar = () => { if (api) api.pausar(false); };
  dlg.showModal();
}

$("cerrar").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("close", () => { if (alCerrar) alCerrar(); alCerrar = null; });

// ---------- Imagen ampliada (hojas de fanzines, afiches, fotos) ----------
const zoom = $("zoom");
let zP = null, zIdx = 0, zCb = null;
$("zoom-izq").innerHTML = IZQ; $("zoom-der").innerHTML = DER;
function pintarZoom() {
  const imgs = imagenesDe(zP);
  $("zoom-img").src = imgs[zIdx];
  $("zoom-img").alt = (zP.alts && zP.alts[zIdx]) || zP.alt || zP.nombre;
  $("zoom-sr").textContent = imgs.length > 1 ? `Imagen ${zIdx + 1} de ${imgs.length}` : "";
  $("zoom-izq").hidden = $("zoom-der").hidden = imgs.length < 2;
}
function abrirZoom(p, idx, cb) { zP = p; zIdx = idx; zCb = cb; pintarZoom(); zoom.showModal(); }
function pasarZoom(d) { const n = imagenesDe(zP).length; zIdx = (zIdx + d + n) % n; pintarZoom(); }
$("zoom-izq").addEventListener("click", () => pasarZoom(-1));
$("zoom-der").addEventListener("click", () => pasarZoom(1));
$("zoom-cerrar").addEventListener("click", () => zoom.close());
zoom.addEventListener("click", e => { if (e.target === zoom) zoom.close(); });
zoom.addEventListener("keydown", e => { if (e.key === "ArrowLeft") pasarZoom(-1); if (e.key === "ArrowRight") pasarZoom(1); });
zoom.addEventListener("close", () => { if (zCb) zCb(zIdx); zCb = null; });
