# Registro de trabajo

Aquí se apunta todo lo que se hace en cada sesión, con la fecha. Lo más reciente, arriba.

## 2026-12-19 — Oferta Roma Sweet Home (3-5 feb) y popup del canal en pausa — PUBLICADO
- Oferta Roma Sweet Home a partir del texto del informe de chollos del día (Valencia 106€ = vuelo 36€ + hotel 70€; Málaga 114€, Bilbao 120€, Barcelona 126€, Alicante 131€, Madrid 132€, Sevilla 135€). Hotel 2★, 7,9 (1,7k opiniones, por debajo del 8,0), 140€ las 2 noches (CHECK24 en Trivago, confirmado hoy); sin desayuno ni cancelación comprobados. Sin badge (el usuario no quiere "Entre semana": quita conversión). Enlaces rehechos con nuestras cuentas de Skyscanner y TradeTracker (los del texto eran sin afiliado) y verificados con curl. Fotos de Roma ya existentes. Caduca 3 feb 2027. Commit bfc2703, verificada en vivo y enviada a Telegram.
- A petición del usuario, retirado todo lo de Cyber Monday Ryanair: página `vuelos-ryanair-cyber-monday.njk`, datos `_data/cyberMondayVuelos.json`, imagen `img/cyber-monday-ryanair.webp`, banner fijado de la portada (`index.njk`) y su CSS (`.banner-destacado`, `.cm-*`). La URL antigua ahora da 404. Se deja sin tocar `img/cyber-monday-ryanair-9x16.jpg` (nunca se usó, sin subir a git). Recuperable con git.
- A petición del usuario, popup "No te pierdas el próximo chollo" en PAUSA: nuevo interruptor `popupCanalActivo: false` en `_data/site.js`, que envuelve el popup en `_includes/layout.njk` (commit 24cdd9b). Para reactivarlo: ponerlo en `true`. El banner de Telegram y los avisos de cookies siguen igual.

## 2026-12-18 — Oferta Londres solo vuelo (Madrid-Londres, 35€, varias fechas feb) — PUBLICADA en web y Telegram
- Chollo visto en Chollometro (36€, vuelos directos Madrid-Londres en febrero). Comprobado con nuestra cuenta de Skyscanner: coincide bien, 35-37€ ida y vuelta directo con Ryanair según la fecha (probadas 3 combinaciones: 17-23 feb, 9-18 feb y 22-27 feb, todas sobre 35-37€).
- Nota: antes se había comprobado un chollo parecido de Mallorca (20€ Valencia-Palma) que al final el usuario decidió no publicar.
- A petición del usuario, cambio en `telegram/mensaje.js` (afecta a todas las ofertas de vuelo, no solo a esta): cuando una oferta tiene más de una fecha/origen, el post de Telegram ahora dice "Esta es la opción más barata — en la web tienes más fechas y orígenes para elegir", y ese aviso va ANTES de la fecha y el precio (si va después, la gente deja de leer en cuanto ve una fecha concreta).
- Fotos: reutilizadas 3 ya existentes en `img/londres-*` (hero con el Tower Bridge, autobús rojo, skyline nocturno), descartada `londres-navidad.jpg` por ser de temporada.
- PUBLICADA: commit y push a main, verificada en vivo, enviada a Telegram.

## 2026-12-18 — Oferta Budapest San Valentín (Bohem Art Hotel, 13-15 feb) — PUBLICADA en web y Telegram
- Oferta montada con los datos pegados por el usuario (Barcelona 139,50€/persona: vuelo 61€ + hotel 78,50€). Los otros orígenes solo venían con nombre, sin precio ("Alicante (madrugada), Málaga, Valencia, Madrid"); buscados en Skyscanner a petición del usuario y añadidos con precio real: Alicante 152,50€, Málaga 173,50€, Valencia 193,50€, Madrid 208,50€ (todos vuelo directo). Enlaces de Skyscanner y Trivago verificados con curl.
- Fotos: las que ya había en `img/budapest-*.jpg` eran casi todas de mercadillos navideños; reutilizadas solo las 2 que no tenían decoración de Navidad (parlamento de noche, puente de las Cadenas) y descargada 1 nueva de Wikimedia Commons (CC BY-SA 3.0, pide atribución): `budapest-basilica-cupula.jpg` (interior de la cúpula de la basílica de San Esteban, Carlos Delgado, imagen destacada de Commons).
- Bloque "resumen" (el mismo de Cracovia) añadido también aquí. A petición del usuario, la línea de Triplanazo dentro del resumen pasa a ser automática en `_includes/oferta.njk` (aparece sola en cualquier oferta con `resumen`, sin repetirla a mano) — texto final "¿Te agobia organizar el viaje? Organízalo gratis con Triplanazo".
- PUBLICADA: commit y push a main, verificada en vivo, enviada a Telegram.

## 2026-12-17 — Oferta Cracovia (Hotel Pollera, 17-19 marzo) — PUBLICADA en web y Telegram
- Oferta montada con los datos pegados por el usuario: Barcelona 100€/persona (vuelo 33€ + hotel 67€), más Madrid 150€, Alicante 165€ y Málaga 178€. Enlaces de Skyscanner y Trivago (misma cuenta que el resto) verificados con curl.
- A petición del usuario: quitado todo lo del desayuno (no incluido) de etiquetas, notas y texto; banner de Triplanazo cambiado a "Organízalo rápido y fácil" (el "gratis" ya lo dice el botón).
- Nuevo bloque "resumen" opcional en `_includes/oferta.njk` (justo después de "Mes de salida"): lista con emojis, solo se muestra si la oferta trae el campo `resumen` en el frontmatter — probado solo en esta oferta, de momento.
- Fotos: las 4 que ya había en `img/cracovia-*.jpg` eran todas de mercados navideños/nieve, no valen para una oferta de marzo. Descargadas 3 nuevas de Wikimedia Commons (CC BY-SA 4.0, piden atribución — mismo pendiente de créditos que el resto): `cracovia-plaza-primavera.jpg` (cabecera, plaza en julio, Maksym Kozlenko), `cracovia-florianska.jpg` (calle Floriańska en mayo, Jakub Hałun), `cracovia-wawel-rio.jpg` (Wawel desde el Vístula en septiembre, Kgbo). Las 4 fotos navideñas se quedan en `img/` sin usar (sirven para otra oferta de Cracovia en invierno).
- Nueva regla fija: a partir de ahora, enseñar siempre la web en local + el texto de Telegram antes de publicar.

## 2026-12-14 — Oferta Roma 9-11 enero (Best Western Globus) — PUBLICADA en web y Telegram

- `ofertas/roma-globus-enero.md` (+ `.json`, caduca 9 ene 2027). Hotel 129€ las 2 noches (CHECK24, capturas del usuario); 56€/noche era precio con inicio de sesión, no se usa.
- Vuelos directos (Skyscanner, 1 adulto) y total por persona: Barcelona 112€, Alicante 117€, Valencia 118€, Madrid 134€, Bilbao 145€, Málaga 169€, Sevilla 191€.
- Fotos de Roma que ya había en `img/`. Texto propio (no se copió el pegado, que decía 124€ y "céntrico").
- Etiqueta "Fin de semana". PUBLICADA el 14-dic: commit eba4c5e, verificada en vivo y enviada a Telegram.

## 2026-12-13 — Oferta Brujas (ibis budget) — PUBLICADA en web y Telegram

- `ofertas/brujas-vuelo-hotel-enero.md` (+ `.json`, caduca 16 ene 2027). Barcelona-Charleroi con Ryanair, 16-18 ene (ida 9:05, vuelta 6:20), 46€ + hotel 139€/2 (Booking vía Trivago) = 116€/persona. CHECK24 daba 62€/noche (saldría unos 108€).
- Texto propio; no se copió el texto pegado de otra web (decía 103€).
- Avisos: hotel 7,6 (por debajo de 8,0), Ryanair, traslado Charleroi-Brujas no incluido y vuelta de madrugada (horario de Flibco sin confirmar en su web oficial).
- Enlaces de Trivago y Skyscanner redirigen bien. Fotos de Wikimedia Commons puestas: Groenerei (cabecera, CC BY-SA 4.0, Dietmar Rabich), Rozenhoedkaai y Minnewater (CC BY 3.0, Marc Ryckaert), molino Bonne Chiere (CC BY-SA 4.0, Ermell). Faltan los créditos en la web.
- Más orígenes (Skyscanner, 13-dic, directos, 1 adulto, por persona con hotel): Valencia 134€, Málaga 145€, Alicante 150€, Sevilla 165€, Madrid 194€. Bilbao sin directo. Búsqueda a "Bruselas (Todos)"; el usuario resolvió un CAPTCHA.
- PUBLICADA el 13-dic: commit db40d25, verificada en vivo y enviada a Telegram. Pendiente: créditos de las fotos en la web.

## 2026-12-09 — Burdeos, Colmar y Melide publicados; limpieza de Frankfurt y Budapest

- Burdeos vuelo + hotel con desayuno (MEININGER, 14-16 marzo, Barcelona 114€ y Madrid 156€ por persona; commit 7260e1b) — PUBLICADO en web. Caduca 14 mar 2027.
- Colmar hotel mercados navideños (Odalys La Rose d'Argent, 17-18 dic, 122€/persona, solo hotel; commit 85bd43e) — PUBLICADO en web. Caduca 17 dic.
- Melide hotel con desayuno y spa (Hotel & Spa Carlos, 18-19 dic; 48€/persona con 1 h de spa al día, 31€ sin spa; commit 9a8c8f7) — PUBLICADO en web y Telegram (sin historia). La tarifa con spa solo se vio en Booking (96€ la noche); en la ficha va una captura de Booking (`img/melide-tarifa-spa.jpg`) con la fecha de comprobación para que se encuentre y no se tome por engaño. Fotos de Wikimedia Commons en dominio público. Regla CSS nueva `.of-info img` en style.css para imágenes dentro del texto. Caduca 18 dic.
- Historias de TikTok para Melide generadas con Higgsfield (A y B, 1080x1920, zona segura respetada, tercio inferior libre para el enlace): `historias/melide_story_a_1080x1920.jpg` y `..._b_...`. LOCAL, sin usar.
- Búsqueda de balnearios baratos: descartado el Palacete de Almuñécar (sin precio en Trivago para esas fechas, spa no incluido, 12 valoraciones en Trivago). Otros candidatos vistos en Booking: Senator Gandía, Hotel Rural Miguel Angel (Alcaracejos), Hotel Castellote.
- Retirada la oferta caducada de Frankfurt (`frankfurt-vuelo-hotel-noviembre`) y añadido `budapest-vuelo-hotel-diciembre.json` con caduca 14 dic.
- Pendientes que siguen abiertos: créditos de fotos CC BY/CC BY-SA, redirección de `www` en Cloudflare, revocar el token de Cloudflare, Skyscanner 55% de redirect hasta el 19 dic. Próximas caducidades: Burgo de Osma y París diciembre (10 dic), Roma mercados (11), Sofía (12), Dublín (13).

## 2026-12-08 — Repaso del proyecto y limpieza de ofertas caducadas (LOCAL, sin commit)

- Releído todo el proyecto (código, plantillas, Telegram, registro, plan de monetización, ofertas). 40 tests OK.
- Retiradas del repo las 6 ofertas ya caducadas (`.md` y `.json`): Albufeira (22 nov), Alhama de Aragón (25 nov), Baza (30 nov), Cracovia (30 nov), Londres diciembre (7 dic) y Roma noviembre (29 nov). Las fotos de `img/` se dejan (pueden usarlas otras ofertas). Build de prueba OK (41 páginas); `sitemap.njk` se regenera solo. Recuperables con git. **Sin commit ni push: la web en vivo las sigue mostrando ocultas por JS hasta que se publique.**
- Frankfurt caduca hoy (8 dic): Palma y Barcelona ya habían pasado y Madrid sale hoy. Se deja hasta que acabe el día. `budapest-vuelo-hotel-diciembre.md` no tiene `.json` de caducidad (fechas 14-16 dic).
- Próximas caducidades: Burgo de Osma y París diciembre (10 dic), Roma mercados (11), Sofía (12), Dublín (13).
- Ofertas anteriores a este registro que no aparecían en él (todas PUBLICADAS en web y Telegram): Dublín (commit 1b8e030, 4 orígenes desde 74€), Nueva York solo vuelos (e6e2efa, desde 348€), Malta (84282b4, Xemxija Bay, desde 79€), Cangas de Onís hotel con jacuzzi (556207a, desde 70€, 8 fechas más) y Frankfurt mercados navideños (5940a80, Palma 165€, Madrid 238€, Barcelona 282€; caduca 8 dic).
- Desfasados: `memoria.md` (septiembre, habla de Netlify) y las reglas de `enlaces-afiliados.md` (hotel 8,0+, sin Ryanair), que en la práctica ya no se cumplen.
- Pendientes abiertos: créditos de fotos CC BY/CC BY-SA, redirección de `www` en Cloudflare, revocar el token de Cloudflare pasado por chat. Skyscanner paga 55% de redirect del 7 al 19 dic.

## 2026-12-05 — Oferta Venecia fin de semana (Hotel Carlton Capri) — PUBLICADO

A partir de 3 capturas pegadas (Skyscanner del vuelo, Trivago del hotel, texto descriptivo de otra web), construí una oferta de escapada de fin de semana: vuelo directo Barcelona-Venecia con Ryanair (26-28 febrero 2027) + 2 noches con desayuno en el Hotel Carlton Capri (3★, 8,3/10 en Trivago, 6k opiniones, a 1,4 km del centro, junto al Gran Canal). Los números pegados (46€ vuelo + 90€/persona hotel = 136€) los verifiqué yo mismo en Skyscanner y Trivago antes de dar nada por bueno, y coincidían exactamente.

- Enlaces de Skyscanner y Trivago/TradeTracker verificados con `curl -sI` antes de usarlos.
- Texto escrito en voz propia, sin copiar el párrafo descriptivo pegado (estilo competidor) — solo el gancho ("cualquier excusa es buena para ir a Venecia").
- Imagen de cabecera y galería nuevas: puente de Rialto, panorámica del Gran Canal y una góndola, las tres de Wikimedia Commons, CC BY-SA (pendiente el mismo gap de atribución ya conocido).
- A petición del usuario, busqué más orígenes: Madrid salió más barato que Barcelona (130€ con Wizz Air Malta) y Valencia a 175€. Bilbao, Málaga, Alicante y Sevilla no tenían vuelo directo asequible (o ninguno) para esas fechas.
- A petición del usuario, resalté que son fechas de fin de semana completo (viernes a domingo): cambié el badge a "Fin de semana" y lo añadí al subtítulo ("Finde completo (viernes a domingo)"), visible tanto en la web como en el título del post de Telegram.
- Previsualizado en local (Eleventy, puerto 8080) en cada cambio antes de publicar.
- Publicado: commit + push, verificado en vivo en lamaletalista.site y post real enviado a Telegram.

## 2026-12-04 — Oferta hostal Londres Hyde Park (Astor Hyde Park Hostel) — PUBLICADO

A partir de 3 capturas pegadas (Trivago del hostal, Skyscanner del vuelo, texto de un competidor sobre viajar solo), construí una oferta nueva y distinta de las dos ofertas de Londres ya existentes (Point A Hotel enero, diciembre): vuelo directo Barcelona-Londres Stansted con Ryanair (17-19 enero 2027) + 2 noches en cama de habitación compartida en el Astor Hyde Park Hostel (2★, 8,0/10 en Trivago, 13k opiniones, a 3,7 km del centro). Precio base: 37€ vuelo + 36€ cama (18€/noche con Trip.com) = 73€/persona.

- Enlace de Skyscanner y de Trivago/TradeTracker verificados con `curl -sI` (campaign_id=5754733 y r=/c=14416_478638 respectivamente) antes de usarlos.
- Texto adaptado en voz propia (ángulo "viajar solo / conocer gente"), sin copiar el texto ni los números del competidor pegado — solo el tono.
- Imagen de cabecera nueva: foto de Hyde Park en otoño (fuente y árboles) sacada de Wikimedia Commons, CC BY (Garry Knight) — pendiente de añadir una sección de créditos en la web, ya que de momento no existe ese mecanismo.
- Añadido el aviso de visado ETA (mismo campo reutilizable que en la oferta de diciembre).
- A petición del usuario, busqué más orígenes con vuelo directo para las mismas fechas: Málaga 77€, Madrid 79€ (Wizz Air Malta), Bilbao 79€ (Wizz Air UK), Alicante 93€, Valencia 108€. Sevilla tenía vuelo directo pero a más de 200€, así que se excluyó y se menciona en el texto por qué.
- Dos CAPTCHAs de Skyscanner durante las búsquedas de orígenes, resueltos por el usuario en el navegador compartido.
- Previsualizado en local (Eleventy, puerto 8080) y confirmado visualmente antes de publicar.
- Publicado: commit + push, verificado en https://lamaletalista.site/ofertas/londres-hostal-hyde-park/ y enviado el post real a Telegram.

## 2026-12-03 — Oferta Praga mercados navideños (NH Prague City)
- Partida: 2 capturas del usuario (Skyscanner y Trivago) con Barcelona, vuelo directo Vueling 128€ y hotel NH Prague City desde 61€/noche con Super.com, fechas 6-8 enero. Montada una primera versión genérica (sin tema navideño) con esos datos.
- El usuario pidió reorientarla a los mercados navideños de Praga (abiertos hasta el 6 de enero) y buscar más orígenes. Las fechas 6-8 enero quedaban fuera de temporada (el mercado cierra el día 6), así que se re-buscaron fechas 4-6 enero, que sí caen dentro. Importante: los precios de hotel varían mucho según la fecha exacta en diciembre (se probó 5-7 y 12-14 diciembre y el mismo hotel pedía 228-653€/noche, muy por encima de los 62€/noche de las fechas finalmente usadas) — hay que comprobar precio para la fecha exacta, no asumir que otra fecha similar tendrá un precio parecido.
- Orígenes con vuelo directo verificados para 4-6 enero: Barcelona 206€/persona (el más barato), Bilbao 306€, Málaga 319€, Madrid 343€. Sin vuelo directo esas fechas desde Valencia, Sevilla ni Alicante (descartados).
- El usuario pegó un texto promocional de otra web (precio 196€, otro rango de fechas) pidiendo "cambiar la descripción" a partir de ahí. Se reescribió con tono propio y datos reales (206€, fechas verificadas), sin copiar su texto ni sus cifras (mismo criterio que la oferta de París, ver memoria `feedback_no_competitor_content`).
- Fotos de mercados navideños de Praga buscadas en Wikimedia Commons: mercadillo de noche junto a la iglesia de Týn (cabecera, CC BY 3.0, Pazuzu) y vista aérea del mercado con el árbol (galería, CC BY 2.5, Hynek Moravec), más el Puente de Carlos y el castillo (ya buscados para la versión anterior, CC BY-SA 4.0).
- PUBLICADA (3-dic): commit fda77a6, push a main, verificada en vivo (200 en lamaletalista.site). Enviada a Telegram con `telegram/publicar.js --enviar`.

## 2026-12-01 — Oferta París Nochevieja (ibis Styles Romainville) + imagen 9:16 Cyber Monday
- Imagen 9:16 TikTok para la página de Cyber Monday Ryanair, generada con p0ssess (gemini-nano-banana-2.1, aprobación de coste por el usuario en ambos intentos). Primera versión solo con logo/colores de marca; segunda versión (la usada) incorporando también la imagen de Cyber Monday ya publicada. Guardada en `img/cyber-monday-ryanair-9x16.jpg`, aún sin usar en ninguna página ni publicada.
- Oferta nueva `ofertas/paris-vuelo-hotel-fin-de-ano.md`: vuelo directo + 2 noches con desayuno en ibis Styles Paris Romainville (3★, 8,5/10 Trivago, 2,1k opiniones), 31 dic - 2 ene. Partida: 2 capturas del usuario (Skyscanner y Trivago) con Sevilla, 213€/persona.
- Verificada la ubicación del hotel antes de publicar nada (no está en el centro de París): a 300 m del metro Bobigny-Pantin-Raymond Queneau (línea 5), ~54 min a la Torre Eiffel combinando líneas 5 y 9. Fuente: ALL Accor + Trivago + Rome2Rio (Google).
- El usuario pegó un texto promocional de otra web (tono "pirata", con su propio precio y fechas) pidiendo "replicar" la descripción. Se adaptó el tono (festivo, con emoji) pero con nuestros datos reales, sin copiar su texto ni sus cifras (ver memoria `feedback_no_competitor_content`).
- Añadidos 6 orígenes más, todos con vuelo directo comprobado el 1 de diciembre: Barcelona 227€, Bilbao 228€, Alicante 232€, Málaga 252€, Madrid 278€, Valencia 322€ (verificados uno a uno en Skyscanner, con un CAPTCHA resuelto por el usuario a mitad de la búsqueda).
- Fotos: el usuario pidió cambiarlas por fotos de París con la Torre Eiffel de principal (las que había puesto antes eran de mercadillos navideños, para otra oferta). Descargadas 3 de Wikimedia Commons: Torre Eiffel al amanecer desde Trocadéro (cabecera, CC BY-SA 3.0, Tristan Nitot), Arco del Triunfo de noche (CC0, Wilfredor) y el Sena al atardecer (CC BY 2.0, Herry Lawford). Pendiente: la web no tiene todavía un apartado de créditos de foto para las que exigen atribución (ya anotado como pendiente en sesiones anteriores).
- PUBLICADA (1-dic): commit 3608e92, push a main, verificada en vivo (200 en lamaletalista.site). Enviada a Telegram con `telegram/publicar.js --enviar`.

## 2026-11-30 — Página Cyber Monday Ryanair (contenido nuevo, no es una "oferta")
- El usuario pegó una lista de 136 vuelos sueltos de Ryanair en oferta de Cyber Monday (fuente: viajerospiratas.es), con enlaces de afiliado de Skyscanner que eran de ESA web, no nuestros (cuenta Impact distinta, `c/462462` en vez de `c/5754733`). Se le avisó antes de montar nada; confirmó reconstruir los enlaces con nuestro afiliado y mostrar los 136 agrupados por ciudad de origen (no una selección).
- 120 de los 136 eran vuelos concretos (los otros 16 eran un ejemplo repetido y buscadores genéricos "desde tu aeropuerto", sin interés). Parseados con un script, reconstruidos con el formato de afiliado de Skyscanner ya usado en el sitio (cuenta 5754733, `partnerpropertyid=6361569`), verificado un enlace con `curl -I` (redirige con `campaign_id=5754733`, confirma que la comisión es nuestra).
- Este contenido no encaja en el modelo de datos de "oferta" (no hay un único destino/hotel): es una página nueva `vuelos-ryanair-cyber-monday.njk` fuera de `ofertas/`, con los datos en `_data/cyberMondayVuelos.json`, agrupados por las 6 ciudades de salida (Madrid, Barcelona, Valencia, Sevilla, Málaga, Alicante) con índice de salto rápido. Por eso no aparecía sola en la portada: se añadió un banner fijo (siempre el primero, no depende del orden de fecha) que enlaza a la página, marcado "📌 Fijado".
- Cabecera de la página rehecha para que se vea igual que una oferta normal (foto a sangre completa, flecha, logo, badge, título superpuesto), a petición del usuario.
- Imagen de cabecera: el usuario pegó un creativo promocional tipo Ryanair ("20€ de descuento", pixel art Cyber Monday) que no es foto genérica y menciona un descuento que la página no aplica. Se avisó explícitamente; el usuario confirmó usarla tal cual (`img/cyber-monday-ryanair.webp`).
- PUBLICADA (30-nov): commit 7c03993, push a main, verificada en vivo (200 en lamaletalista.site, tanto la página como el banner en portada). Enviada a Telegram con un mensaje escrito a mano (no usa `telegram/mensaje.js`, que asume el formato de oferta).

## 2026-11-29 — Oferta Budapest Royal Park + ventajas en Telegram
- Oferta nueva `ofertas/budapest-royal-park-enero`: Royal Park Boutique Hotel (4★, 7,6/10 Trivago, 11k opiniones, 2,5 km del centro), vuelo directo + 2 noches, 13-15 enero 2027 (miércoles a viernes, no es fin de semana). Datos de partida: 2 capturas del usuario (Trivago y Skyscanner) con Barcelona. Desde 93,50€/persona.
- Añadido Madrid como segundo origen (95€ vuelo directo con Buzz, 130,50€/persona). Comprobados también Valencia y Alicante: sin vuelo directo para estas fechas, así que no se incluyen.
- Nota técnica: Skyscanner puso un captcha de "pulsa y mantén pulsado" al comprobar Madrid; no lo resolví yo (no se bypassean captchas), lo resolvió el usuario manualmente en el navegador compartido.
- A petición del usuario, el mensaje de Telegram (`telegram/mensaje.js`) ahora también muestra las `etiquetas` de la oferta como lista de ventajas (✅ Vuelo directo, ✅ Desayuno incluido, etc.), además del badge ya añadido antes. Afecta a todas las ofertas con ese campo.
- PUBLICADA (29-nov): commit 1fed66f, push a main, verificada en vivo (200 en lamaletalista.site). Enviada a Telegram.

## 2026-11-28 — Oferta Londres vuelo+hotel enero
- Oferta nueva `ofertas/londres-vuelo-hotel-enero`: Point A Hotel London - Canary Wharf (3★, 8,5/10 Trivago, 11k opiniones), vuelo directo + 2 noches, 9-11 enero 2027. Datos de partida: 2 capturas pasadas por el usuario (Trivago y Skyscanner) con la combinación Bilbao + hotel; precio del hotel usado tal cual lo pasó el usuario (62€/noche sin desayuno, 66€/noche con desayuno) en vez del que yo veía al navegar la página en directo (Trivago varía por sesión/orden de pago).
- A petición del usuario, añadidos más orígenes (comprobados en Skyscanner) y el precio final con desayuno incluido en vez de sin desayuno: Madrid 123€/persona (la más barata), Barcelona y Alicante 126€, Bilbao 130€. Valencia descartada (109€ de vuelo, muy por encima del resto).
- Fotos: reutilizada `londres-city.jpg` (ya existía) + 2 nuevas de Pexels (licencia libre): bus rojo de dos pisos y metro de Londres. Descartadas 2 fotos de Pexels de skyline con árboles en verano por desencaje estacional (oferta es de enero) y la foto `londres-navidad.jpg` ya existente por ser claramente navideña.
- Cambio en `telegram/mensaje.js`: el mensaje ahora incluye el `badge` de la oferta (p. ej. "🗓️ Fin de semana") cuando existe; antes no se usaba en Telegram. Afecta a todas las ofertas con ese campo, comprobado que no rompe las que no lo tienen (p. ej. Mallorca).
- PUBLICADA (28-nov): commit 66f14f4, push a main, verificada en vivo (200 en lamaletalista.site). Enviada a Telegram.

## 2026-11-17 — Colaboración Via Mundi Trip + oferta Roma mercados navideños
- A partir de ahora: ofertas de spa/balneario solo Telegram + web, sin vídeo de TikTok (conversión muy baja en esa categoría). Anotado en memoria.
- DM de colaboración con "Via Mundi Trip" (Reddit) traducido y respondido, explicando que los vídeos de TikTok no llevan voz y pidiendo más ideas de colaboración.
- Oferta nueva `ofertas/roma-mercados-navidad-diciembre`: vuelo directo + 2 noches en Hotel Arcangelo (Roma), 11-13 dic 2026, desde 200,50 €/persona (Madrid), también Valencia/Barcelona/Alicante. Fotos: 2 pasadas por el usuario (Vaticano y Coliseo con árbol de Navidad, de un sitio de licencia libre según el usuario) + 1 de Piazza Navona (Pexels). Cabecera: Coliseo.
- Colaboración Via Mundi Trip integrada en la oferta: nuevos campos `colaboracion_nombre`/`colaboracion_url` en el frontmatter, sección propia "Guía gratis de Roma" con botón en la web (`_includes/oferta.njk`) y línea "📄 Guía gratis..." en el texto de Telegram (`telegram/mensaje.js`). Enlaza a su guía gratuita de Roma (viamunditrip.com/roteiros/roma-4-dias), sin comisión de por medio.
- Intento de generar una imagen promocional elegante para la colaboración (estilo "guía gratis de Roma", formato TikTok) con p0ssess/Gemini Nano Banana: la primera salió casi calcada a la imagen de referencia que pasó el usuario (rechazada); el segundo intento (diseño distinto) pidió una segunda aprobación de coste y el usuario decidió dejarlo para otro momento. Nada generado con ese segundo intento.
- PUBLICADA Roma mercados navideños (17-nov): commit a5c3a17, push a main, verificada en vivo. Enviada a Telegram (hubo que forzar un cache-busting en la URL de la foto porque Telegram había cacheado un 404 de antes de que terminara el despliegue de Cloudflare Pages).

## 2026-11-15 — Oferta Albufeira (día 3 de la prueba de 5 días) y clips TikTok

- Oferta Auramar Beach Resort (Albufeira, Algarve) creada: 23,50 €/persona (47 € habitación doble, 1 noche 22-23 nov, desayuno + piscina interior climatizada incluidos, CHECK24 vía Trivago). Datos y capturas del usuario.
- Enlace Trivago/TradeTracker (`r=auramar-albufeira`) construido a partir de la URL de búsqueda pasada por el usuario, verificado con curl (redirige con `cip_tc` correcto).
- 3 fotos de Albufeira (CC BY-SA 2.0/4.0, Wikimedia Commons, autores Vitor Oliveira y CesareBonaparte — pendiente sección de atribución, igual que otras ofertas CC BY-SA): `img/albufeira-praia-aerea.jpg` (cabecera), `albufeira-praia-pescadores.jpg`, `albufeira-peneco-pescadores.jpg`.
- A petición del usuario: añadidas etiquetas "Piscina interior climatizada" y "Cancelación gratuita", y texto/nota reforzados para destacar piscina climatizada y desayuno.
- PUBLICADA Albufeira (15-nov): commit 0672cd9, push a main, verificada en vivo (200 en lamaletalista.site y pages.dev) y enviada a Telegram (texto con piscina + desayuno destacados).
- Día 3 de la prueba de 5 días de spas/hoteles (13-17 nov): día 1 Burgo de Osma, día 3 Albufeira.
- Descargados 5 clips stock Pexels (9:16, licencia libre) en videos/stock/ y copiados a Desktop\Compartido: albufeira-acantilados-mar.mp4 (11,1s), albufeira-acantilados-2.mp4 (11,3s), lagos-costa-dron.mp4 (16,6s), piscina-climatizada-hotel.mp4 (53,2s), desayuno-bufe-hotel.mp4 (3,2s). Genéricos, no son el hotel real. Sin commitear (binarios grandes).
- Imagen genérica "Únete a nuestro canal de Telegram" para cerrar vídeos de TikTok, generada con p0ssess/Nano Banana Pro (varias ediciones iterando icono y @lamaletalista): `historias/telegram-outro-generico.jpg`, copiada a Desktop\Compartido. Coste total ~0,70 USD (varias llamadas, aprobadas una a una). Pendiente: quitar el @lamaletalista duplicado bajo la insignia (última edición se quedó sin presupuesto diario de p0ssess).
- A petición del usuario (en noviembre no toca playa): badge cambiado de "Escapada de playa" a "Piscina climatizada", cabecera cambiada a foto genérica de piscina interior climatizada (Pexels, no es el hotel real, `img/piscina-interior-climatizada.jpg`), las 3 fotos de playa pasan a la galería. PUBLICADO en web (commit 66e4760), verificado en vivo (200 en lamaletalista.site y pages.dev). No reenviado a Telegram (el post ya enviado antes queda con la foto antigua).

## 2026-11-08 — Oferta París (mercados navideños)

- Oferta creada en local: `ofertas/paris-vuelo-hotel-diciembre.md` y `.json` (caduca 2026-12-10). **No subida, no commiteada, Telegram no enviado.**
- Datos pasados por el usuario: vuelo BCN-BVA (Beauvais) con Ryanair, directo, 43 € por persona; Hotel Le Montmartre – Saint Pierre (Trivago, 7,9/10, 2.4k opiniones), 142 € la noche, 285 € las 2 noches, cancelación gratuita antes del 8 dic, sin pago por adelantado. Fechas 10-12 dic 2026.
- Precio de la oferta: 186 €/persona (43 + 285/2).
- Enlaces: Skyscanner `subId1=paris-bcn-1210` y Trivago `r=paris-hoteles`. Pendiente abrirlos para comprobar a dónde llevan.
- Fotos de Wikimedia Commons (CC BY / CC BY-SA, piden atribución): `img/paris-hero.jpg` (Galeries Lafayette), `paris-puestos.jpg`, `paris-concorde.jpg`, `paris-luces.jpg`.
- Avisos puestos en el texto: Ryanair aterriza en Beauvais (~85 km de París, bus aparte, datos del bus de memoria, sin verificar). Hotel con 7,9, por debajo del 8,0 de la regla.
- El campo `consejo_reserva` no lo muestra ninguna plantilla; los avisos van en el cuerpo.
- Etiqueta "Cancelación gratuita" añadida (sin fecha) y mencionada en la nota de la opción.
- Otros orígenes (8-nov, Skyscanner en el navegador del panel, el usuario pasó el captcha; 10-12 dic, directos, 1 adulto, precio de vuelo por persona; por persona total = vuelo + 142,5 € de hotel):
  - Barcelona: 43 Ryanair BVA (186 €); sin Ryanair 91 Transavia+Vueling ida ORY / vuelta CDG (234 €)
  - Madrid: 68 Ryanair BVA 13:25-16:45 (211 €); sin Ryanair 82 Transavia ORY 6:45 / 19:50 (225 €)
  - Valencia: 84 Vueling ORY 14:50 / 20:55 (227 €)
  - Bilbao: 91 Air France (HOP!) ORY 20:40 / 18:30 (234 €)
  - Málaga: 97 Transavia ORY 17:35 / 15:45 (240 €)
  - Palma: 109 Vueling ORY 7:45 / 17:25 (252 €)
  - Alicante: 88 Vueling ida ORY + Ryanair vuelta BVA (231 €); sin Ryanair 106 Vueling+Transavia (249 €)
  - Decisión del usuario: meter todos los orígenes aunque sea Ryanair. Añadidas 7 filas a `opciones` (BCN 186, MAD 211, VLC 227, ALC 231, BIO 234, AGP 240, PMI 252 €), cada una con su `subId1=paris-<aeropuerto>-1210` y el mismo enlace de hotel. Aviso de Beauvais ampliado en el texto. Sigue sin subir.
- Pendiente: vista previa de Telegram (el comando fue denegado), decidir si se sube, y Telegram tras subir.
- Vista previa de Telegram generada (sin enviar): usa la primera opción (186 €, Ryanair/Beauvais), sin ciudad de salida. Pendiente de OK del usuario para web + Telegram.
- PUBLICADA (8-nov): commit 3821d58 en main (web en lamaletalista.site, comprobada en vivo) y enviada a Telegram. Sin commitear: este registro.
- 8-nov: lamaletalista.site no carga en España (wifi y datos). Causa probable confirmada con hayahora.futbol: las dos IPs de Cloudflare del dominio (188.114.96.5 y 188.114.97.5) están bloqueadas por Movistar, Orange, Vodafone, MásMóvil y DIGI desde ~15:00 UTC (bloqueo de LaLiga por partidos). La web está viva: la-maleta-lista.pages.dev y comprobación externa OK. Los enlaces de Telegram a .site fallan para seguidores en España mientras dure.

## 2026-11-09 — Search Console: "Página con redirección"
- Aviso de GSC: 1 página con redirección, 4 con noindex, 1 alternativa con canónica, 27 descubiertas sin indexar. Revisado sin cambiar nada.
- Redirecciones normales: http://lamaletalista.site/ -> https (301) y /index.html -> / (308). Lo más probable es que la "página con redirección" sea una de estas.
- Hallazgos: no hay sitemap.xml ni robots.txt, y cualquier URL inexistente devuelve la portada con 200 (soft 404). www.lamaletalista.site devuelve 200 con otra página distinta. No se sabe de dónde salen los 4 noindex (no hay etiqueta noindex en el código). Pendiente decidir si se arregla.
- Creados en local (sin commitear): `sitemap.njk` (/sitemap.xml, portada + guía + 15 ofertas), `robots.njk` (/robots.txt con enlace al sitemap) y `404.njk` (/404.html, para que Cloudflare Pages devuelva 404 real en vez de la portada con 200). Build de prueba OK en la carpeta temporal.
- www.lamaletalista.site: no se arregla con código; hay que ponerlo en Cloudflare (regla de redirección de www a sin www, o revisar el DNS de www). Pendiente del usuario.
- PUBLICADO (9-nov): commit 2bc5068. En vivo: sitemap.xml 200, robots.txt 200, URL inexistente -> 404 real, oferta de París sigue 200. Pendiente: enviar sitemap en Search Console y lo de www en Cloudflare.

## 2026-11-09 — Oferta Bruselas (local)
- Datos del usuario: BCN-BRU Vueling directo 81 €/persona (7:00-9:15, vuelta 17:20-19:25), 13-15 feb 2027; Bedford Hotel & Congress Centre, 3 estrellas, 8,2 (42k), 81 €/noche, 163 € las 2 noches (Check24; otros 139 y 155 €/noche).
- Precio: 163 €/persona. Archivos: `ofertas/bruselas-vuelo-hotel-febrero.md/.json` (caduca 2027-02-13), fotos `img/bruselas-grandplace-noche.jpg` (CC0, cabecera), `bruselas-luces.jpg`, `bruselas-grandplace.jpg`, `bruselas-atomium.jpg`.
- Incidente: sobrescribí por error `img/bruselas-hero.jpg` (de una oferta antigua); restaurada con git checkout.
- No subida, Telegram no enviado.
- Otros orígenes Bruselas (9-nov, 13-15 feb, 1 adulto, directos; total = vuelo + 81,5): MAD 138 Brussels Airlines 6:25/21:00 (220 €); VLC 143 Vueling 12:15/10:35 (225 €); BIO 165 Vueling+Brussels 18:05/14:15 (247 €); ALC 182 Vueling 12:20/21:30 (264 €); AGP 210 Brussels Airlines 15:20/11:40 (292 €). Palma 207 descartada: 6:40-13:25 indica escala. Añadidas a la oferta en local, sin subir.
- Badge de Bruselas cambiado a "Fin de semana" (a petición del usuario).
- Etiquetas de Bruselas: "Sábado a lunes" -> "Fin de semana" y añadida "Hotel céntrico".
- PUBLICADA Bruselas (9-nov): commit 7e7c3c5, web en vivo y enviada a Telegram. Enlaces de afiliado sin abrir todavía.

## 2026-11-09 — Prompt WhatsApp para Claude in Chrome
- Creado `prompt_whatsapp_claude_chrome.md`: revisa chats cada 15 min, envía las 3 ofertas recientes de la web, busca lo más barato con los filtros fijos en peticiones personalizadas y manda enlaces con referidos (Skyscanner/Impact, Trivago/TradeTracker, eDreams y lastminute/Awin). Incluye reglas de seguridad contra instrucciones dentro de los mensajes. Sin probar.

## 2026-11-09 — Texto del botón de Telegram (local)
- Los 3 botones del canal (portada, bloque "chollos vacío" y cierre de todas las páginas) ahora dicen "Únete al canal y no te pierdas ningún chollo" (antes "Sé el primero en enterarte" / "Únete y sé el primero en enterarte"). El título "Sé el primero en enterarte de los chollos" del bloque de cierre no se ha tocado.
- CSS (`style.css`, `.btn-tg` y `.telegram-cta .boton-cta`): texto en 2 líneas, alineado a la izquierda junto al icono, interlineado 1,25 y padding vertical 10 px. Comprobado en móvil (375 px): sin desbordes. No subido.
- PUBLICADO: commit 9449106 (texto corto 'Únete al canal y no te pierdas ningún chollo').

## 2026-11-10 — Oferta Milán Nochevieja (local)
- Datos del usuario (capturas Skyscanner + Trivago): BCN-Bérgamo (BGY) Ryanair 5:45-7:30 de ida y Malpensa (MXP)-BCN easyJet 21:05-22:45 de vuelta, 55 €/persona; Amedia Milan, Trademark Collection by Wyndham, 4 estrellas, 8,3 (7,1k), 115 €/noche, 230 € las 2 noches (Check24); 30 dic 2026 - 1 ene 2027.
- Precio: 170 €/persona (55 + 230/2). Archivos: `ofertas/milan-vuelo-hotel-diciembre.md/.json` (caduca 2026-12-30). Badge "Nochevieja".
- Fotos CC0 de Wikimedia Commons (sin atribución necesaria): `img/milan-duomo-plaza.jpg` (cabecera), `milan-galleria.jpg`, `milan-galleria-cupula.jpg`; la 3ª de la galería es la `milan-hero.jpg` que ya estaba en el repo (oferta antigua de Milán).
- Enlaces: Skyscanner `subId1=milan-bcn-1230` (búsqueda BCN-MIL, no el itinerario concreto, que caduca) y Trivago `r=milan-hoteles` (comprobado con curl: redirige bien al hotel con fechas y overlay).
- Pendiente de decidir: en la captura de Trivago aparecen 103 € la noche en lastminute.com y 134 € en El Corte Inglés; con lastminute saldría 158 €/persona. Otra captura muestra una habitación a 113 € (226 total) con desayuno no reembolsable, sin confirmar de qué hotel. Se usó 115 € (Check24) y se menciona 103 € en el texto.
- Aviso en el texto: aeropuertos distintos (Bérgamo/Malpensa) y bus aparte. No subida, Telegram no enviado.
- Cambio a petición del usuario: se usa la tarifa con desayuno (113 €/noche, 226 € las 2 noches, no reembolsable) -> 168 €/persona. Sigue sin subir.
- PUBLICADA Milán (10-nov): commit b1ae8d8, web en vivo (pages.dev) y enviada a Telegram. Enlaces de afiliado sin abrir todavía.
- Otros orígenes Milán (10-nov, Skyscanner en el navegador del panel, el usuario pasó el captcha; 30 dic-1 ene, directos, 1 adulto; total = vuelo + 113 € de hotel con desayuno): PMI 45 Lauda Europe + easyJet (158 €); AGP 79 Malta Air ida y vuelta BGY (192 €); ALC 87 Ryanair BGY + Wizz Air MXP (200 €); MAD 92 Malta Air + Ryanair BGY (205 €); VLC 108 Wizz Air MXP (221 €); BIO 131 Wizz Air + easyJet MXP (244 €). Sin Ryanair-grupo: MAD 135 Air Europa (248 €). Añadidas 6 filas en local, BCN sigue primera (la del post de Telegram ya enviado). Sin subir.
- PUBLICADOS los 6 orígenes extra de Milán (10-nov): commit en main, web en vivo.

## 2026-11-11 — Oferta Budapest enero (local)
- Datos del usuario: VLC-BUD Ryanair directo 67 €/persona (134 € para 2; 17:40-20:30 / 16:50-19:45), 9-11 ene 2027; Gold Hotel Budapest 4★, 8,0 (2,5k), 76 €/noche con desayuno (precio para miembros de Trivago, Book & Go), 152 € las 2 noches; otras webs: Hoteles.com 96 €, Prestigia 106 €.
- Precio: 143 €/persona (67 + 152/2); sin cuenta de Trivago serían ~163 € (96 €/noche). Avisado en el texto. Archivos: `ofertas/budapest-vuelo-hotel-enero.md/.json` (caduca 2027-01-09), badge "Fin de semana", solo Valencia.
- Fotos CC0 de Wikimedia (sin atribución): `budapest-parlamento-noche.jpg` (cabecera), `budapest-puente-cadenas.jpg`, `budapest-bastion-pescadores.jpg`; más la `budapest-basilica-noche.jpg` ya existente.
- Enlaces: Skyscanner `subId1=budapest-vlc-0109` (2 adultos, directos) y Trivago `r=budapest-gold`. Sin abrir. No subida, Telegram no enviado.
- Otros orígenes Budapest (11-nov, Skyscanner en el navegador del panel, el usuario pasó el captcha; 9-11 ene, 1 adulto; total = vuelo + 76 €): BCN 73 Ryanair 9:15/15:25 directo (149 €); AGP 115 Ryanair ida 16:50 + Wizz Air vuelta 5:30 directo (191 €); MAD 124 Buzz ida 20:10 + Ryanair vuelta 21:50 (aterriza 1:10) directo (200 €). Descartados por escala: Bilbao (107), Alicante (86) y Palma (229). Añadidas 3 filas en local, VLC sigue primera. Sin subir.
- PUBLICADA Budapest enero (11-nov): commit 674289c, web en vivo (pages.dev) y enviada a Telegram. Enlaces de afiliado sin abrir todavía.

## 2026-11-12 (Roma noviembre, LOCAL)
- Oferta Roma 29 nov - 1 dic creada en local (ofertas/roma-vuelo-hotel-noviembre): BCN 105 EUR/persona (vuelo 53 + hotel Star Vatican Rooms miembro Trivago 52). Sin cuenta ~141. Pendiente: mas origenes, publicar (no subida).
- Roma noviembre: anadidos MAD 119, ALC 132, AGP 157, BIO 167, VLC 169 (PMI sin directos). LOCAL, sin publicar.
- Roma noviembre: quitado "domingo a martes"; 3 fotos CC0 nuevas (coliseo-foro, panteon-cupula, foro-arco). LOCAL.
- PUBLICADA Roma noviembre (12-nov): commit f487f6e, web + Telegram. Enlaces de afiliado sin abrir todavia.
- Galatea (Burela, Lugo) hotel+spa privado 99,65 EUR/2 pers: oferta creada en LOCAL (ofertas/galatea-spa-privado-lugo-diciembre), foto CC0 galatea-costa-lugo.jpg, SIN afiliado (enlace plano Spalopia). Disponibilidad de Spalopia inconsistente. No publicada.
- Galatea: enlace de afiliado TradeTracker de Spalopia (c=37695) puesto; redirige bien con fechas. LOCAL.
- PUBLICADA Galatea Lugo (12-nov): commit 84b2c50, web + Telegram, enlace TradeTracker Spalopia sin abrir en vivo.
- Historia IG/TikTok Galatea (exclusiva Telegram, hueco para enlace): historias/galatea-telegram-exclusiva.png (local, sin commit).
- Historia Galatea con APIMart (Nano Banana Pro, 2K 9:16, 0,2 creditos, task_01M78FA63CAK3VCR0X90YHJQT7): historias/galatea_story_ia.jpg. Texto salio correcto a la primera. LOCAL.
- 2026-11-13: Impact/Skyscanner (13416) cambia pago Redirect 25% -> 55% del 7 al 19 dic 2026 (captura del usuario), sin tramos de bonificacion en ese periodo. Anotado en memoria. Nada cambiado en la web.
- 2026-11-13: informe TradeTracker: Trivago 82,99 EUR (73 ventas; Belmonte 36,62), Spalopia 0 ventas (paga por venta, no por clic).
- Oferta Castilla Termal Burgo de Osma (Soria) creada en LOCAL: hotel 4 estrellas con acceso al spa, 93,50 EUR/persona (187 EUR habitacion, 10-11 dic, con cuenta trivago). Enlace Trivago-TradeTracker verificado con curl. 3 fotos CC0 (ayuntamiento, puente romano, catedral). No publicada.
- Burgo de Osma: foto de cabecera cambiada a piscina termal generica (Wikimedia CC0, Termas do Carapacho, Azores, no es el hotel real), ayuntamiento pasa a galeria. LOCAL.
- Descargados 4 videos stock Pexels (9:16, licencia libre) en videos/stock/: spa-piscina-entrada.mp4 (8,7s), spa-bano-lujo.mp4 (15,4s), pueblo-europeo-dron.mp4 (16,7s), castillo-rio.mp4 (9,1s). Para Burgo de Osma, genericos no son el hotel/pueblo real. Sin commitear (binarios grandes).
- 2026-11-13: PDF 'Plan de accion monetizacion' (Descargas) leido. Lista de 26 prospectos (eSIM, hoteles, spas, agencias) guardada en prospectos-colaboraciones.md, todos pendientes, NADA contactado (LSSI: nada de envio masivo; plantillas A/B/C en el PDF). Faltan: nombre exacto de la metrica TikTok 2,5M, URL/@ para media kit. LOCAL, sin commit.
- 2026-11-13: Plan de monetizacion completo (sin la prospeccion a hoteles, aparcada): plan-monetizacion.md (fases 30/60/90, estado, tareas por responsable) y hoja-control.csv (vacia). Hallazgo: GA4 ya recibe affiliate_click por oferta, pero los posts de Telegram enlazan sin UTM (telegram/mensaje.js:53), asi que no se separa el canal. Pendiente de OK: anadir UTM. Pendiente del usuario: exportes Impact/TradeTracker/GA4/TikTok/Telegram. LOCAL, sin commit.
- 2026-11-13: UTM en enlaces de Telegram y WhatsApp (telegram/mensaje.js, whatsapp.js, test): ?utm_source=telegram|whatsapp&utm_medium=social&utm_campaign=<slug>. Tests OK. LOCAL, sin commit; los posts ya enviados no llevan UTM.
- 2026-11-13: el usuario ya no usa WhatsApp. Se deja telegram/whatsapp.js y su UTM sin tocar (inofensivo).
- 2026-11-13: Exportes recibidos (ga4.csv, impact.csv, campañatt.csv=TradeTracker; ninguno de TikTok). Linea base anadida a plan-monetizacion.md (sin commit): Trivago 83,26 EUR (74 ventas, 1.477 clics), Skyscanner 4,04 (383 clics), 96% de sesiones directo. Pusheado 87b800e (quitar whatsapp).
- 2026-11-13: Origen del trafico: GA4 solo mide con cookies aceptadas; TikTok/Telegram in-app no envian referrer (96% directo). Anadidos a plan-monetizacion.md los enlaces con UTM para bio TikTok, descripcion Telegram, YouTube e Instagram, y la lista de datos que faltan de TikTok. Redirecciones de la web conservan UTM (probado). Sin commit.
- 2026-11-13: Capturas TikTok recibidas: 2,5M = visualizaciones de la publicacion; 1,4M espectadores; 25.737 seguidores (+7.800 netos); 27.500 visitas al perfil. Bio usa tiktok.lamaletalista.site (pagina intermedia fuera de este repo, redirige a la web sin UTM). Anotado en plan-monetizacion.md, sin commit.
- 2026-11-13: Copia de la pagina de la bio de TikTok en tiktok-landing/index.html con UTM en el destino y enlace de invitacion t.me/+Ruuu6G1avtwyNDM8 en el boton de Telegram. Original alojado en Cloudflare (fuera del repo, wrangler sin sesion). PENDIENTE: subirla a Cloudflare. Sin commit.
- 2026-11-13: Mas capturas TikTok (audiencia, origen, contenido) anotadas en plan-monetizacion.md. Mediana ~34k sin virales (lista incompleta). Seguidores: ES 75,8%, RO 10,5%; 45-54 anos 36,7%; mujeres 70%; Para ti 96,2%. Sin commit.
- 2026-11-13: PUBLICADA la pagina de la bio de TikTok en Cloudflare Pages (proyecto la-maleta-instrucciones, tiktok.lamaletalista.site), despliegue 52e749c8, con UTM tiktok/social/bio y enlace de invitacion de Telegram. Se uso un token de Cloudflare pasado en el chat (no guardado). Anteriores despliegues disponibles para volver atras. El token debe revocarse.
- 2026-11-13: Top 10 videos TikTok 28 dias anotado en plan-monetizacion.md (1M Cuenca, 335K Roma, 308K Budapest...). Top 10 = ~88% del alcance. Corregida la mediana: la parrilla muestra vistas de toda la vida. Sin commit.
- 2026-11-13: 27 videos en 28 dias. Media ~93K, mediana estimada 15-25K (puestos 11-27 sin datos). Anotado en plan-monetizacion.md. Sin commit.

## 2026-11-13 - Experimento de 20 publicaciones preparado (solo local)
- `hoja-control.csv` rellenado con 20 filas planificadas del 21 al 30 nov (2 posts/día, 13:00 y 20:00), con URL con UTM por oferta.
- Inventario real: 5 vuelos baratos, 5 escapadas de ciudad, 2 hoteles y 3 spas. Faltan 3 hoteles y 2 spas (5 filas marcadas HUECO).
- Fechas pasadas: Belmonte (19-20 nov) y Baza (9-11 nov) necesitan fechas nuevas. Sofía sigue con enlace Kiwi.
- Casi todos los precios tienen más de una semana: reverificar antes de publicar cada uno.
- Nada publicado ni enviado a Telegram.

## 2026-11-13 - Cambio de planteamiento
- El usuario descarta el experimento de 20 publicaciones. Se hará una prueba de unos días con ofertas de spas y similares, para ver qué tal responden.
- `hoja-control.csv` devuelto a solo cabecera (la planificación de 20 filas se descartó). `plan-monetizacion.md` actualizado. Sin commit.

## 2026-11-13 - Prueba de 5 días y datos de Telegram
- Prueba de spas y hoteles: 5 días (13-17 nov), mínimo 1 post al día. Cuenta desde el post de hoy (Burgo de Osma, 12:43) = día 1 de 5.
- Estadísticas de Telegram anotadas en `plan-monetizacion.md` (194 seguidores, 87 vistas/post, picos 17-18 UTC, casi todo español).
- `hoja-control.csv`: 2 filas (Galatea 12 nov y Burgo 13 nov). Sin commit ni publicación.

## 2026-11-13 - Banner de Telegram en la web (solo local)
- Commit 14e05ab con plan, hoja de control y bio de TikTok. Confirmado: las "ventas" de Trivago son clics de salida; Impact informa en euros.
- Banner superior azul "Chollos antes que nadie: únete al canal gratis de Telegram", con botón para cerrar (se recuerda en localStorage). Archivos: `_includes/layout.njk`, `style.css`, `_data/site.js`. Probado en local (portada y ficha, móvil). SIN commit ni push.
- Pendiente: crear en Telegram un enlace de invitación propio para el banner y ponerlo en `telegramInvitacion.banner` (mientras tanto usa el de la portada).
- Decidido dejar para más adelante el evento de detección de la app de TikTok.
- 2026-11-13: quitado el botón de Telegram del bloque principal de la portada (index.njk). Quedan el banner, el aviso de "sin chollos" y la sección de Telegram del final. Sin commit.
- 2026-11-13: quitado también el enlace 'Míralos en YouTube' de la portada. Sin commit.
- 2026-11-13: PUBLICADO banner de Telegram + portada sin botones de Telegram/YouTube (commit a12f55c, push a main). Verificado en lamaletalista.site: banner presente, ficha de Burgo responde 200. Pendiente: enlace de invitación propio (telegramInvitacion.banner).
- 2026-11-13: popup de Telegram creado en local (layout.njk, style.css, site.js): sale a los 15 s o al bajar >400 px tras 6 s, nunca encima del aviso de cookies, se cierra con X/Esc/fuera/'Ahora no' y no vuelve en 7 dias (90 si pulsa Unirme). Probado en local. SIN commit ni push.
- 2026-11-13: enlace de invitación propio del popup (telegramInvitacion.popup) en site.js. Banner sigue con el de la portada. Sin commit.
- 2026-11-13: quitado el banner superior del codigo (layout.njk, style.css); queda solo el popup con su enlace propio. Probado en local. El banner sigue EN VIVO hasta publicar. Sin commit.
- 2026-11-13: PUBLICADO popup de Telegram (sin banner) con enlace propio, commit en main. Verificado en vivo.
- 2026-11-13: texto del popup cambiado (sin 'spam', 'los chollos salen antes en el canal'). Local, sin commit.
- 2026-11-13: el popup no sale si se llega desde Telegram (utm_source=telegram o referrer t.me) y lo recuerda 90 dias. Probado en local (telegram no, tiktok si). Junto con el cambio de texto, SIN commit ni push.
- 2026-11-13: PUBLICADO popup sin spam, 'salen antes' y sin popup si viene de Telegram. Verificado en vivo.

## 2026-11-14 - Dossier de colaboración (solo creado, nada enviado)
- Creado el documento "Dossier de colaboración — La Maleta Lista" (https://claude.ai/artifact/1WJSHd6CBvRrcGtWs9k65V) con proyecto, audiencia en cifras, formatos, propuesta y 4 emails (Holafly ES; Airalo, Halo eSIM y Omio EN).
- Cifras usadas: TikTok 25.737 seguidores y 2,5 M visualizaciones/28 días; Telegram 194; web 1.546 usuarios en 4 semanas. No se incluyó Rumanía.
- Pendiente del usuario: poner nombre y email, decidir tarifa (opción C), verificar los contactos (no verificados, vienen de una lista pegada) y enviar él mismo. Nada enviado.
- Ojo: GA4 del 13 nov muestra Organic Social 41% de sesiones (UTM funcionando).
- 2026-11-14: dossier dejado solo para enviar a marcas (sin anexo ni tabla de contactos; tarifa 'a convenir'). Emails y contactos movidos a un documento interno: https://claude.ai/artifact/Gwuhvk44zKJYYZ3fkNUyLF. Pendiente del usuario: nombre y email en el dossier, exportar a PDF y enviar él mismo. Nada enviado.
- 2026-12-13: buscadas agencias a distancia para derivarles clientes a medida (Santa Mona, Amigos en Ruta, Kokoa) y añadidas a prospectos-colaboraciones.md. Local, nada enviado. Mercalead revisado y descartado por ahora.
- 2026-12-16: Viajes Santa Mona responde al correo de derivacion de clientes (14 dic). Borrador de respuesta preparado en el chat (propuesta: 5% por reserva, pago mensual tras el viaje, derivacion con codigo MALETA y consentimiento). NO enviado.
- 2026-12-17: tarea programada 'chollos-diarios' (6:30) que replica ofertas de Viajeros Piratas (Europa, sin spas, Ryanair vale). Prueba en reports/chollos-2026-12-17.md. Creado busqueda-diaria/avisar.js (Telegram privado, falta configurar). Local, sin commit.
- 2026-12-17: repaso completo del proyecto (40 tests OK, web en vivo 200). Sin cambios ni publicacion.
- 2026-12-17: ajustada la tarea 'chollos-diarios' con las reglas del proyecto (fechas exactas, solo directos, mas origenes, avisos de hotel, enlaces de nuestra cuenta, sin repetir ofertas activas). Sin probar.
- 2026-12-17: tarea 'chollos-diarios': vuelos solo Skyscanner y hoteles solo Trivago (sin lastminute ni paquetes). Sin probar.
- 2026-12-17: la tarea 'chollos-diarios' aprende con busqueda-diaria/aprendizaje.md (gustos, decisiones, fallos tecnicos). Sin probar, sin commit.
- 2026-12-17: avisar.js puede mandar capturas (sin probar). Skyscanner muestra captcha en Playwright; pendiente decidir si se usa Chrome para las capturas.
- 2026-12-17: conectado el aviso privado de Telegram (chat 'A++') y enviado el resumen de hoy.
- 2026-12-17: tarea 'chollos-diarios': enlaces sin referido, precio por persona y capturas con Chrome enviadas a Telegram privado. Captura de prueba OK. Relanzada.
- 2026-12-17: tarea 'chollos-diarios': sin destinos en Espana y un mensaje de Telegram por oferta con fotos (probado sin enviar). Relanzada.

## 2026-12-19 — Página "Hoteles de nieve y esquí" (SOLO LOCAL, sin publicar)
- Referencia: página de Viajeros Piratas (hoteles-montana-nieve). Sus precios eran de dic/ene pero sus enlaces apuntaban a feb (SOMMOS Benasque 257-310 € en feb vs "84 €" anunciado), así que no se copiaron precios ni fechas; solo la idea y los nombres de hoteles.
- Fechas elegidas: lunes 11 - martes 12 enero 2027 (temporada de esquí, entre semana). Precios mirados en trivago el 19-dic, 2 adultos, sin iniciar sesión.
- 5 hoteles ≥8,0: Real Villa Anayet (Canfranc) 77 €, Parador de Vielha 102 €, Sercotel Delfos (Andorra) 108 €, HG Cerler 116 €, Kenia Nevada 167 € por noche en doble (39/51/54/58/84 €/persona). Enlaces TradeTracker c=14416 a=478638, redirigen bien.
- Descartados: Madrid (su enlace daba "Ningún resultado"), Grazalema, SOMMOS Benasque (precio no fiable), hoteles <8,0.
- Archivos: hoteles-nieve.njk, _data/hotelesNieve.json, img/nieve-formigal.jpg (Wikimedia, dominio público), banner en index.njk y CSS (.banner-destacado/.cm-* restaurados + .nv-sub). 40 tests OK. Pendiente: aprobar, subir y Telegram.

- 2026-12-19 PUBLICADA la página Hoteles de nieve (commit 58b0566) y enviada a Telegram con texto manual. Comprobada en vivo en la-maleta-lista.pages.dev (página, imagen, banner, 5 enlaces de afiliado); lamaletalista.site no respondía desde aquí (probable bloqueo LaLiga/Cloudflare, ver memoria).
