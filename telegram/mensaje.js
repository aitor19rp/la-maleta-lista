const { masBarata } = require('../filters.js');
const afiliados = require('../_data/afiliados.js');

const BASE_WEB = 'https://lamaletalista.site';

function escaparHtml(texto) {
  return String(texto).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Con `canal` (telegram, whatsapp) el enlace lleva UTM para separar el origen de las visitas en GA4.
function urlOferta(slug, base = BASE_WEB, canal = '') {
  const url = `${base}/ofertas/${slug}/`;
  if (!canal) return url;
  return `${url}?utm_source=${canal}&utm_medium=social&utm_campaign=${encodeURIComponent(slug)}`;
}

function urlFoto(imagen, base = BASE_WEB) {
  return imagen ? `${base}${imagen}` : '';
}

// Texto del post para el canal. Telegram limita el pie de una foto a 1024 caracteres.
// `extra` es opcional: { gancho, caducaTexto } lo usa construirAviso para los posts de última hora.
function construirMensaje(oferta, slug, base = BASE_WEB, canal = 'telegram', extra = {}) {
  const titulo = [oferta.emoji, `<b>${escaparHtml(oferta.destino)}</b>`].filter(Boolean).join(' ');
  const esHotel = oferta.tipo === 'hotel';
  const gancho = extra.gancho || (esHotel ? '🚨🏨 ¡CHOLLAZO! 🏨🚨' : '🚨✈️ ¡CHOLLAZO! ✈️🚨');
  const lineas = [gancho, '', oferta.subtitulo ? `${titulo} — ${escaparHtml(oferta.subtitulo)}` : titulo];
  if (oferta.badge) lineas.push(`🗓️ ${escaparHtml(oferta.badge)}`);
  if ((oferta.etiquetas || []).length) {
    lineas.push('', ...oferta.etiquetas.map((e) => `✅ ${escaparHtml(e)}`));
  }
  lineas.push('');

  // En vuelos, `salida` es la ciudad de origen y no se pone en el post; en hoteles es el nombre del hotel.
  let opciones = oferta.opciones || [];
  const totalOpciones = opciones.length;
  // Sin la ciudad, varias salidas con las mismas fechas serían líneas idénticas, y listar todas las fechas alarga el post:
  // en vuelos se deja solo la opción más barata (el resto está en la web).
  if (oferta.tipo !== 'hotel' && opciones.length) {
    opciones = [masBarata(opciones) || opciones[0]];
  }

  // Este aviso va antes de la fecha: en cuanto la gente ve una fecha concreta, deja de leer el resto.
  if (!esHotel) {
    const aviso = totalOpciones > 1
      ? '🔎 Esta es la opción más barata — en la web tienes más fechas y orígenes para elegir'
      : '🔎 En la web tienes más fechas y orígenes para buscar';
    lineas.push(aviso, '');
  } else if ((oferta.otras_fechas || []).length) lineas.push('🔎 En la web tienes más fechas para este hotel', '');

  for (const op of opciones) {
    const partes = [
      esHotel && op.salida ? `🏨 ${escaparHtml(op.salida)}` : '',
      op.fecha ? `📅 ${escaparHtml(op.fecha)}` : '',
      op.precio ? `💰 ${escaparHtml(op.precio)}` : ''
    ].filter(Boolean);
    lineas.push(partes.join(' · '));
    // La nota se omite si ya está dicha en el subtítulo (p. ej. «Vuelo directo + 2 noches de hotel»).
    const subtitulo = (oferta.subtitulo || '').toLowerCase();
    if (op.nota && !subtitulo.includes(op.nota.toLowerCase())) lineas.push(`✨ ${escaparHtml(op.nota)}`);
  }

  if (extra.caducaTexto) lineas.push('', `⌛ Esta oferta se acaba el ${escaparHtml(extra.caducaTexto)}`);
  if (oferta.precio_verificado) {
    lineas.push('', `✅ Precio comprobado el ${escaparHtml(oferta.precio_verificado)}.`);
  }
  if (oferta.colaboracion_url) {
    lineas.push('', `📄 Guía gratis de ${escaparHtml(oferta.destino)}${oferta.colaboracion_nombre ? ` de ${escaparHtml(oferta.colaboracion_nombre)}` : ''}: ${escaparHtml(oferta.colaboracion_url)}`);
  }
  if (afiliados.triplanazoActivo) {
    lineas.push('', `😮‍💨 ¿Te agobia organizar el viaje? Organízalo fácil y gratis con Triplanazo: triplanazo.com`);
  }
  lineas.push('', '🧳 ¡Corre, que estos precios vuelan! 🛫', '', `👉 Ver la oferta: ${escaparHtml(urlOferta(slug, base, canal))}`);

  return lineas.join('\n');
}

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

// Días que faltan hasta `caduca` (AAAA-MM-DD, igual que en ofertas/*.json). 0 = caduca hoy, negativo = ya caducó,
// null = fecha ausente o no válida. La oferta sigue visible en la web durante todo el día de `caduca`.
function diasHastaCaducar(caduca, hoy = new Date()) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(caduca || ''));
  if (!m) return null;
  const fin = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  if (new Date(fin).getUTCMonth() !== +m[2] - 1) return null; // p. ej. 2027-02-31
  const ini = Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  return Math.round((fin - ini) / 86400000);
}

function fechaEnTexto(caduca) {
  const [, , mes, dia] = /^(\d{4})-(\d{2})-(\d{2})$/.exec(caduca).map(Number);
  return `${dia} de ${MESES[mes - 1]}`;
}

// Post de última hora para una oferta que caduca pronto. Devuelve null si `caduca` falta, no es válida, ya pasó
// o faltan más de `dias` días: no se inventa urgencia.
function construirAviso(oferta, slug, { hoy = new Date(), dias = 2, base = BASE_WEB, canal = 'telegram' } = {}) {
  const restantes = diasHastaCaducar(oferta.caduca, hoy);
  if (restantes === null || restantes < 0 || restantes > dias) return null;
  const gancho = restantes === 0 ? '⏳🚨 ¡HOY ES EL ÚLTIMO DÍA! 🚨⏳'
    : restantes === 1 ? '🔥🚨 ¡SE ACABA MAÑANA! 🚨🔥'
    : `⏰🚨 ¡QUEDAN ${restantes} DÍAS! 🚨⏰`;
  return construirMensaje(oferta, slug, base, canal, { gancho, caducaTexto: fechaEnTexto(oferta.caduca) });
}

module.exports = { BASE_WEB, escaparHtml, urlOferta, urlFoto, construirMensaje, construirAviso, diasHastaCaducar };
