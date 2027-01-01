const test = require('node:test');
const assert = require('node:assert');
const { construirMensaje, construirAviso, diasHastaCaducar, urlOferta, urlFoto, escaparHtml } = require('./mensaje.js');

const oferta = {
  destino: 'Roma',
  emoji: '⛲',
  subtitulo: 'Hotel Fontana',
  imagen_cabecera: '/img/roma-trevi-hero.jpg',
  opciones: [
    { salida: 'Hotel Fontana', fecha: '22-23 noviembre', precio: 'Desde 91€/persona', nota: '1 noche con desayuno' }
  ],
  precio_verificado: '9 de septiembre de 2026'
};

test('el mensaje incluye destino, precio, fecha de comprobación y enlace a la web', () => {
  const texto = construirMensaje(oferta, 'roma-noviembre');
  assert.match(texto, /<b>Roma<\/b> — Hotel Fontana/);
  assert.match(texto, /Desde 91€\/persona/);
  assert.match(texto, /Precio comprobado el 9 de septiembre de 2026/);
  assert.match(texto, /https:\/\/lamaletalista\.site\/ofertas\/roma-noviembre\//);
});

test('el mensaje nunca lleva un enlace de afiliado directo', () => {
  const texto = construirMensaje({ ...oferta, link_afiliado: 'https://tc.tradetracker.net/?x=1' }, 'roma-noviembre');
  assert.doesNotMatch(texto, /tradetracker|awin1|tpo\.lu/);
});

test('escapa los caracteres que rompen el HTML de Telegram', () => {
  assert.strictEqual(escaparHtml('A & B <c>'), 'A &amp; B &lt;c&gt;');
});

test('sin foto devuelve cadena vacía y con foto devuelve la URL completa', () => {
  assert.strictEqual(urlFoto(''), '');
  assert.strictEqual(urlFoto('/img/x.jpg'), 'https://lamaletalista.site/img/x.jpg');
});

test('la URL de la oferta usa el nombre del archivo', () => {
  assert.strictEqual(urlOferta('milan-diciembre'), 'https://lamaletalista.site/ofertas/milan-diciembre/');
  assert.strictEqual(
    urlOferta('milan-diciembre', undefined, 'telegram'),
    'https://lamaletalista.site/ofertas/milan-diciembre/?utm_source=telegram&utm_medium=social&utm_campaign=milan-diciembre'
  );
  // En el post, el & va como entidad HTML (parse_mode HTML de Telegram).
  assert.match(construirMensaje(oferta, 'roma'), /\?utm_source=telegram&amp;utm_medium=social&amp;utm_campaign=roma/);
});

test('en vuelos no se pone la ciudad de salida; en hoteles sí el nombre del hotel', () => {
  const vuelo = { ...oferta, tipo: 'vuelo', opciones: [{ salida: 'Barcelona', fecha: '28-30 noviembre', precio: 'Desde 121€/persona' }] };
  assert.doesNotMatch(construirMensaje(vuelo, 'sofia'), /Barcelona/);
  assert.match(construirMensaje({ ...oferta, tipo: 'hotel' }, 'roma'), /🏨 Hotel Fontana · 📅 22-23 noviembre/);
});

test('en vuelos con varias salidas y las mismas fechas, el post deja solo la más barata', () => {
  const vuelo = {
    ...oferta,
    tipo: 'vuelo',
    opciones: [
      { salida: 'Madrid', fecha: '16-18 enero', precio: 'Desde 165€/persona' },
      { salida: 'Bilbao', fecha: '16-18 enero', precio: 'Desde 181€/persona' }
    ]
  };
  const texto = construirMensaje(vuelo, 'roma');
  assert.match(texto, /📅 16-18 enero · 💰 Desde 165€\/persona/);
  assert.doesNotMatch(texto, /181/);
  assert.doesNotMatch(texto, /Madrid|Bilbao/);
});

test('en vuelos con varias fechas distintas, el post deja solo la opción más barata', () => {
  const vuelo = {
    ...oferta,
    tipo: 'vuelo',
    opciones: [
      { salida: 'Valencia', fecha: '15-17 enero', precio: 'Desde 85€/persona' },
      { salida: 'Valencia', fecha: '8-10 enero', precio: 'Desde 78€/persona' },
      { salida: 'Madrid', fecha: '22-24 enero', precio: 'Desde 86€/persona' }
    ]
  };
  const texto = construirMensaje(vuelo, 'mallorca');
  assert.match(texto, /📅 8-10 enero · 💰 Desde 78€\/persona/);
  assert.doesNotMatch(texto, /15-17|22-24|85|86/);
});

test('el post es más divertido: gancho con emojis y cierre animado, y el enlace sigue al final', () => {
  const texto = construirMensaje({ ...oferta, tipo: 'vuelo' }, 'roma');
  assert.match(texto, /^🚨✈️ ¡CHOLLAZO!/);
  assert.match(texto, /📅 22-23 noviembre/);
  assert.match(texto, /✅ Precio comprobado/);
  assert.match(texto, /🧳 ¡Corre/);
  assert.match(texto, /👉 Ver la oferta: https:\/\/\S+$/);
});

test('la nota no se repite si ya está en el subtítulo, y sí se pone si aporta algo', () => {
  const repetida = { ...oferta, tipo: 'vuelo', subtitulo: 'Vuelo directo + 2 noches de hotel', opciones: [{ salida: 'Madrid', fecha: '16-18 enero', precio: 'Desde 165€/persona', nota: 'Vuelo directo + 2 noches de hotel' }] };
  assert.doesNotMatch(construirMensaje(repetida, 'roma'), /✨/);
  assert.match(construirMensaje(oferta, 'roma'), /✨ 1 noche con desayuno/);
});

test('avisa de que en la web hay más fechas y orígenes (vuelos) o más fechas (hoteles con otras_fechas)', () => {
  assert.match(construirMensaje({ ...oferta, tipo: 'vuelo' }, 'roma'), /🔎 En la web tienes más fechas y orígenes/);
  assert.doesNotMatch(construirMensaje({ ...oferta, tipo: 'hotel' }, 'roma'), /🔎/);
  const conFechas = construirMensaje({ ...oferta, tipo: 'hotel', otras_fechas: [{ desde: '2026-12-01', hasta: '2026-12-02' }] }, 'roma');
  assert.match(conFechas, /🔎 En la web tienes más fechas para este hotel/);
  assert.doesNotMatch(conFechas, /orígenes/);
});

test('el post no menciona YouTube ni vídeo', () => {
  assert.doesNotMatch(construirMensaje(oferta, 'roma'), /youtube/i);
  assert.doesNotMatch(construirMensaje(oferta, 'roma'), /🎬/);
});

test('diasHastaCaducar cuenta días de calendario y rechaza fechas no válidas', () => {
  const hoy = new Date(2027, 0, 14, 22, 30); // 14 de enero de 2027, de noche
  assert.strictEqual(diasHastaCaducar('2027-01-14', hoy), 0);
  assert.strictEqual(diasHastaCaducar('2027-01-16', hoy), 2);
  assert.strictEqual(diasHastaCaducar('2027-01-13', hoy), -1);
  assert.strictEqual(diasHastaCaducar('2027-02-31', hoy), null);
  assert.strictEqual(diasHastaCaducar(undefined, hoy), null);
  assert.strictEqual(diasHastaCaducar('16/01/2027', hoy), null);
});

test('el aviso solo sale si la oferta caduca en 0-2 días y dice la fecha real', () => {
  const hoy = new Date(2027, 0, 14, 9, 0);
  const conFecha = (caduca) => ({ ...oferta, caduca });
  assert.strictEqual(construirAviso(conFecha('2027-01-20'), 'roma', { hoy }), null); // faltan 6 días
  assert.strictEqual(construirAviso(conFecha('2027-01-10'), 'roma', { hoy }), null); // ya caducó
  assert.strictEqual(construirAviso(oferta, 'roma', { hoy }), null);                // sin fecha
  assert.match(construirAviso(conFecha('2027-01-14'), 'roma', { hoy }), /¡HOY ES EL ÚLTIMO DÍA!/);
  assert.match(construirAviso(conFecha('2027-01-15'), 'roma', { hoy }), /¡SE ACABA MAÑANA!/);
  const dos = construirAviso(conFecha('2027-01-16'), 'roma', { hoy });
  assert.match(dos, /¡QUEDAN 2 DÍAS!/);
  assert.match(dos, /⌛ Esta oferta se acaba el 16 de enero/);
  assert.match(dos, /Precio comprobado el 9 de septiembre de 2026/);
  assert.match(dos, /utm_campaign=roma/);
  assert.doesNotMatch(dos, /CHOLLAZO/);
});

test('el post normal no cambia: sin aviso sigue con CHOLLAZO y sin línea de caducidad', () => {
  const texto = construirMensaje({ ...oferta, caduca: '2027-01-16' }, 'roma');
  assert.match(texto, /CHOLLAZO/);
  assert.doesNotMatch(texto, /se acaba el/);
});
