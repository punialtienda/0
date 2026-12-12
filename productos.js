// ============================================================
// CONFIGURACIÓN: este es el único archivo que editás.
// Nombres, precios, secciones y links de Mercado Pago van acá.
// ============================================================

const MARCA = {
  nombre: "Puñal",
  frase: "Frase de la marca acá",          // barra negra superior
  whatsapp: "5492920276985",               // código de país + área + número, sin + ni espacios
  email: "punialestudio@gmail.com",
  instagram: "punialestudio"
};

const TALLES = ["S", "M", "L", "XL"]; // talles de las remeras (se puede pisar por producto con `talles`)

// Remeras base. Todas las remeras son la misma; solo cambia la estampa.
// tinta: "oscura" va sobre remera clara, "clara" va sobre remera oscura.
// Cuando vendas otro color, agregalo acá con su foto base.
const BASES = {
  Blanco: { imagen: "img/base-blanca.webp", tinta: "oscura" },
  Negra:  { imagen: "img/base-negra.webp",  tinta: "clara" }
};
const ASPECTO_BASE = "1084 / 1119"; // ancho / alto de las imágenes base

// Secciones de la home, en orden. Una sección sin productos no se muestra ni aparece en el menú.
//   categoria: muestra los productos con esa categoria.
//   novedad:   muestra los productos con novedad: true.
//   oferta:    muestra automáticamente los productos con precioAnterior mayor al precio.
const SECCIONES = [
  { id: "remeras",      titulo: "Remeras",      categoria: "Remeras" },
  { id: "novedades",    titulo: "Novedades",    novedad: true },
  { id: "impresiones",  titulo: "Impresiones",  categoria: "Impresiones" },
  { id: "fanzines",     titulo: "Fanzines",     categoria: "Fanzines" },
  { id: "servicios",    titulo: "Servicios",    categoria: "Servicios" },
  { id: "ofertas",      titulo: "Ofertas",      oferta: true }
];

// ------------------------------------------------------------
// PRODUCTOS: campos
//   nombre, categoria, descripcion
//   precio:        número (30000) o null. Con null la tarjeta dice "Consultar" y solo hay botón de WhatsApp.
//   precioAnterior: opcional. Si es mayor que precio, se muestra tachado con etiqueta "% OFF" y el
//                   producto entra solo en la sección Ofertas.
//   novedad:       true lo muestra también en Novedades.   sinStock: true lo marca como agotado.
//   mp:            link de Mercado Pago. Un texto (mismo link para todo) o un objeto con un link por
//                  variante: { "Blanco-S": "https://...", "Negra-M": "https://..." }. Sin link = botón desactivado.
//
//   Solo remeras:
//   estampa:  archivo (sin sufijo) de img/estampas/ + x, y, ancho en % de la remera base.
//   colores:  remeras base que se ofrecen (alternan solas en la home).
//   giro:     grados de inclinación en la home (0 = derecha).
//   talles:   opcional, pisa TALLES.
//
//   Resto de los productos (impresiones, fanzines, servicios):
//   imagen:    ruta de una foto.   imagenes: [ruta1, ruta2, ...] para varias imágenes superpuestas.
//   efecto:    "alternar" (default: cada imagen reemplaza a la anterior) o "apilar" (cada imagen
//              se suma encima de la anterior; hay que usar PNG/WebP transparentes del mismo tamaño).
//   intervalo: milisegundos entre cambios (default 4200).
//   alt / alts: descripción de la imagen (alts = una por imagen).
//   placa:     sin imagen, se muestra un recuadro con este texto (default: el nombre).
//   boton:     texto del botón de WhatsApp.   mensaje: texto que llega por WhatsApp.
//   proximamente: true muestra "Próximamente!" en lugar de "Consultar" (el botón pasa a "Avisame cuando salga").
//   sombra:    true agrega una sombra suave (para imágenes blancas sobre el fondo blanco).
//   Las hojas de los fanzines se pueden ampliar tocando la imagen en el detalle.
// ------------------------------------------------------------
const DESCRIPCION_REMERA = "Remera de algodón. Estampa en serigrafía.";

const PRODUCTOS = [
  // ---------- Remeras ----------
  {
    id: "escorpion", nombre: "Escorpión", categoria: "Remeras", precio: 30000, giro: -5,
    descripcion: DESCRIPCION_REMERA,
    estampa: { archivo: "escorpion", x: 39.85, y: 29.8, ancho: 19.93 },
    colores: ["Blanco", "Negra"], mp: {}
  },
  {
    id: "lester-eliza", nombre: "Lester y Eliza", categoria: "Remeras", precio: 30000, giro: 0,
    descripcion: DESCRIPCION_REMERA,
    estampa: { archivo: "lester-eliza", x: 32.62, y: 30.44, ancho: 32.88 },
    colores: ["Blanco", "Negra"], mp: {}
  },
  {
    id: "squish", nombre: "Squish", categoria: "Remeras", precio: 30000, giro: 4,
    descripcion: DESCRIPCION_REMERA,
    estampa: { archivo: "squish", x: 37.38, y: 30.71, ancho: 27.73 },
    colores: ["Blanco", "Negra"], mp: {}
  },
  {
    id: "ecstasy", nombre: "Ecstasy", categoria: "Remeras", precio: 30000, giro: 0,
    descripcion: DESCRIPCION_REMERA,
    estampa: { archivo: "ecstasy", x: 39.32, y: 22.84, ancho: 20.94 },
    colores: ["Blanco", "Negra"], mp: {}
  },
  {
    id: "hi-how-are-you", nombre: "Hi, How Are You", categoria: "Remeras", precio: 30000, giro: -6,
    descripcion: DESCRIPCION_REMERA,
    estampa: { archivo: "hi-how-are-you", x: 36.67, y: 19.99, ancho: 32.98 },
    colores: ["Blanco", "Negra"], mp: {}
  },
  {
    id: "hello-kitty", nombre: "Hello Kitty", categoria: "Remeras", precio: 30000, giro: 0,
    descripcion: DESCRIPCION_REMERA,
    estampa: { archivo: "hello-kitty", x: 38.14, y: 36.13, ancho: 23.24 },
    colores: ["Blanco", "Negra"], mp: {}
  },

  // ---------- Impresiones (precios a definir: con null dice "Consultar") ----------
  {
    id: "stickers", nombre: "Stickers", categoria: "Impresiones", precio: null,
    descripcion: "Pack de stickers de Puñal.",
    imagen: "img/stickers.webp",
    alt: "Pack de stickers de Puñal: osos ilustrados en una bolsita con cabecera rosa",
    mp: ""
  },
  {
    id: "afiches", nombre: "Afiches", categoria: "Impresiones", precio: null,
    descripcion: "Afiches ilustrados.",
    imagenes: ["img/afiche-comarca.webp", "img/afiche.webp", "img/afiche-acab.webp"],
    alts: [
      "Afiche Child of the Comarca: conejo ilustrado en blanco y negro, con el texto Puñal Estudio Gráfica 24 hs, Viedma, Río Negro",
      "Afiche ilustrado de dos osos corriendo, en blanco y negro",
      "Afiche ACAB (All Cops Are Bastards): ilustración en blanco y negro de un personaje punk junto a una figura de policía"
    ],
    efecto: "alternar", intervalo: 4200,
    mp: ""
  },

  // ---------- Fanzines (sin precio: se consultan por WhatsApp; con proximamente: true dicen "Próximamente!") ----------
  {
    id: "pansin", nombre: "Pansín", categoria: "Fanzines", precio: null,
    descripcion: "Fanzine de Julieta Blanco y Rip Gordon. Una historia de amor con un pan de chocolate.",
    imagenes: ["img/pansin-tapa.webp", "img/pansin-hoja1.webp", "img/pansin-hoja2.webp"],
    alts: [
      "Tapa del fanzine Pansín, de Julieta Blanco: dibujo rosa de un personaje leyendo, con el texto una historia de amor con un pan de chocolate",
      "Hoja de Pansín, historieta de seis viñetas en blanco y negro: un personaje se disfraza de bruja para Halloween, se saca una foto con su perro y lleva a Pancin en la cartera dentro de una servilleta",
      "Hoja de Pansín, historieta de seis viñetas en blanco y negro: un domingo aburrido, el personaje juega a los Sims con Pancin y crea un Sim de Pancin y uno propio, que se enamoran"
    ],
    boton: "Consultar por WhatsApp", mensaje: "Hola! Quiero consultar por el fanzine Pansín."
  },
  {
    id: "infrarrealismo", nombre: "Infrarrealismo", categoria: "Fanzines", precio: null,
    descripcion: "Fanzine de Rip Gordon, 2023. Infrarrealismo es una recopilación y selección de dibujos de diferentes momentos. Editado y publicado en diciembre de 2023.",
    imagenes: ["img/infra-tapa.webp", "img/infra-hoja25.webp"],
    alts: [
      "Tapa del fanzine Infrarrealismo, de Rip Gordon: fondo rosa con un osito blanco que abraza un corazón negro",
      "Página 25 de Infrarrealismo: cuatro viñetas sobre papel cuadriculado en las que un personaje dibuja, fotocopia, distribuye y llora"
    ],
    boton: "Consultar por WhatsApp", mensaje: "Hola! Quiero consultar por el fanzine Infrarrealismo."
  },

  // ---------- Servicios (todos se piden por WhatsApp) ----------
  {
    id: "serigrafia", nombre: "Serigrafía y volantes", categoria: "Servicios", precio: null,
    descripcion: "Logos, diseño, remeras (y lo que quieras). Impresiones sobre papeles y telas. Volantes. Estudio de serigrafía 24 hs. Pedí tu presupuesto.",
    imagen: "img/serigrafia.webp",
    alt: "Volante de serigrafía de Puñal: logos, diseño, remeras y lo que quieras; impresiones sobre papeles y telas",
    boton: "Pedir presupuesto", mensaje: "Hola! Quiero pedir presupuesto de serigrafía y volantes."
  },
  {
    id: "serv-stickers", nombre: "Impresión de stickers", categoria: "Servicios", precio: null,
    descripcion: "Impresión de stickers. Pedí tu presupuesto.",
    imagen: "img/serv-stickers.webp",
    alt: "Dibujo en blanco y negro de un grupo de osos con ropa, uno de ellos con un lápiz gigante, como ejemplo de sticker",
    boton: "Pedir presupuesto", mensaje: "Hola! Quiero pedir presupuesto de impresión de stickers."
  },
  {
    id: "serv-bolsas", nombre: "Bolsas y totebags", categoria: "Servicios", precio: null,
    descripcion: "Impresión sobre bolsas y totebags. Pedí tu presupuesto.",
    imagen: "img/serv-totebags.webp", sombra: true,
    alt: "Totebag blanca con el logo de Puñal impreso en negro, como ejemplo de impresión sobre totebags",
    boton: "Pedir presupuesto", mensaje: "Hola! Quiero pedir presupuesto de bolsas y totebags."
  },
  {
    id: "serv-logos", nombre: "Diseño de logos", categoria: "Servicios", precio: null,
    descripcion: "Diseño de logos. Pedí tu presupuesto.",
    imagen: "img/serv-logos.webp",
    alt: "Dibujo en blanco y negro de un cartucho de tóner con ojos y boca, como ejemplo de logo",
    boton: "Pedir presupuesto", mensaje: "Hola! Quiero pedir presupuesto de diseño de logo."
  },
  {
    id: "serv-cajas", nombre: "Cajas (pizza y más)", categoria: "Servicios", precio: null,
    descripcion: "Impresión sobre cajas de pizza y de otros tipos. Pedí tu presupuesto.",
    imagen: "img/caja.webp",
    alt: "Caja de cartón con una ilustración de Hello Kitty impresa, como ejemplo de impresión sobre cajas",
    boton: "Pedir presupuesto", mensaje: "Hola! Quiero pedir presupuesto de impresión sobre cajas."
  },
  /* Calendarios: sacado por ahora. Para volver a mostrarlo, borrá los símbolos de comentario.
  {
    id: "serv-calendarios", nombre: "Calendarios", categoria: "Servicios", precio: null,
    descripcion: "Calendarios. Pedí tu presupuesto.",
    boton: "Pedir presupuesto", mensaje: "Hola! Quiero pedir presupuesto de calendarios."
  },
  */
  {
    id: "serv-otros", nombre: "Otros servicios", categoria: "Servicios", precio: null,
    descripcion: "¿Buscás algo que no está en la lista? Consultanos.",
    imagen: "img/serv-otros.webp",
    alt: "Dibujo en blanco y negro de un osito abrazado a un lápiz gigante",
    boton: "Consultar por otros servicios", mensaje: "Hola! Quiero consultar por otros servicios."
  }
];
