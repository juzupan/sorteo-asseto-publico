# Cambios

Todas las versiones de RaceHub (antes Sorteo Assetto Corsa). La más nueva va arriba.
Las apps de escritorio se actualizan solas desde las Releases del repo público.

<!-- Cómo se escribe: ver "Changelog" en CLAUDE.md. Lo que todavía no sale va en "Sin publicar". -->

## [Sin publicar]

## [3.3.0] - 2027-01-02

### En corto
- Nuevo: campeonatos contra la IA en Un jugador. Calendario sorteado, los mismos rivales en todas las fechas y tabla de puntos.
- Al terminar una carrera suelta, RaceHub te propone otras tres pistas. Tocas una y queda lista, o la cierras y sigues como siempre.
- El safety car ya no te manda detrás de un auto que va atrás de ti.
- Con el safety car, la bandera es amarilla hasta que se vuelve a correr.

### Nuevo
- **Campeonato contra la IA** (Un jugador → Campeonato). Eliges de 2 a 12 fechas, las vueltas, de 1 a 23 rivales, el nivel y tu auto. Las pistas salen de lo que tienes instalado y traen línea para la IA. Los puntos son los de la F1 (25, 18, 15…) y los rivales también suman.
- Si te sales antes de la meta, la fecha no cuenta y la repites. La pista que sigue se puede cambiar. También se corre desde Inicio.
- Queda guardado en esta PC: no se ve en el iPhone y no suma prestigio ni ELO. Cada carrera sí sale en Resultados, aparte, como las demás contra la IA.
- **¿Otra carrera?** Sale al terminar una carrera suelta, contra la IA o con amigos, con tres pistas que le quedan bien a los mismos autos. No sale en campeonatos, retos ni prácticas.

### Arreglos
- **Safety car virtual.** Los primeros 6 segundos son solo para bajar la velocidad: a quien pases mientras frena no le debes el lugar. Después solo te pide seguir a quien va adelante y cerca, y devolver el lugar a quien acabas de pasar. En el servidor es igual.
- La IA ya no frena de golpe: baja la velocidad poco a poco. Y si le debes el lugar a un auto, ese auto sí te pasa.
- La bandera del juego se pone en amarillo mientras dura el safety car y en verde al terminar.
- Abrir RaceHub directo en Manejar ya no borra la pista y el auto que tenías.

### Interno
- Las pruebas del comentarista ya no fallan al azar en máquinas lentas: su reloj adelantado espera a que abra cada audio.

## [3.2.0] - 2027-01-01

### En corto
- Nuevo safety car: si alguien queda parado en la pista o se retira, todos bajan la velocidad y hacen fila.
- En el servidor es un auto de verdad: sale de boxes, va al frente y regresa. Sirve entre ustedes, con IA o con los dos.
- En Un jugador es virtual: la IA baja la velocidad y se junta, sin un auto al frente.
- Viene apagado. Se prende en Carrera → Duración y en las opciones de Un jugador.

### Nuevo
- **Safety car en el servidor.** Lo maneja la PC que levanta la carrera; el otro no instala nada. Sale si alguien queda parado unos 6 segundos o si un auto de la IA se retira: nunca en la primera vuelta, ni con menos de 3 vueltas por correr, y máximo dos veces por carrera. Termina con bandera verde al pasar el primero por la meta.
- **También a mano.** En carrera, la barra de abajo tiene «Sacar el safety car» y «Terminar el safety car».
- **Avisos.** El juego dice qué hacer por el chat y, si tienes la app de RaceHub dentro del juego, también en grande en la pantalla. Si rebasas, te pide devolver el lugar; no hay castigo.
- **Safety car virtual contra la IA.** Necesita la app de RaceHub dentro del juego.
- Va en carreras de 5 vueltas o más, sueltas y de campeonato. En los retos no. El safety car no sale en la tabla ni en el resultado.

### Interno
- `racehub/parrilla/sc.rs` decide cuándo sale y cuándo se va; `safety()` en `RaceHub.lua` es el virtual.

## [3.1.0] - 2026-12-31

### En corto
- Ahora son dos comentaristas, y platican entre ellos cuando la carrera está tranquila.
- Cuentan curiosidades del circuito donde corres y de los pilotos que van en la pista.
- También opinan de lo que acaba de pasar, y si hay algo importante, dejan la plática y lo cuentan.
- Si prefieres solo la narración, se apaga en Configuración → Comentarista de carrera → Más opciones.

### Nuevo
- **Dos comentaristas que conversan.** Uno narra y el otro opina, cada quien con su voz. Hablan de 58 circuitos, de los 52 pilotos de la IA, de ustedes dos y de carreras en general. Los datos de circuitos y pilotos se revisaron con Wikipedia.
- **No se repiten.** RaceHub recuerda qué pláticas ya oíste y escoge primero las nuevas, también de una carrera a otra.
- **La carrera va primero.** No platican en la largada, en la última vuelta, después de un golpe ni cuando alguno de ustedes va peleando de cerca. En «Poco» solo se cuenta lo importante, sin plática; en «Medio» platican de vez en cuando.
- Todo viene grabado en el instalador, así que nadie necesita instalar nada más.

### Interno
- `assets/voz/charlas.json` (conversaciones) y `charlas-voz.json` (audios). La segunda voz es la misma del comentarista, más grave (`SEGUNDO` en `relator-graba.mjs`). El grabador ahora revisa que se oiga el principio de cada frase.

## [3.0.1] - 2026-12-31

### En corto
- El trazado de las pistas ahora se ve nítido, también en pantalla completa.
- Se dibuja con la información de cada pista instalada en tu PC.

### Arreglos
- **Siluetas de las pistas.** Se veían borrosas en grande. Ahora RaceHub las dibuja como líneas, a cualquier tamaño. Si una pista no trae los datos para dibujarla (sin línea de la IA), queda la imagen de antes.

## [3.0.0] - 2026-12-31

### En corto
- RaceHub se ve y se usa como el menú de un juego de carreras: tu auto y la pista que sigue, a pantalla completa.
- Cinco secciones, siempre a la vista: Multijugador, Un jugador, Estadísticas, Mi perfil y Configuración.
- Multijugador junta quién está, los servidores arriba y todas las formas de correr juntos.
- Un jugador se arma en cuatro pasos: sesión, pista, auto y condiciones.
- Con el teclado: Esc regresa al menú, Alt + 1 a 5 abre cada sección y F11 pone pantalla completa.

### Nuevo
- **Inicio.** La siguiente carrera a pantalla completa, con la foto de cada auto y el trazado. Arriba cambias entre la fecha del campeonato, el sorteo y la revancha.
- **Sala de Multijugador.** Servidores arriba con su pista y sus autos, qué hace tu amigo, campeonato, sorteo, revancha, práctica juntos y servidores de liga.
- **Mi perfil.** Tus carreras, victorias, vueltas, récords, licencia, ELO, los autos que más usas y tus últimas carreras.
- **Cara a cara.** El marcador en grande al abrir Resultados.
- **La salida.** Mientras se abre Assetto Corsa ves la pista y tu auto, con las cinco luces.
- **Pantallas grandes.** En 1440p y 4K la interfaz crece sola. La ventana abre maximizada.

### Cambios
- Un jugador (antes Manejar) enseña tu evento al lado mientras lo armas. Pistas y autos se eligen con su imagen.
- Configuración va por categorías: gráficos y ayudas, controles, sonido, ingeniero, avisos y RaceHub.
- Los servidores de liga pasaron de Carrera a la sala de Multijugador. Pistas y Autos están en Mi perfil, y Contenido en Configuración.
- La app de Windows ahora siempre es oscura. El iPhone y la página de resultados no cambian.

## [2.7.1] - 2026-12-31

### En corto
- El comentarista ahora dice frases largas y completas, como en una transmisión de verdad. Ya no se oyen pedacitos pegados.
- Los nombres de ustedes van dentro de la frase: «GeorgeLBS ataca con todo y Juzupan defiende su lugar».
- El comentarista ya no se corta. Si habla al mismo tiempo que el ingeniero, uno baja y el otro sube, y tú escoges a quién quieres oír más.

### Nuevo
- **Si hablan los dos a la vez** (Configuración → Volumen): escoge si se oye más el ingeniero, el comentarista o los dos igual. Cuando uno termina, el volumen vuelve solo a lo normal.

### Cambios
- **Frases del comentarista**: todas son nuevas y se grabaron de corrido, con el nombre y el puesto adentro. Antes cada comentario juntaba de tres a cinco audios.
- **Pilotos de la IA**: dice su nombre cuando toman la punta, ganan, marcan la vuelta rápida o van primeros. En lo demás habla del puesto o de la pelea.
- **Menos repetición**: no dice la misma frase dos veces en minuto y medio.

### Arreglos
- El comentarista se interrumpía a media palabra cuando pasaba algo más importante. Ahora termina la frase y luego lo cuenta, si sigue siendo cierto.
- El ingeniero tapaba al comentarista. Ahora, lo que no urge espera a que termine la frase; lo urgente se dice en el momento y el comentarista baja sin cortarse.
- En modo coach, el comentarista no empieza a hablar si el próximo aviso de frenada está por llegar.

## [2.7.0] - 2026-12-31

### En corto
- Quien se retira o vuelve a boxes ya no aparece adelantando a todos en RaceHub: se queda con lo que de verdad corrió.
- Al salir de boxes, cada quien sigue en su vuelta, no en la del primero.
- Contra la IA, los rivales corren menos agresivos, para que no se golpeen tanto y lleguen más al final.
- A la IA se le puede dañar el auto: de fábrica, al 5 % de la parrilla en promedio. Unas carreras más, otras a nadie. Tú eliges cuánto.
- Al terminar una carrera contra la IA, RaceHub te dice quién no terminó y por qué.

### Nuevo
- **Fallas y retiros de la IA.** Se elige en «Llenar con IA» y en Manejar → Carrera contra la IA: nunca, pocas (5 %, de fábrica), más (10 %) o muchas (20 %). Es un promedio: cada carrera se sortea y puede tocarle a varios o a ninguno. Dos de cada tres se retiran; el otro sigue, más lento. En tu servidor, el que se retira se orilla, se detiene y se va a su box. En Manejar necesita la app de RaceHub dentro del juego y una versión de CSP que lo permita; si no, la carrera sigue normal.
- **Por qué se retiró cada auto.** En «Tu última sesión» de Manejar sale quién no terminó y cómo venía: sin gasolina, con el motor roto, después de un golpe o sin causa a la vista. Necesita la app de RaceHub dentro del juego («Ponerlo en el juego»).

### Cambios
- **Agresividad de la IA en Manejar.** Desde la 2.3.0 cada piloto llevaba la suya, hasta 98 de 100. Ahora va de 30 a 50, y 50 es lo que llevaban todos antes. Cada quien conserva su estilo. Los autos de IA de tu servidor no cambian: esos los maneja RaceHub.

### Arreglos
- **Saltos a boxes.** Cuando el juego lleva un auto a su box, lo pone casi en la meta y eso contaba como pista recorrida. Pasaba en la carrera en vivo, las distancias, el ingeniero y el comentarista.
- **La vuelta al salir de boxes.** Pasar por la meta al salir ya no suma una vuelta que el servidor no contó.
- **Resultado contra la IA.** El orden final ahora sale de las vueltas de cada auto. Antes, uno retirado podía quedar en los primeros lugares.

## [2.6.1] - 2026-12-30

### En corto
- El comentarista tiene la voz grabada de nuevo, con otras tomas en todas las frases y nombres.
- Ya no hay nada que grabar ni conectar: prendes el comentarista y habla.
- El volumen del juego, del ingeniero y del comentarista, juntos en Configuración, y con perillas o botones mientras manejas.

### Nuevo
- **Volumen** (Configuración, solo Windows): una barra para el juego, otra para el ingeniero y otra para el comentarista. Las voces cambian al instante. El del juego también, si tienes RaceHub puesto en el juego; si no, la próxima vez que lo abras.
- **Volumen con perillas**: en Volante, pedales y botones hay un grupo «Volumen» para subir y bajar cada uno con un botón o una tecla, también mientras manejas. Sirve con aparatos como la Razer Stream Controller: en su programa, haz que cada perilla mande una tecla al girar a cada lado.

### Cambios
- **Voz del comentarista**: se grabaron otra vez todas las frases, los pilotos de la IA y los nombres de ustedes. De varias tomas quedó la que mejor se entiende y, en los momentos importantes, la que suena con más energía.
- **Sin Voicebox**: se quitó la opción de grabar tu propia voz. Todos oyen la misma, que viene con RaceHub.
- **Nombres**: de cada quien dice el de su cuenta o el del juego, el que esté grabado.

## [2.6.0] - 2026-12-30

### En corto
- Comentarista de carrera: narra en vivo adelantamientos, batallas, choques y el final, como en la tele.
- Tú escoges cuánto habla: poco, medio o mucho. Viene apagado; se prende en Configuración.
- Ya trae su voz: no hay que grabar ni instalar nada. Si quieres otra, la grabas con Voicebox, un programa aparte.
- Puedes callarlo o activarlo con un botón del volante.

### Nuevo
- **Comentarista de carrera** (Configuración, solo Windows). Cuenta la largada, los cambios de posición, las persecuciones, las vueltas rápidas, las paradas, los trompos, los golpes y la llegada. Solo dice lo que pasó de verdad, y si algo ya no es noticia, se lo salta.
- **Cuánto habla**: con «Poco» solo cuenta lo grande; con «Medio» también las batallas; con «Mucho» sigue toda la carrera y repasa cómo van.
- **La voz de RaceHub** ya viene grabada, con todas las frases, los nombres de los pilotos de la IA y los de ustedes.
- **Tu voz**: si prefieres otra, escoge una de las que tengas en Voicebox y toca «Grabar la voz». Puede tardar media hora o más, la puedes detener y seguir después. Para correr ya no hace falta Voicebox. Lo que grabes tú se queda en tu PC.
- **Con el ingeniero**: si los dos quieren hablar, primero va el ingeniero.
- **Nombres**: dice los de ustedes y los de los pilotos de la IA. Si cambias cómo se dice uno, hay que grabarlo con una voz de tu Voicebox. Si uno suena raro, escribe cómo se pronuncia en «Más opciones».
- **Botón del volante** «Callar o activar» para el comentarista, en Volante, pedales y botones.

### Interno
- `src/relator.js` (motor), `src/cabina.js` (audio), `racehub/relator.rs` (Voicebox) y `assets/voz/relator.json` (frases). La app del juego manda además vueltas, boxes, trompos y golpes. La voz que trae se graba con `scripts/relator-graba.mjs`. Todo explicado en `docs/COMENTARISTA.md`.

## [2.5.1] - 2026-12-30

### En corto
- Los récords ya no salen con el auto del otro: cada carrera guarda el auto con el que de verdad corrió cada quien.
- Las carreras que ya tenías con el auto equivocado se corrigen solas al abrir la app, si hay con qué comprobarlo.
- Una corrección hecha en una PC ahora también llega a las demás y al iPhone.

### Arreglos
- **Auto equivocado en un récord.** Si alguien salía del servidor y volvía a entrar en otro auto, la carrera podía quedar con el auto que no era, con esa persona repetida o con vueltas de más. Ahora cada quien sale una sola vez, con el auto en el que dio sus vueltas.
- **Lo que grabó tu PC sirve de prueba.** Si los tiempos de vuelta de tu grabación son los mismos de la carrera, ese es tu auto, aunque el resultado diga otro.
- **Mejor vuelta ajena.** La mejor vuelta de cada quien tiene que ser una de las suyas. Si no lo es, vale su mejor vuelta sin cortes.
- **Correcciones que se perdían.** Si fallaba internet al corregir una carrera ya guardada, no se volvía a intentar.
- **Récords y momentos al día.** Se vuelven a calcular cuando se corrige una carrera, no solo cuando llega una nueva.

## [2.5.0] - 2026-12-30

### En corto
- Preparación para lo que viene: lo que ya usas sigue igual y no tienes que cambiar nada.
- La voz del ingeniero de carrera se carga una sola vez aunque la pidas mientras todavía está cargando.

### Arreglos
- **Voz del ingeniero.** Si tocabas la voz varias veces al abrir la app, los audios se leían de nuevo cada vez y ocupaban memoria de más.

### Interno
- Preparación del ingeniero de carrera para lo que viene, con pruebas nuevas en una pista simulada.

## [2.4.0] - 2026-12-30

### En corto
- Todas las tablas se ordenan: toca el título de una columna para ir de la A a la Z o de menor a mayor, y otra vez para el revés.
- Funciona en Windows, en la página de resultados y en el iPhone.
- «Récords por auto y pista» ya enseña todos los récords, no solo los primeros 60.
- Ya no salen vueltas de 16666:39.999: era como el juego anota que alguien no completó ninguna vuelta.

### Nuevo
- **Tablas ordenables.** Un toque en el título ordena de menor a mayor, el segundo de mayor a menor y el tercero la deja como venía. La flecha dice cuál manda. Los tiempos, fechas, puntos y porcentajes se ordenan por su valor; lo que no tiene dato («–») queda siempre al final, igual que las filas de total.
- El orden se queda puesto aunque la pantalla se actualice, hasta que cierres la app.
- En el teléfono, donde las tablas salen como tarjetas o lista (también los récords del iPhone), hay un selector «Ordenar por» con su flecha.
- «Consistencia y números» no se ordena: cada fila es un dato distinto (porcentajes, segundos, carreras) y mezclarlos no diría nada.

### Arreglos
- **Vueltas de 16666:39.999.** Assetto Corsa escribe ese número cuando un piloto no completó ninguna vuelta. Ahora se toma como «sin tiempo», también en las carreras que ya estaban guardadas.
- **Récords incompletos.** La lista se cortaba en 60.

## [2.3.0] - 2026-12-29

### En corto
- Cada piloto de IA maneja según su nombre: Verstappen es más rápido que Lawson, Prost casi no falla y Senna ataca.
- Fin de semana: al terminar la práctica, RaceHub pasa solo a la clasificación, sin tener que salirse.
- En práctica y clasificación, los autos de IA dan sus vueltas a fondo, no se pelean entre ellos y se apartan cuando vienes más rápido.
- Si se salen todos de la clasificación, empieza de nuevo cuando vuelve el primero.

### Nuevo
- **Cada piloto de IA con su estilo.** Los 52 nombres tienen tres niveles de 0 a 100: ritmo, regularidad y qué tanto atacan. El ritmo dice quién es más rápido, la regularidad cuánto cambian sus vueltas y qué tan seguido se equivocan, y el ataque cuánto esperan para rebasar y qué tan cerca siguen al de adelante.
- Vale en «Llenar con IA» y en Manejar. El nivel que eliges sigue mandando en qué tan rápida es la parrilla entera. En «Ver la parrilla» sale el ritmo de cada uno y cómo maneja.
- Los niveles son a criterio nuestro, no salen de una estadística oficial.

### Arreglos
- **De la práctica a la clasificación.** Era el único cambio de sesión que se dejaba en manos del servidor de Assetto Corsa. Ahora lo ordena RaceHub, igual que el paso a la carrera. También si se acaba el tiempo de la clasificación y a alguien le faltan vueltas.
- **La IA en la clasificación.** Corría como si fuera la carrera. Ahora da la vuelta de salida tranquila, en las que cuentan va a fondo y, si alcanza a otro que va parecido, le deja espacio en vez de pelearle el lugar.
- **La IA te deja pasar.** En práctica y clasificación, si vienes más rápido se hace a un lado y ahí se queda hasta que pases. Antes regresaba a la línea en cuanto levantabas el pie, y parecía que defendía.
- **Todos con tiempo.** La clasificación con IA tiene más minutos de margen y espera a que cada auto de IA dé al menos dos vueltas (o una, si la clasificación es de una). Si terminan antes, la carrera empieza antes, como siempre.

### Interno
- El registro del servidor dice, al terminar la clasificación, cuántos autos de IA marcaron tiempo.

## [2.2.0] - 2026-12-29

### En corto

- Los pilotos de IA ahora llevan la bandera de su país junto al nombre.
- La ves en la parrilla, en los resultados, en Manejar y en el iPhone, también en carreras que ya tenías.

### Nuevo

- **Banderas de los pilotos de IA**: los 52 nombres de la F1 llevan la de su nacionalidad, de 18 países. Salen en la parrilla de «Llenar con IA», en el resultado de la carrera, en Resultados, en Manejar y en el iPhone. También en las carreras que ya tenías guardadas.
- Al juego también se le dice el país de cada uno, en Manejar y en el servidor. Si el juego o tus apps enseñan la nacionalidad, usan esa.

## [2.1.0] - 2026-12-29

### En corto

- Fin de semana completo: prácticas libres, clasificación corta y carrera, todo seguido y sin volver a entrar.
- Tú eliges cuántas prácticas, de cuántos minutos y cuántas vueltas de clasificación: 3 como máximo.
- Funciona con tu amigo, con autos de IA en el servidor y contra la IA en Manejar.
- Los autos de IA ahora también practican y clasifican.
- Parada en boxes obligatoria en las carreras de más de 5 vueltas. Se puede quitar.
- Corregido: ya no entran los dos con el mismo auto.

### Nuevo

- **Fin de semana en Carrera** (junto a Duración): de 0 a 4 prácticas de 5 a 60 minutos, clasificación de 1 a 3 vueltas y la carrera. Te enseña cada sesión con sus minutos y el total. Viene apagado.
- **Clasificación con tope de vueltas**: la vuelta de salida no cuenta. RaceHub avisa por el chat cuántas te quedan y, cuando todos dieron las suyas, sigue la carrera sin esperar el reloj. Si tienes la app de RaceHub en el juego (se pone en Ingeniero de setup), al completarlas te regresa a boxes. Si no la tienes, RaceHub te avisa, pero no te lo impide.
- **En qué van**: la barra de abajo dice la sesión, los minutos que quedan y las vueltas de cada quien. Quien tiene el servidor puede pasar a la siguiente desde ahí.
- **El reloj espera**: la primera práctica empieza de nuevo cuando alguien termina de cargar, para no perder esos minutos.
- **Autos de IA en práctica y clasificación**: salen de boxes de uno en uno cuando no viene nadie, dan sus vueltas y regresan. La parrilla sale de los tiempos.
- **Fin de semana en Manejar**: lo mismo en «Carrera contra la IA», sin servidor.
- **Parada en boxes obligatoria**: en carreras de más de 5 vueltas hay que detenerse una vez en un box, después de la primera vuelta. Quien termina sin parar queda detrás de los que sí pararon. Viene prendida y se quita en Duración (Carrera) o en las opciones de Manejar. No aplica en fechas del campeonato ni en retos.
- **En tu servidor**: RaceHub lo avisa por el chat al largar, cuando cumples y cuando quedan 2 vueltas. Los autos de IA también paran, cada uno en su vuelta. Si la pista no trae el camino de los boxes para la IA, esa carrera va sin parada y te lo dice.
- **En Manejar**: la IA del juego no sabe parar, así que al terminar RaceHub le suma a cada auto lo que cuesta la parada en esa pista. Lo ves antes de correr y en el resultado.

### Cambios

- «Agregar práctica (60 min) y clasificación (10 min)» salió de Opciones del servidor: ahora es Fin de semana. En las fechas del campeonato se prende aparte, y si ya lo tenías marcado, sigue así.
- En Manejar, «Con clasificación antes (10 min)» también pasó a Fin de semana. Si la usabas, queda prendida y sin prácticas.

### Arreglos

- **Los dos con el mismo auto**: al correr con tu amigo podían entrar los dos con el mismo, aunque el sorteo diera autos distintos. Pasaba si un nombre del sorteo no coincidía con la cuenta, o si alguna vez elegiste a mano el auto del otro. Ahora cada quien entra con el suyo, y si te falta instalado, te lo dice. Los dos tienen que actualizar.

## [2.0.0] - 2026-12-29

### En corto

- RaceHub se ve y se usa distinto en la PC: todo está a la izquierda, a un clic. Se acabó el menú «Más».
- La pista de la próxima carrera sale en grande al abrir, con un solo botón rojo: el que te lleva a correr.
- Cada piloto tiene su color en el marcador, los resultados y las gráficas.
- En Manejar eliges tu auto con fotos, igual que la pista.
- Se acomoda a cualquier ventana, desde chica hasta un monitor de 1440p, en claro y en oscuro.

### Cambios

- **Menú a la izquierda** en tres grupos: Correr (Inicio, Carrera, Campeonato, Manejar, Retos), Historia (Resultados, Análisis, Historial) y Garaje (Pistas, Autos, Contenido). Campeonato ya tiene su propio lugar.
- **El marcador, el servidor, Configuración y tu cuenta** están siempre abajo a la izquierda, en todas las pantallas.
- **Resultados** ahora es una hoja de tiempos: posición, piloto, auto y tiempo alineados. La vuelta más rápida va en morado.
- **Pistas y Autos** muestran el dibujo o la foto en grande.
- **Gráficas de Análisis** con el color de cada piloto. El rojo queda solo para el botón de correr.
- **Letra nueva**, más fácil de leer, y nada en mayúsculas sostenidas.
- Las conclusiones de Análisis y las opciones de siempre siguen ahí: no se quitó ninguna función. El iPhone no cambia.

### Nuevo

- **Manejar → «Ver todos con su foto»**: elige tu auto viendo las fotos de los que tienes instalados.

### Arreglos

- Los textos chicos tienen más contraste, sobre todo en el tema claro, y se ve siempre dónde estás al moverte con el teclado.

### Interno

- El estilo de la PC vive en `src/ui/desk.css` y el del iPhone en `src/ui/ios.css`; las reglas del diseño, en `docs/DISENO.md`. La letra es Archivo variable (`@fontsource-variable/archivo`).
- `capturas.mjs estados` cubre todas las pantallas, con prácticas y ajustes del juego inventados. La prueba del encabezado ahora mide el riel de 420 a 2560 px.

- Guía de diseño `ui-ux-pro-max` 2.15.0 (MIT, nextlevelbuilder) en `.claude/skills/`, para que la usen los Claude de los dos. No va en la app.

## [1.68.1] - 2026-12-29

### En corto

- Tu nombre, tu foto y Configuración se quedan siempre arriba a la derecha.
- Los avisos de abajo se quitan solos a los pocos segundos.
- La clase de los autos (GT3, GT4, Hypercar…) vuelve a estar a la vista en Carrera.

### Cambios

- **Clase de los autos en Carrera**: se elige junto a «Salen 73 pistas y 252 autos», que ahora también dice la clase, y se quita con un botón. Al elegir auto a mano también puedes buscar por clase.
- Con la ventana angosta, el encabezado quita primero los íconos, luego tu nombre y al final acorta «Unirme a…», según lo que quepa.

### Arreglos

- Tu nombre, tu foto y Configuración se bajaban a otra fila y tapaban el título en algunos tamaños de ventana, sobre todo con un servidor arriba.
- «Preparando tus prácticas (6 de 7)…» se quedaba pegado si de ninguna salía una vuelta completa. Ahora se quita al terminar, y esas prácticas no se vuelven a leer cada vez que abres la app.
- Los demás avisos («Práctica borrada.», «Encontré 3 autos nuevos…») también se quedaban para siempre.

## [1.68.0] - 2026-12-29

### En corto

- Un clic y estás en la pista: «Levantar y entrar» prende el servidor y abre el juego solo en cuanto deja entrar.
- Inicio te espera con carreras listas: la fecha del campeonato, un sorteo ya hecho y la revancha.
- Sortear, Elegir y En pista ahora son una sola pantalla. Fija la pista o un auto y sortea lo demás.
- Elegir pista ahora es con dibujos: busca, filtra y ve cuándo corrieron ahí por última vez.
- Si se te cierra el juego, el botón para volver a entrar está siempre a la vista.

### Nuevo

- **«Levantar y entrar».** Levanta el servidor y te mete a la pista sin otro clic. Antes, una fecha del campeonato pedía varios clics y bajar por la pantalla. Si solo quieres prenderlo, «Levantar sin entrar».
- **La barra de abajo** dice en qué va la carrera (armar, servidor, en pista, resultado) y tiene el botón del paso que sigue: entrar, unirte, reintentar, revancha o seguir con la próxima fecha. Si algo falla (Steam cerrado, puerto ocupado), lo dice ahí mismo.
- **Aviso también para quien levanta**: con tu servidor arriba, «Entrar a la pista» sale en el encabezado y en una tarjeta, en cualquier pantalla. Antes solo el otro tenía su «Unirme».
- **Inicio con carreras listas**: la fecha que sigue, un sorteo ya armado (con «Otra» si no te gusta) y la **revancha** de la última carrera con los mismos autos. Lo que nadie corre no cuenta en el historial ni gasta pistas.
- **Fijar**: deja fija la pista o el auto de cualquiera y el botón pasa a «Sortear lo demás». También puedes sortear de nuevo solo la pista o solo un auto, y «Volver al sorteo anterior».
- **Elegir pista** con el trazado de cada una: buscador por nombre o país, filtros (van con sus autos, cortas, medias, largas, sin correr todavía), variantes con su dibujo y cuándo corrieron ahí por última vez. También en Manejar.
- **Qué sale en el sorteo**: cada opción dice cuántas pistas o autos aporta, y abajo ves siempre cuántos quedan y qué dejaste fuera. «Dejar como estaba» deshace los cambios.

### Cambios

- La pestaña En pista y las secciones Sortear y Elegir pasan a **Carrera**. La duración, el clima, la IA y el ingeniero se cambian en cuatro botones debajo de los autos; práctica juntos, servidores de liga, ingeniero de setup y opciones del servidor están plegados al final.
- **Sortear ya no levanta el servidor**: eso solo lo hace «Levantar y entrar». Se quitó la casilla que lo prendía solo.
- Detener el servidor pregunta antes si hay alguien en la pista.
- El encabezado ocupa una sola fila cuando la ventana lo permite.

### Arreglos

- La hora que eliges en Manejar es la hora en la pista, también en invierno: en diciembre las 14:00 en Brands Hatch salían como las 16:26, ya de noche, y con lluvia la pantalla quedaba casi negra.
- Los kilómetros son los de la variante que van a correr, no los de la pista principal.

### Interno

- `node scripts/capturas.mjs estados`: la app en cada momento de una carrera (servidor arriba, en pista, resultado, invitado) sin abrir el juego, y las maquetas de la nueva UI de Carrera se abren en el navegador.

## [1.67.1] - 2026-12-29

### En corto

- Con Pure, la lluvia se ve bien al manejar sin servidor: ya no sale casi negra ni sin gotas.

### Arreglos

- Con Pure, la lluvia y el clima se ven bien al correr sin servidor: RaceHub usa el controlador de clima que elegiste en Weather FX (por ejemplo «Pure Static») en vez de forzar el normal, que dejaba la lluvia casi negra y sin gotas en la pantalla.

## [1.67.0] - 2026-12-29

### En corto

- Los autos de la IA ahora cuentan bien para la vuelta rápida morada: mandan sus tiempos por sector como cualquier piloto.
- La IA lleva nombres de pilotos de F1 de verdad, de la parrilla de hoy y de toda la historia.
- Clima dinámico: el cielo va cambiando durante la carrera, y si quieres, puede llover.
- El tiempo puede avanzar hasta ×120: en una carrera de 10 minutos pasan 20 horas, con día y noche.
- Menos pestañas y menos cosas sueltas en pantalla.

### Arreglos

- **La vuelta rápida morada no tomaba en cuenta a la IA del servidor.** Los autos de la IA mandaban cada vuelta sin tiempos por sector, y el juego comparaba solo las vueltas de las personas: cada quien salía en morado aunque la IA fuera más rápida. Ahora RaceHub lee las líneas de sector de la pista y la IA manda sus parciales. Si la pista no trae esas líneas, todo sigue como antes.

### Nuevo

- **Nombres de la IA:** Verstappen, Hamilton, Leclerc, Norris, Alonso, Senna, Prost, Schumacher, Lauda, Fangio y más (52 en total), en el servidor y en Manejar. Si uno de ustedes se llama igual, ese nombre no se usa.
- **Clima dinámico** (En pista → opciones del servidor): cambia más o menos cada 5 minutos, sin avisar. En una carrera de 10 minutos son 1 o 2 cambios; en una de 30, de 2 a 6. Antes eran 1 o 2 cambios aunque la carrera durara una hora.
- **El tiempo avanza ×30, ×60 y ×120.** RaceHub te dice de qué hora a qué hora va la carrera («de 14:00 a 10:00 del día siguiente»). Con el tiempo acelerado manda Custom Shaders Patch, así la carrera puede pasar de las 18:00 y llegar a la noche. En Manejar también puedes acelerar el tiempo. Si la carrera pasa por la noche, las luces van encendidas, también las de la IA.

### Cambios

- **Pestañas:** Pistas, Autos, Contenido e Historial van ahora en el menú «Más». Quedan a la vista Inicio, Carrera, En pista, Manejar, Retos, Resultados y Análisis.
- **Inicio:** la casilla «Avisarme cuando alguien se conecte» y «Probar aviso en mi iPhone» pasaron a Configuración → Avisos. Inicio solo dice quién está en línea. El reto del día y los de la semana comparten un solo botón.
- **En pista:** sin carrera preparada, salen botones para sortear, ir al campeonato o elegir pista y autos, y ya no sale la tarjeta de Práctica juntos vacía.

## [1.66.0] - 2026-12-29

### En corto

- Mini Le Mans: llena la parrilla con hypercars y GT3 de muchas marcas, cada clase a su ritmo.
- «Llenar con IA» deja elegir con qué autos: los mismos de ustedes, todos los de su clase, o una o varias clases (GT3, GT4, GTE, Hypercar, GT500, BTCC, F1 1991 y más).
- Los autos ya están clasificados: puedes sortear solo GT3, por ejemplo, y ver la lista de Autos por clase.
- Antes de levantar el servidor puedes ver la parrilla completa, con la foto de cada auto.

### Nuevo

- **Parrilla por clases** (En pista → Llenar con IA → Con qué autos). RaceHub reparte la mayor cantidad de marcas que se pueda y solo repite un modelo cuando ya salieron todos. Usa únicamente autos que tengan instalados los dos.
- **Varias clases a la vez**: Mini Le Mans (Hypercar + GT3), Le Mans 2016 (LMP1 + GTE), GT3 y GT4, o las que marques. La más rápida sale adelante y ustedes salen detrás de la suya, no hasta el final.
- **Ver la parrilla**: el orden de salida con piloto, auto y foto, antes de correr.
- **De qué clase** en Sortear: los autos de la carrera o del campeonato salen solo de esa clase, sin importar la dificultad, la categoría ni la tracción que tengas marcadas.
- **Autos por clase**: un selector en la pestaña Autos, también en el iPhone.
- Entraron al catálogo, con foto, siete autos que ya tenían instalados: BMW M4, Porsche 992, Ferrari 296, Lexus RC F y dos Ford Mustang GT3 de URD, y el Dallara F3 2025.

### Cambios

- Dentro de una clase todos van a un ritmo parecido, como en las carreras de verdad: la potencia que dice la ficha de cada mod ya no hace que un GT3 le saque varios segundos a otro. El ritmo sale de sus tiempos con esa clase en la pista; si no hay, se calcula con los que tengan.
- El aviso de Unirme dice con qué clases está llena la parrilla, y al otro solo le ofrece los autos de ustedes.
- Los autos de RSS, URD, American Endurance Pack y F1 2024 cuentan con su marca real en Análisis.

### Interno

- `src/clases.js` (`CLA`) y `cl` en `src/data/cars.json`; prueba en `scripts/clases-prueba.mjs`. Simulación de dos clases en pistas reales: `dos_clases_de_verdad`.

## [1.65.1] - 2026-12-29

### En corto

- «Entrar a mi servidor» se enciende solo cuando el servidor ya deja entrar: se acabó el «handshake failed» por tocarlo muy pronto.
- Si el servidor se cierra antes de abrir, RaceHub te lo dice en lugar de mostrarlo como si estuviera arriba.

### Arreglos

- **«Failed to connect: handshake failed» al entrar a tu propio servidor.** RaceHub decía «Servidor arriba» apenas lo arrancaba, sin revisar que ya recibiera gente. Si la PC estaba ocupada, el juego llegaba antes que el servidor y no entraba. Ahora RaceHub espera a que abra de verdad, y hasta entonces dice «Levantando…». El aviso de Unirme del otro también sale hasta ese momento.
- Un servidor que se cerraba al arrancar aparecía un momento como arriba. Ahora sale el error y dónde ver la razón.

### Interno

- `npm run test:app` levanta un servidor de mentira que tarda en abrir y otro que se cierra sin abrir.

## [1.65.0] - 2026-12-29

### En corto

- Al terminar una fecha del campeonato, RaceHub ya pasa a la que sigue, aunque el servidor de la anterior siga arriba.
- En el resultado de En pista hay un botón para seguir con la fecha que toca.
- Al levantar la fecha nueva, RaceHub apaga solo el servidor de la anterior.

### Arreglos

- **Después de una fecha, RaceHub seguía ofreciendo la misma pista.** El servidor de esa carrera sigue arriba al terminar, y eso tapaba la fecha que seguía. En la PC del servidor, Inicio seguía en «Tu servidor está arriba» y el botón para levantar la fecha nueva salía apagado. En la otra PC, Inicio y En pista seguían ofreciendo «Unirme» a la carrera que ya se había corrido.

### Nuevo

- **Seguir con la fecha N**: en el resultado de En pista, cuando la carrera ya cuenta para el campeonato.

## [1.64.0] - 2026-12-28

### En corto

- Ya puedes llenar la parrilla: hasta 22 autos de IA con ustedes dos, 24 en total.
- Si la pista tiene menos lugares, RaceHub te ofrece los que caben.

### Nuevo

- **Más autos de IA** (En pista → Llenar con IA): de 4 a 22, en carreras sueltas y en las fechas del campeonato. La última opción siempre es la que llena la parrilla de esa pista. Con más autos también hay más diferencia de ritmo entre el primero y el último.
- Con muchos autos el juego les pide más a las dos PCs. Si va a tirones, pon menos.

## [1.63.0] - 2026-12-28

### En corto

- Los autos de IA ya chocan de verdad: hacen trompos, se detienen, regresan a la pista y pierden lugares.
- Van a la altura correcta, frenan si alguien está atravesado y no te atraviesan.
- También llenan la parrilla en las fechas del campeonato.
- El aviso para unirte dice qué es: campeonato y fecha, carrera normal, reto o práctica.
- Si eliges lluvia y a alguien le falta la versión de CSP que la trae, RaceHub te avisa antes de levantar el servidor.

### Nuevo

- **Autos de IA en el campeonato** (En pista → Llenar con IA): son los mismos pilotos en todas las fechas. Los puntos siguen siendo solo entre ustedes. Al crear un campeonato puedes marcar que cuente el lugar real: así, un auto de IA que les gane les quita esos puntos. La IA no sale en la tabla ni puede ganar el campeonato.
- **Qué carrera es, en el aviso de Unirme**: la tarjeta flotante, la notificación, Inicio y En pista dicen si es el campeonato (con su nombre y la fecha), una carrera normal, el reto o una práctica, y cuántos autos de IA lleva.
- **Lluvia**: si las dos PCs tienen la versión de Custom Shaders Patch que trae la lluvia, llueve igual para los dos y la pista empieza mojada.

### Cambios

- Un golpe fuerte también le quita algo de ritmo al auto de IA por el resto de la carrera.
- Cada auto de IA ocupa lo que mide de verdad su modelo, y uno atravesado ocupa más que uno derecho.

### Arreglos

- **Los autos de IA iban hundidos en el asfalto.** La altura cambia con cada auto y cada pista; ahora la toman de quien maneja ese mismo modelo.
- **Los atravesabas y seguían como si nada.** Seguían su línea aunque les pegaras o los sacaras. Ahora el golpe los frena, los empuja y los hace girar según dónde fue.
- No frenaban por alguien que estaba atravesado o regresando a la pista: le pegaban a más de 100 km/h. Ahora lo ven, frenan y lo rodean.
- Un auto de IA atorado ya no pasa a través de una persona.
- **La lluvia se elegía y no llovía.** El agua solo viene en la versión «preview» de Custom Shaders Patch; con la pública el cielo se ve gris y seco. RaceHub la ofrecía sin decirlo.
- RaceHub ya reconoce la versión «preview» de Custom Shaders Patch; antes la tomaba como si no hubiera ninguna.

## [1.62.1] - 2026-12-28

### En corto

- Cualquiera de los dos puede levantar el servidor de una fecha del campeonato, esté a nombre de quien esté.
- Un botón apagado ya no parece que está cargando.

### Cambios

- Campeonatos: si el campeonato está a nombre de la otra cuenta, RaceHub te pregunta antes de levantar el servidor, pero ya no lo bloquea. «Levantar el servidor solo» sigue arrancando solo en los campeonatos a tu nombre.

### Arreglos

- **No se podía correr una fecha si el campeonato había quedado a nombre de otra cuenta.** El botón «Levantar servidor» salía apagado, con el cursor de «cargando» y sin decir por qué.
- Los botones apagados muestran el cursor de bloqueado en vez del de espera.

## [1.62.0] - 2026-12-28

### En corto

- Nadie vuelve a correr sin nombre: RaceHub pone en el juego el que tienes en Mi cuenta. Ya no hace falta Content Manager para eso.
- Si alguien corrió sin nombre, su resultado cuenta igual. Las carreras que quedaron mal se corrigen solas.
- Los autos de IA tienen un nivel nuevo, «Rápidos», entre «A su ritmo» y «Exigentes».

### Nuevo

- **Autos de IA: nivel «Rápidos»** (En pista → Llenar con IA): dan vueltas 1,5 % más rápidas que «A su ritmo». «Exigentes» sigue en 3 %.

### Arreglos

- **Un piloto podía correr sin salir en la tabla ni en el resultado.** Pasaba si su juego nunca había recibido un nombre: el servidor lo veía, pero sin nombre, y RaceHub quitaba su fila. Ahora RaceHub manda siempre tu nombre (Mi cuenta → Tu nombre en Assetto Corsa) y a quien le falte lo reconoce por otras carreras o por ser el único que falta.
- Al abrir esta versión, la PC que levantó el servidor vuelve a leer sus resultados y corrige las carreras a las que les faltaba alguien, también las que habían quedado como «contra la IA».
- Si alguien entra a tu servidor sin nombre, RaceHub te avisa.
- En pista enseña a todos los que corrieron contra la IA; antes cortaba la lista en ocho.

## [1.61.0] - 2026-12-29

### En corto

- En Configuración hay una opción nueva: «Abrir siempre como administrador». Viene apagada.
- Si la marcas, Windows te pregunta cada vez que abres RaceHub si le das permisos. Si dices que no, abre igual.
- Con permisos de administrador no se pueden arrastrar archivos a la ventana: usa «Elegir archivos…» en Contenido.

### Nuevo

- **Abrir siempre como administrador** (Configuración → Al abrir RaceHub): apagada de fábrica. Al marcarla, RaceHub se vuelve a abrir pidiendo permisos cada vez que lo abres; si en el aviso de Windows dices que no, abre sin permisos. «Reiniciar como administrador» lo aplica al momento, siempre que el juego esté cerrado. La pantalla te dice si ahora está abierto con permisos o sin ellos.
- Con permisos de administrador, también el juego y el servidor abren con esos permisos.

## [1.60.1] - 2026-12-28

### En corto

- En el iPad, Análisis ya usa toda la pantalla: antes a veces quedaba media vacía.
- Las gráficas y tablas del iPad ya no se enciman ni se cortan.
- En Windows no cambia nada de lo que usas.

### Arreglos

- **iPad: ya no queda media pantalla vacía.** En Análisis, dos tarjetas que van una al lado de la otra a veces salían en la misma columna, con la otra mitad en blanco.
- iPad: las fichas de números llenan su fila y las tarjetas de los dos lados empiezan a la misma altura.
- iPad parado: las gráficas del mapa y de tus vueltas ya no se enciman en el iPad mini, y las tablas ya no se cortan ni se meten en la de al lado.
- iPad: en Mi manejo, la foto del auto y la pista van a un lado y ocupan menos; los filtros van en una sola línea.
- iPad: Ajustes, Récords y las listas de Pistas y Autos usan las dos columnas cuando hay espacio.
- iPhone y iPad: en Pilotos ya no se corta «Por ganar», y las cifras dentro de una tarjeta quedan alineadas con su título.

## [1.60.0] - 2026-12-28

### En corto

- Un punto junto a cada nombre, arriba, dice si está: gris no está, verde en línea.
- Naranja que palpita: está en una carrera o una práctica.
- Pasa el mouse por encima para ver qué está haciendo.
- En el iPhone, la pantalla ya no brinca al abrir la app.

### Nuevo

- **Un punto junto a cada nombre** en el marcador de arriba (Windows): gris si no está, verde si está en línea y naranja que palpita si está en una carrera o una práctica. Pasa el mouse por encima y te dice qué está haciendo. El tuyo también sale.

### Cambios

- El letrero de «en línea» que salía junto a los botones de arriba se quitó: ahora lo dice el punto. En Inicio sigue el detalle, con los mismos colores.
- En el iPhone, «Ahora» usa los mismos tres colores.
- Con el juego abierto en tu PC el punto no palpita, para no quitarle nada al juego.

### Arreglos

- iPhone: al abrir la app, «Ahora» aparecía tarde y empujaba toda la pantalla hacia abajo. Ahora sale desde el principio, y cuando llega algo nuevo solo cambia esa parte.

## [1.59.0] - 2026-12-28

### En corto

- Tus ajustes del auto ya se ven en el iPhone: Análisis → Mi manejo → Ajustes.
- Salen numerados, con qué cambió en cada uno y cuánto ganaste o perdiste.
- Elige dos y compáralos lado a lado.
- Solo los ves tú.

### Nuevo

- **Tus ajustes del auto en el iPhone**: en Análisis → Mi manejo hay una sección nueva, «Ajustes». Salen numerados (Ajuste 1, 2, 3…), con qué cambió en cada uno, cuánto ganaste o perdiste y si sirvió. También está en Windows, en Análisis → Avanzado.
- **Compara dos ajustes**: elige cualquiera de los dos y mira lado a lado la vuelta típica, la mejor, cómo se porta el auto en cada parte de la curva, los bloqueos al frenar y qué perillas cambian. En verde va el que sale mejor.
- Tu PC sube solo ese resumen, no la telemetría, y nada más lo ve tu cuenta.

### Arreglos

- En Avanzado, una práctica con las trazas dañadas ya no deja la pantalla a medias: lo dice y sigue con lo demás.

### Base de datos

- Tabla nueva `setups`: el resumen de ajustes por pista y auto. Es privada: cada cuenta lee y cambia solo la suya. Se aplica sola al publicar.

## [1.58.0] - 2026-12-28

### En corto

- Ya no tiene que ser 1 contra 1: en En pista puedes llenar tu carrera con 4, 6 u 8 autos de IA.
- El otro entra igual que siempre y no instala nada.
- Van al ritmo de sus tiempos en esa pista, y puedes elegir si los quieres más tranquilos o más exigentes.
- Está en prueba: por ahora solo en carreras sueltas, no en campeonatos ni retos.

### Nuevo

- **Llenar con IA (en prueba)**: en En pista, antes de levantar el servidor, elige cuántos autos de IA quieres y su nivel. Los maneja la PC de quien levanta el servidor. Entran cuando ya hay alguien en la pista, salen adelante y ustedes al final. Siguen, rebasan, ceden cuando no caben los dos, te dejan espacio y frenan si los golpeas.
- El ritmo sale de los tiempos de ustedes en esa pista. Si todavía no tienen, se calcula y te lo dice.
- El resultado enseña a todos, y dice quién ganó entre ustedes. El marcador, los récords, el ELO y el prestigio siguen siendo solo entre personas. Si corres tú solo contra la IA, la carrera sale en «Contra la IA» y no cuenta.

### Interno

- `racehub/parrilla/`: la línea de la pista (`fast_lane.ai`), el ritmo, la conducción y el protocolo del servidor, escrito desde cero. No cambia nada del servidor de Assetto Corsa. Probado con el `acServer` original: 8 autos y 2 personas, y carreras simuladas en 8 pistas.

## [1.57.0] - 2026-12-28

### En corto

- Ya puedes prender y apagar Real Penalty desde RaceHub, sin abrir Content Manager.
- El botón sale en Servidores de liga, solo si tu liga la pide y la tienes apagada.

### Nuevo

- **Prende Real Penalty desde RaceHub**: si tu liga la pide y la tienes apagada, en Servidores de liga sale el botón «Prender Real Penalty». Ya no hace falta abrir Content Manager. Para apagarla, está en el menú ⋯ del servidor. Tus ajustes de antes quedan guardados en una copia.

## [1.56.1] - 2026-12-28

### En corto

- Ya puedes soltar colores sueltos, como los que reparten las ligas: RaceHub reconoce de qué auto son y, si no está seguro, te lo pregunta.
- Las pistas que traen su propia configuración, como la Spa de la liga, ahora sí se instalan.
- Si un auto está incompleto, te lo dice y lo vuelve a instalar.
- Ya reconoce Real Penalty cuando la tienes instalada.

### Nuevo

- **Colores sueltos**: al soltar un .zip o .rar que solo trae la carpeta del color, RaceHub te dice de qué auto es. Primero mira tu liga guardada (su servidor dice en qué auto va cada color) y, si no, compara las texturas con las de tus autos. Siempre lo puedes cambiar antes de instalar, y si no está seguro no adivina: tú eliges.

### Arreglos

- Una pista con su propia carpeta «extension» se tomaba por un paquete: sus archivos se copiaban a la carpeta de Custom Shaders Patch y la pista no se instalaba. Si te pasó, vuelve a instalar la pista; después, en Contenido sale «Archivos fuera de lugar» y con un botón se pasan al respaldo.
- Un auto con la carpeta a medias (solo su ficha, sin el modelo) salía como «ya lo tienes» y no se marcaba para instalar. Ahora dice «Lo tienes incompleto».
- En Servidores de liga decía que faltaba Real Penalty aunque estuviera instalada: su carpeta se llama «RealPenalty».
- Los colores con «#» en el nombre ya se pueden instalar y usar.

### Interno

- `racehub/colores.rs`: lee solo los nombres de las texturas al inicio de cada .kn5 (con copia en la caché). Comando nuevo `inst_sobras`. Pruebas con el caso de `fn_spa`, colores sueltos, autos incompletos y Real Penalty.

## [1.56.0] - 2026-12-28

### En corto

- En el iPhone, en Hoy, ves si los demás están en línea y qué están haciendo: un reto, una fecha del campeonato, práctica libre, una carrera contra la IA o un servidor de liga, con la pista y el auto.
- Si alguien no está, ves hace cuánto se conectó.
- En Windows, junto a «en línea», también ves qué está haciendo el otro.

### Nuevo

- **Qué está haciendo cada quien, en el iPhone**: en Hoy, arriba, sale cada piloto con su foto, un punto verde si está en línea y qué hace (por ejemplo «Reto del día · Monza con el Audi R8 LMS» o «Copa de diciembre, fecha 3»). Si no está, hace cuánto lo viste. Se actualiza solo. Tu iPhone no cuenta como «en línea»: solo te muestra a los demás.
- En Windows, junto a «en línea», también dice qué está haciendo el otro cuando está manejando.

### Base de datos

- `presencia` tiene dos columnas nuevas: `que` (una palabra de una lista fija) y `det` (pista, variante, auto y, si toca, el nombre del campeonato o de la liga y la fecha; máximo 400 bytes). Migración `20261228060000_presencia_que_hace.sql`; mismas reglas de acceso de siempre.

## [1.55.0] - 2026-12-28

### En corto

- El ingeniero te cuenta cómo está la pista: temperatura del asfalto y del aire, si todavía está verde y cuándo ya agarra más.
- También te dice la temperatura de tus llantas cuando un eje o un lado va más caliente que el otro.
- Ponle un botón del volante a «Pedir un reporte» y te dice llantas, gasolina, rivales y pista cuando quieras.
- Las distancias con los rivales ya funcionan contra la IA y en servidores de liga, si pusiste RaceHub en el juego.

### Nuevo

- **El ingeniero te cuenta la pista**: al salir te dice a cuántos grados están el asfalto y el aire, si la pista todavía está verde, cuándo ya agarra más y si el asfalto se calienta o se enfría.
- **Llantas con números**: si las delanteras van más calientes que las traseras (o un lado más que el otro), te lo dice con la temperatura de cada eje.
- **Reporte a pedido**: ponle un botón del volante a «Pedir un reporte» (Configuración → Volante, pedales y botones) y te dice en ese momento las llantas, el desgaste, la gasolina, a cuánto vas del de adelante y del de atrás, y la pista. Funciona aunque lo tengas silenciado.
- **Distancias con los rivales en cualquier carrera**: también contra la IA y en servidores de liga, si pusiste RaceHub en el juego. En En pista ves además el asfalto, el aire y el agarre.

## [1.54.0] - 2026-12-27

### En corto

- Hay una pantalla nueva de **Configuración**: el botón redondo de las perillas, arriba, junto a tu cuenta.
- Ahí están los gráficos y ayudas del juego, tu volante, pedales y botones, y la voz del ingeniero de carrera.
- RaceHub ya no abre archivos de carpetas de red: si quieres instalar algo que está en otra computadora, cópialo antes a tu PC.

### Nuevo

- **Configuración**, en el botón de las perillas de arriba, junto a tu cuenta: gráficos y ayudas del juego, volante, pedales y botones, y la voz del ingeniero de carrera, en un solo lugar.

### Cambios

- Gráficos y ayudas, y Volante, pedales y botones se pasaron de Manejar a Configuración. Manejar te dice dónde quedaron.
- El ingeniero de carrera se puede ajustar desde Configuración y también sigue en En pista: es el mismo ajuste en los dos lugares.

### Arreglos

- Al soltar resultados sobre la ventana, al instalar contenido y al leer una práctica, RaceHub ya no abre archivos de una carpeta de red (\\equipo\…) ni rutas con «..». Windows le habría mandado tu usuario a ese equipo. Para instalar algo que está en la red, cópialo antes a tu PC.

### Interno

- Encontrado con una revisión de seguridad enfocada (skill security-audit de Cloudflare): `read_drop_json`, `inst_inspect` y `tlm_read` pasan ahora por `guardia::ruta_local`, como pide la regla de Rust. Pruebas nuevas en `scripts/app-real-prueba.mjs`.

## [1.53.0] - 2026-12-27

### En corto

- **Servidores de liga**: entra a servidores de otros desde En pista. Pega el enlace «JOIN SERVER» y RaceHub llena lo demás.
- **Te dice qué te falta antes de entrar**: la pista, los autos y la app Real Penalty, con el nombre de la carpeta.
- **Lo de las ligas va aparte**: lo ves en Análisis, pero no cuenta para campeonatos, récords ni retos.
- **Tu contraseña se queda en tu PC**, cifrada.

### Nuevo

- **Servidores de liga** (En pista → Servidores de liga): entra a servidores que no levantamos nosotros. Pega el enlace «JOIN SERVER» o escribe la IP, el puerto y la contraseña, y queda guardado con el nombre que quieras.
- Antes de entrar te dice qué pista toca, cuánto queda de la sesión, cuántos hay conectados y qué te falta, con el nombre exacto de la carpeta. Si la liga te apartó un lugar, te lo pone.
- Avisa si no tienes instalada o encendida la app **Real Penalty**, que muchas ligas exigen.
- Si el servidor no te deja entrar, te explica por qué: contraseña, sin lugar o que no estás en la lista.
- Lo que corras en una liga aparece en Análisis → Avanzado marcado como «liga» y en su propia fila. No cuenta para campeonatos, récords, calificaciones ni retos.
- La contraseña se guarda cifrada y solo en tu PC, y se borra de los archivos del juego al cerrarlo.

### Arreglos

- Una carrera en un servidor podía aparecer también como «Contra la IA». Ahora ahí solo va lo que corres contra la IA en tu PC.

## [1.52.0] - 2026-12-27

### En corto

- **El juego se ve mejor al abrirlo desde RaceHub**: ahora baja las luces y sombras que Content Manager bajaba para cada pista y auto.
- **El clima se ve como lo escogiste**: RaceHub ya le dice a Custom Shaders Patch qué clima es, también en línea.
- **El aviso de «está en línea» ahora llega al iPhone aunque tengas RaceHub abierto en tu PC**. Solo se calla mientras manejas.
- Si falla el internet justo al abrir RaceHub, el aviso ya no se pierde: se vuelve a intentar.

### Nuevo

- Antes de abrir el juego, RaceHub revisa si a la pista o al auto le faltan los datos oficiales de Custom Shaders Patch (luces, reflejos, texturas y sombras suaves) y los baja. La primera vez puede tardar unos 20 segundos; si falta algo, sigue bajando y queda para la próxima. Sin internet, el juego abre igual.
- Solo agrega lo que falta: no cambia ningún archivo que ya tengas. Lo puedes apagar en Manejar → Gráficos y ayudas del juego.

### Cambios

- En Inicio, a quien llega RaceHub le dice a quién avisó, o por qué no pudo.

### Arreglos

- Al abrir el juego desde Manejar o los retos se perdía el tipo de clima para Custom Shaders Patch, y al entrar a un servidor podía quedar el de tu última práctica.
- Con RaceHub abierto en tu PC, el aviso de que alguien se conectó no iba a tu iPhone.
- Un corte de internet en el momento de abrir la app hacía que nadie recibiera el aviso. Ahora se reintenta cada minuto, hasta 10 minutos.

## [1.51.0] - 2026-12-27

### En corto

- **Historial de configuraciones**: cada setup que usas queda guardado por pista y auto, con sus tiempos y lo que cambió.
- **Mira cómo has mejorado**: una gráfica te dice cuánto ganaste o perdiste con cada cambio.
- **Vuelve a una configuración anterior** con un botón, desde RaceHub o desde el juego en boxes.
- **iPhone**: las ventanas se cierran deslizando hacia abajo, y las de compartir ya no quedan tan altas.

### Nuevo

- **Historial de configuraciones** en el ingeniero de setup: cada setup que usas queda numerado por pista y auto, con sus vueltas, su tiempo típico, el mejor, el balance y qué cambió contra el anterior.
- **La evolución en una gráfica**: tu vuelta típica en cada salida y cuánto ganaste o perdiste con cada cambio. La más rápida va en verde.
- **Volver a una configuración anterior** con un botón, desde RaceHub o desde la ventana del juego en boxes. Cambia solo lo que es distinto; la gasolina y las llantas no se tocan. En la salida siguiente te dice cómo te fue contra la que traías.
- También puedes ver el historial de otras pistas y autos.

### Cambios

- En el iPhone, la licencia, los retos y la insignia abren en una ventana más baja, con el botón de cerrar arriba a la derecha.

### Arreglos

- En el iPhone, deslizar hacia abajo ya cierra las ventanas emergentes: compartir, detalle de una carrera, calificar y tu cuenta.

## [1.50.1] - 2026-12-27

### En corto

- **El ingeniero te habla en boxes**: qué le pasa al auto, qué mover y si el cambio anterior sirvió.
- **Los botones del ingeniero avisan claro**: «Ingeniero silenciado», «Ingeniero activado» y el modo en el que quedó.
- **Licencias con nombres e insignias nuevas**: de Novato a Superlicencia, con un escudo para cada una.

### Nuevo

- **Voz del ingeniero de setup**, en las dos voces: 48 frases nuevas. Habla al volver a boxes en los modos Completo y Coach; en Urgente, o si lo silencias, el consejo sale solo escrito. También te dice cuando te sobra agarre al frenar o en las curvas.

### Cambios

- **Silenciar o cambiar de modo desde el volante** siempre contesta con un aviso corto. Si estaba silenciado y cambias de modo, se activa y te dice las dos cosas. Los modos ahora se llaman Completo, Urgente y Coach.
- **Licencias**: Novato (R), Club (D), Nacional (C), Internacional (B), Profesional (A) y Superlicencia (S). Las letras suben como en la FIA, y cada escudo lleva una barra por cada licencia que has subido. Tus puntos y tu letra no cambian.

### Arreglos

- Con el ingeniero apagado, el botón de cambiar de modo no hacía nada. Ahora lo activa.

## [1.50.0] - 2026-12-27

### En corto

- **Ingeniero de setup**: vuelves a boxes y te dice un cambio para el auto: qué mover, cuánto, por qué y qué vas a sentir.
- **Lo aplicas desde el juego**: el cambio sale en el menú de setup con un botón. En En pista toca «Ponerlo en el juego» una vez.
- **Te dice si sirvió**: en la salida siguiente compara tus vueltas y, si el auto quedó peor, te lo regresa.
- **Dónde te sobra agarre**: las curvas donde puedes frenar más tarde o entrar más rápido.
- **Escoge el color del auto en los retos**, y tu licencia ahora va en fibra de carbono.

### Nuevo

- **Ingeniero de setup**, en En pista. Con dos vueltas seguidas mide si el auto se va de frente o de atrás al entrar, a mitad y al salir de las curvas, en lentas, medias y rápidas, y cómo reparte la frenada. Propone un solo cambio a la vez, para saber cuál fue el que ayudó.
- El diagnóstico sale de **Telemetrick**, que exporta solo al volver a boxes: el consejo tarda unos 10 segundos. Sin Telemetrick, RaceHub lo calcula con lo que él mismo graba, con tres vueltas o más; es menos exacto y te lo dice.
- **RaceHub dentro del juego**: una app pequeña que sale sola en el menú de setup. Enseña el cambio y lo aplica con un clic, siempre dentro de los límites del auto, y puedes deshacerlo. Pide Custom Shaders Patch y la puedes quitar desde En pista.
- **Sin ratón**: en Manejar → Volante, pedales y botones puedes ponerle un botón a «Aplicar el cambio de setup».
- **Setup por pista**: al aplicar un cambio, el juego guarda ese setup como «RaceHub» para esa pista. Cuando regreses, lo cargas con un botón.
- Se acuerda de lo que ya probaste en cada pista con cada auto: lo que no sirvió no lo vuelve a proponer.
- **Color del auto en los retos**: en el del día y en los de la semana, con la foto de cómo se ve. Es solo pintura: no cambia el tiempo. Si no escoges, sale uno al azar.
- **Uso del agarre**: compara tu fuerza G en cada curva con lo más que el auto dio a esa velocidad y te enseña las tres donde más te sobra.

### Cambios

- La licencia va en fibra de carbono, en la imagen para compartir y en la tarjeta del perfil (Windows y iPhone).
- La grabación de RaceHub guarda también la fuerza al frenar y acelerar y el giro de cada rueda.

### Interno

- Tu setup y los consejos se quedan en tu PC: no se suben ni los ve nadie más.
- Pruebas nuevas del ingeniero de setup, de la app del juego (con un juego simulado) y del recorrido completo.

## [1.49.0] - 2026-12-27

### En corto

- **El ingeniero te dice cómo vas y celebra lo que logras**: tu récord, la vuelta rápida de la carrera, cuánto has mejorado y cuánto falta para completar tus retos.
- **Tu insignia ya cuenta bien**: las vueltas y los kilómetros son solo los del reto, y ninguna vuelta se cuenta dos veces.
- **Nombres de curvas en casi todas tus pistas**: Mónaco, Interlagos, Hungaroring, Jerez, México, Albert Park, Paul Ricard y más.
- **En el iPhone, los retos caben en un vistazo**. Toca uno para ver todo y compartir.
- **Retos con combinaciones nuevas**: un día sí y uno no, y una semana sí y otra no, sale una pista con un auto que ninguno de los dos haya jugado ahí.

### Nuevo

- **Vuelta rápida de la carrera**: te avisa cuando es tuya y cuando te la quitan. Funciona en las carreras que levanta RaceHub, desde la tercera vuelta.
- **Récords**: compara cada mejor vuelta con tu récord y el de tu rival en esa pista con ese auto, contando carreras y prácticas.
- **Reto del día**: te dice si vas primero o segundo y a cuántas décimas estás.
- **Retos de la semana**: mitad del camino, las últimas vueltas o kilómetros que faltan, a cuánto estás del tiempo del reto y cuándo lo completas. Solo cuentan vueltas sin salirte.
- Son 61 frases nuevas en las dos voces. Salen en el modo Todo; en Solo lo urgente y en Coach no cambia nada.
- **Nombres de curvas**: revisamos las pistas instaladas una por una. Las que el juego deja sin nombre llevan ahora el oficial: Mónaco, Interlagos, Hungaroring (los de 2026), Jerez, México, Albert Park, Paul Ricard y Baréin. En los circuitos que solo las numeran sale el número oficial, como T8: Shanghái, Losail, Yeda, Indianápolis, Miami, Road America, Laguna Seca y otros.

### Cambios

- En Hoy (iPhone), cada reto y tu licencia ocupan una línea. Los récords, las reglas y los botones de compartir están al tocarlos.
- La insignia dice cuántas de tus vueltas fueron válidas.
- En carrera, la PC del servidor también le pasa a la otra la mejor vuelta de cada uno. La gasolina y las llantas siguen sin compartirse.
- Para saber qué combinaciones de los retos ya jugaron se cuentan las carreras de los dos (también contra la IA), las prácticas y los retos anteriores. Si ya no queda nada nuevo que tengan los dos, sale una combinación conocida.
- En la semana se prefiere una pista donde ya haya tiempos de ustedes, con un auto nuevo, para que el tiempo meta sea justo.
- Cambió el reto de la semana 52: el auto era muy lento para la pista. Quedó Spa con el Mercedes-AMG GT3.

### Arreglos

- Si RaceHub y Telemetrick grababan la misma sesión y Telemetrick la partía en varias, sus vueltas se sumaban dos veces en la insignia y en Análisis. Ahora se juntan vuelta por vuelta: no se repite ninguna, y aparecen las que Telemetrick no guardaba.
- La insignia sumaba las vueltas de toda la semana en cualquier pista. Ahora solo cuenta la pista y el auto del reto.
- En vuelta rápida y en el reto del día, el pedazo antes de la primera meta se guardaba como una vuelta, y hasta como tu mejor. Por eso en Hungaroring solo salían dos curvas.
- Tus prácticas se vuelven a procesar solas la primera vez que abras esta versión. Puede tardar unos minutos.

### Base de datos

- `20261227060000_cambio_semana_52.sql`: cambia por esta única vez la pista y el auto del reto de la semana 52, que traía un auto muy lento. Solo si nadie lo empezó.

### Interno

- Capturas nuevas en los README, con Retos, Prestigio, Manejar y el iPhone. Se vuelven a tomar con `scripts/capturas.mjs`.

## [1.48.1] - 2026-12-27

### En corto

- **Los retos escogen mejor el auto**: entre más larga la pista, más potente el auto. La pareja nueva sale con el próximo reto; el de esta semana no cambia.
- **Tu licencia ya muestra todas tus carreras y victorias**, también las de antes. El prestigio y el ELO siguen contando desde que empezaron los retos.
- **Siluetas limpias**: 42 pistas de mods ya no traen logos ni letreros encima.

### Cambios

- Para el reto del día y los de la semana, el auto tiene que ir con lo largo de la pista: en una de más de 4 km, 3,5 kg por caballo o menos; en una de más de 5,5 km, 3 o menos. El sorteo y los campeonatos siguen igual.
- En la semana, Compartir aparece cuando ya empezaste algún reto. Antes de marcar tiempo, la imagen muestra cuántos retos llevas; antes mostraba los kilómetros de toda la semana con cualquier auto, y parecía que eran del reto.

### Arreglos

- La licencia decía 0 carreras y 0 victorias aunque ya hubieran corrido.

## [1.48.0] - 2026-12-27

### En corto

- **Retos en el inicio del iPhone**: el reto del día y los de la semana, con tu tiempo contra el récord del otro.
- **Tu licencia es una tarjeta** en tu perfil, con foto, prestigio y ELO. Tócala y compártela.
- **Comparte más**: ahora también el reto del día, tu avance de la semana y la licencia.
- **Aviso de retos nuevos** en tu iPhone, cada día y cada lunes.
- **Te avisa cuando alguien entra a tu servidor**, en la PC y en el celular.

### Nuevo

- iPhone, Hoy: sección Retos con el reto del día (tu récord, el del otro y cuánto te falta o le sacas), los dos de la semana con tu avance y el suyo, y tu licencia. Todo se puede compartir desde ahí.
- Tarjeta de licencia en Más (iPhone) y en Mi cuenta (Windows).
- Tres imágenes para compartir, para publicación o historia: el reto del día con la tabla de tiempos, la semana (la insignia si la completaste, tu avance si no) y la licencia.
- Avisos en el iPhone cuando salen retos nuevos. Llegan entre las 7 de la mañana y las 11 de la noche, uno solo por reto, en cuanto alguien abre RaceHub en su PC. Al tocarlo se abre Retos.
- Cuando alguien entra a tu servidor te avisa Windows y, si todavía no estás manejando, también tu iPhone. Arriba dice «está en tu servidor». Si entra a una carrera por Content Manager también avisa.

### Cambios

- En el iPhone, el interruptor de avisos ahora se llama «Pilotos en línea y retos». Si ya lo tenías encendido, no tienes que hacer nada.

### Base de datos

- `20261227050000_avisos_de_retos_y_servidor.sql`: tabla `avisados` (qué retos ya se avisaron) y columna `presencia.en` (a qué servidor entraste). Se aplica sola.

### Interno

- Cuando se acaban los minutos de GitHub del mes, lo que llega a `main` se publica solo desde la PC de juzupan (`mi-pc.yml` y `db.yml`), en cuanto abre el agente. Con minutos nuevos vuelve a GitHub.

## [1.47.0] - 2026-12-27

### En corto

- **Retos de la semana**: además del reto del día, cada lunes salen dos retos nuevos. Le das Entrar y RaceHub abre el juego, cuenta tu avance y te avisa al completarlos.
- **Prestigio y licencias**: todos empiezan en 0. Las carreras, los campeonatos y los retos suman puntos, y con ellos subes de licencia: R, D, C, B, A y S.
- **ELO**: un punteo aparte que sube y baja según a quién le ganas.
- **Tu insignia**: si completas los dos retos de la semana, te llevas una imagen con tu mejor vuelta, velocidad y kilómetros, lista para tus redes.
- **Versiones nuevas**: RaceHub te avisa cuando uno de tus autos o pistas tiene una versión más nueva.

### Nuevo

- La pestaña Reto ahora es **Retos** y tiene tres partes: Retos (el del día y los dos de la semana), Prestigio e Historial. El reto del día sigue igual y cambia a medianoche; los de la semana duran de lunes a domingo.
- Cada semana hay una pista, un auto y un tiempo meta iguales para todos. Uno de los retos es de manejo limpio (The Clean Driver, Spotlight, Consistency o Track) y el otro de velocidad o carrera (Time Attack, Safety o Rivals). La misma pareja no se repite
  hasta las 12 semanas.
- El avance se cuenta con lo que manejas con RaceHub abierto: prácticas, vueltas rápidas y carreras, las abras desde el reto o no. Lo que ya ganaste no se pierde.
- **Prestigio**: terminar una carrera +30, podio +25, ganarla +40, sin choques +20, récord personal +15, récord del circuito +50, campeonato completo +100, empezar un reto de la semana +25, completarlo +75 y marcar tiempo en el reto del día +10. Cuenta desde
  que sale esta versión.
- **Licencias**: Rookie, Novice (500), Club (1,500), Advanced (3,000), Professional (6,000) y Elite (10,000). Se ve junto a tu nombre.
- **ELO**: todos empiezan en 1000. Las carreras contra la IA y las que están en revisión no cuentan.
- **Insignia** en dos tamaños, publicación e historia. En Windows se guarda en Imágenes, carpeta RaceHub, o se copia; en el iPhone se comparte directo.
- En el iPhone, Hoy enseña la semana y al tocarla ves tu avance, tu licencia, la clasificación y tus insignias.
- En Contenido, **Versiones nuevas** compara tus autos y pistas con el registro donde los autores anotan la última versión (el mismo que usa Content Manager). Dice qué cambió y a quién más le toca actualizar. Bajas el archivo, lo sueltas en la ventana y listo.

### Base de datos

- Dos tablas nuevas, `semanas` y `semana_pilotos`, cerradas a los miembros. Se aplica sola y no toca los datos que ya hay.

### Interno

- Las cuentas de retos, prestigio, licencias y ELO viven en `src/retos.js`, iguales para Windows y el iPhone, con su propia prueba.

## [1.46.2] - 2026-12-27

### En corto

- **Avisos en el iPhone más seguido**: ahora llegan si la otra persona llevaba 5 minutos o más sin RaceHub. Antes era media hora.
- **Prueba tus avisos**: en Inicio hay un botón que manda uno a tu iPhone y te dice si salió bien o qué falta.

### Nuevo

- **«Probar aviso en mi iPhone»**, en Inicio: manda un aviso solo a tu celular y explica el resultado: si se envió, si faltan encenderlos o si hay que volver a activarlos.

### Cambios

- El aviso al iPhone sale cuando alguien llevaba 5 minutos o más sin RaceHub abierto. Después de una actualización, la espera de media hora hacía que no llegara.

## [1.46.1] - 2026-12-26

### En corto

- **Reto del día**: una vuelta más lenta ya no puede reemplazar tu mejor tiempo.
- **Nombres en el campeonato**: con internet lento, un pedido de repetir una fecha podía decir «tu amigo» en vez del nombre. Ya no.
- **Avisos en el iPhone** (de la 1.46.0): enciéndelos en Más → Avisos para saber cuándo alguien abre RaceHub en su PC.

### Arreglos

- Reto del día: con internet lento, una vuelta peor podía quedar guardada en lugar de tu mejor tiempo. Ahora solo se cambia si mejoras.
- Si los nombres de los perfiles llegaban después que el campeonato, la pantalla se quedaba con «tu amigo». Ahora se corrige sola en cuanto llegan.

### Base de datos

- La base ya no acepta un tiempo del reto igual o peor que el que tienes. Se aplica sola y no cambia los tiempos guardados.

## [1.46.0] - 2026-12-26

### En corto

- **Aviso en el iPhone**: cuando alguien abre RaceHub en su PC, a los demás les llega un aviso al celular para sumarse a correr.
- **Cómo activarlo**: en el iPhone, abre RaceHub, entra a Más y enciende «Cuando alguien se conecte».

### Nuevo

- **Avisos en el iPhone**: al abrir RaceHub en la PC, a los demás les llega «… está en línea. Abre RaceHub en tu PC y súmate a correr». Cada quien los enciende en
  Más → Avisos. Necesita iOS 16.4 o más nuevo y tener RaceHub en la pantalla de inicio.
- **Sin molestar**: no llega si ya tienes RaceHub abierto en tu PC, ni cuando alguien cierra y vuelve a abrir la app antes de media hora.

### Base de datos

- Tabla nueva `avisos` (a qué celulares avisar). Se aplica sola y no toca los datos que ya hay.

## [1.45.0] - 2026-12-26

### En corto

- **Quién está en línea**: arriba, junto a tu nombre, ves si los demás tienen RaceHub abierto o si ya están manejando.
- **Aviso cuando se conectan**: Windows te avisa cuando alguien abre RaceHub. Si no lo quieres, lo apagas en Inicio.

### Nuevo

- **Quién está en línea** (en Windows): junto a tu nombre sale quién tiene RaceHub abierto y quién está manejando. En Inicio ves también hace cuánto se conectó
  cada uno por última vez. Los dos necesitan esta versión.
- **Aviso cuando alguien se conecta**: sale una notificación de Windows, aunque RaceHub esté minimizado. No te interrumpe si estás manejando ni se repite si a la
  otra persona se le va el internet un momento. Se apaga en Inicio, en «Avisarme cuando se conecten».

### Base de datos

- Tabla nueva `presencia` (una fila por cuenta: la última hora y si está manejando). Se aplica sola y no toca los datos que ya hay.

## [1.44.0] - 2026-12-26

### En corto

- **Reto del día**: cada día salen una pista y un auto, los mismos para todos. Marca tu mejor vuelta y mira quién gana más retos.
- **También en carrera**: levanten la carrera del reto y corran los dos con el mismo auto.
- **Qué hay de nuevo**: cuando RaceHub se actualice, te cuenta aquí qué cambió.

### Nuevo

- **Reto del día** (pestaña Reto, en Windows): cada día una pista y un auto que tienen instalados todos, iguales para todos. No repite los de los últimos retos.
  En Inicio ves el de hoy, tu tiempo y a cuánto estás del primero.
- **Contrarreloj del reto**: abre el juego en vuelta rápida, con el fantasma de tu mejor vuelta y la misma hora, clima y temperatura para todos. Al cerrar el
  juego se guarda tu mejor vuelta sin cortes. Puedes intentarlo las veces que quieras durante el día; sin internet, el tiempo se sube después.
- **Carrera del reto**: un botón levanta el servidor con esa pista y el mismo auto para los dos. Cuenta en el marcador como cualquier carrera y el ganador queda
  en el reto de ese día.
- **Tres tablas del reto**: los tiempos de hoy en orden, cuántos retos ha ganado cada uno y el histórico con los tiempos de cada día. Gana el reto quien tenga
  la mejor vuelta cuando termina el día.
- **Qué hay de nuevo**: la primera vez que abres una versión nueva, RaceHub te cuenta en pocas líneas qué trae. Si te saltaste versiones, salen todas. Para
  volver a verlo, toca «Qué hay de nuevo» al final de la pantalla.

### Arreglos

- En el tema claro, la placa «P1» del ganador casi no se veía en En pista, Manejar y Sortear.

### Base de datos

- Tablas nuevas `retos` y `reto_tiempos`. Se aplican solas y no tocan los datos que ya hay.

### Interno

- El changelog lleva una sección «En corto» por versión: es el texto que enseña la app. `npm run check` la exige.

## [1.43.0] - 2026-12-24

### Nuevo

- **RaceHub ahora es solo para ustedes**: aunque alguien más logre crear una cuenta, no ve ni cambia nada hasta que se le dé acceso. Las cuentas que ya usan la
  app siguen igual, sin hacer nada.
- **Más cuidado al instalar mods**: si un archivo trae programas (.exe, .bat, accesos directos), no se instalan y te lo dice; si trae librerías que el juego va a
  ejecutar, te avisa antes. Los archivos hechos para llenar el disco o escribir fuera de su carpeta se rechazan.

### Cambios

- Unirme solo entra a servidores de Radmin VPN, de otra VPN o de tu red. Un anuncio con una dirección de internet no se abre.
- El servidor de carrera lleva una clave de administrador distinta cada vez.
- Las contraseñas nuevas llevan al menos 12 caracteres. La que ya tienes sigue sirviendo. Al cambiarla, tus otros equipos la van a pedir.
- La página de resultados ya no usa letras de Google: carga todo de un solo lugar.

### Arreglos

- **Las confirmaciones en Windows esperan tu respuesta.** Al borrar una práctica, cerrar el juego, cerrar otro servidor o reemplazar un perfil de controles, la
  acción se hacía aunque dijeras que no.
- «Cerrar sesión aquí» cerraba la sesión en todos tus equipos; ahora solo en ese. Y si no hay internet, también borra la sesión.
- Una práctica con datos dañados ya no deja en blanco la pantalla de Análisis.
- Correcciones de seguridad en toda la app: lo que llega de la nube, de un archivo o del juego se revisa antes de usarse.

### Base de datos

- Lista de cuentas con acceso (`miembros`) y reglas más estrictas en todas las tablas. Se aplica sola y no borra ni cambia datos.

### Interno

- Pruebas de ataque automáticas (base, interfaz, archivos y el programa ya compilado) antes de publicar, revisión semanal de librerías y pipeline con versiones fijas.

## [1.42.0] - 2026-12-24

### Nuevo

- **Si a alguien se le va la conexión en el campeonato**, la fecha ya no se pierde. RaceHub ve quién se desconectó, en qué vuelta y cómo iban, y propone:
  repetir la fecha si iban antes del 75 % de la carrera, o contarla con las posiciones de ese momento si ya lo habían pasado. Los dos confirman lo mismo
  (o eligen otra cosa) desde Windows o desde el iPhone; mientras tanto la fecha queda en revisión y sin puntos.
- Cada piloto tiene **2 repeticiones por campeonato**. A la tercera, la carrera cuenta como terminó.
- **Repetir una fecha ya corrida**: en el menú ⋯ de la fecha. También hace falta que los dos estén de acuerdo.
- **El ingeniero ahora te habla de tu rival**: a cuántos segundos va adelante o atrás, si le ganas tiempo o se te va, cuándo atacar o defender, si se
  equivocó, si viene lento o si perdió la conexión. Funciona en las carreras del servidor de RaceHub, para los dos, en modo Todo.
- El tablero de En pista muestra la distancia con el de adelante y el de atrás.

### Cambios

- Las carreras que se repiten salen aparte en Resultados y no cuentan para el marcador, los récords ni el análisis.

### Arreglos

- En el tema claro, las siluetas de las pistas casi no se veían en Pistas, en el calendario del campeonato ni al calificar.

## [1.41.0] - 2026-12-24

### Nuevo

- **Pantalla de Inicio** en Windows: pone en grande lo que toca hacer ahora. Si hay un servidor arriba, unirte; si hay campeonato, correr la fecha
  que sigue; si no, sortear. Abajo ves el marcador y la última carrera.
- **Manejar en un paso**: vuelve a lo último que corriste, a una de tus combinaciones más usadas, o toca Sorpréndeme para una que no has corrido
  hace rato. Los filtros quedan plegados, y puedes seguir eligiendo pista y auto a mano.
- **Nombres de curvas**: Análisis → Avanzado usa los nombres que trae cada pista en el juego (Tamburello, Traliccio, 130R…). Tus prácticas de antes
  se actualizan solas. Si la pista no trae nombres, la curva sigue con su número.
- **Ordenar tus descargas** en Contenido: eliges tu carpeta, RaceHub revisa cada .zip, .7z o .rar por dentro y separa lo que ya tienes instalado de lo
  nuevo. Puedes instalar desde ahí mismo. No borra ni reemplaza nada, y se puede deshacer.
- **Aviso de CSP**: si la pista o los autos piden una versión de Custom Shaders Patch más nueva que la de alguno de los dos, lo ves al sortear, en la
  fecha del campeonato, en En pista y antes de entrar al servidor.

### Cambios

- **Íconos** en las pestañas, en Sortear · Campeonato · Elegir, en los accesos de Inicio y en tus descargas, para ubicarte más rápido.
- **App del iPhone y iPad**: baja una cuarta parte menos al abrir o actualizarse, y abre más rápido. Se ve y funciona igual.
- **Windows**: arranque más liviano, y al salir de Pistas o Autos la app suelta esa lista en vez de dejarla cargada.

### Arreglos

- En el tema claro, la silueta de la pista que sigue en el campeonato casi no se veía.

## [1.40.0] - 2026-12-24

### Nuevo

- **Voces nuevas** para el ingeniero, de hombre y de mujer, más naturales. Siguen viniendo dentro de la app: sin internet ni servicios de pago.
- **Ingeniero más completo** en modo "Todo": te dice a cuántas décimas quedaste de tu mejor vuelta o cuánto la bajaste, un consejo corto de la curva
  donde más perdiste, tu posición, cuánto tiempo queda, para cuántas vueltas tienes gasolina y cuándo las llantas ya están listas.
- **Te anima según cómo vas**: con buen ritmo, cuando te cuesta, si vienes mejorando tu vuelta y en las últimas vueltas. Las frases cambian para no
  repetirse, y no te pide más si vas con las llantas quemadas o sin gasolina.
- **También te dice las cosas claras**: si entraste pasado, si descuidas las salidas, si haces un trompo o te sales otra vez, sin adornos.
- **Reporte de daños**: te dice dónde fue el golpe y si es leve o fuerte.
- **Botones para el ingeniero** en Manejar → Volante, pedales y botones → Botones: uno para silenciarlo o activarlo y otro para cambiar entre
  Todo, Solo lo urgente y Coach, sin salir del juego.

## [1.39.3] - 2026-12-24

### Cambios

- **iPhone y iPad**: tus datos guardados aparecen apenas abres la app, sin esperar a la nube, y la app pesa menos. Al abrirla ya no se baja completa si no cambió.
- **Con el juego abierto**, RaceHub deja de dibujar cuando Assetto Corsa le tapa la ventana: toda la gráfica queda para el juego. El ingeniero,
  el coach y la grabación siguen igual.
- **Abrir la app en Windows** es más liviano: las fotos cargan solo cuando las ves, las letras vienen dentro de la app (ya no dependen de internet),
  y las listas de Pistas y Autos se arman al abrirlas.
- **Revisar tu contenido** (autos, pistas y colores) es mucho más rápido, y las fotos de tus mods se guardan en vez de rehacerse en cada arranque.
- Los resultados del servidor que ya están en la nube no se vuelven a leer cada vez que abres la app, y las prácticas y carreras solo bajan lo nuevo.
- Resultados y Autos abren más rápido, y las voces del ingeniero ocupan la mitad de memoria.

### Arreglos

- En el iPhone, al volver a la app después de un rato, ahora sí aparecen las carreras nuevas sin tener que cerrarla y abrirla.
- Si llegaba una práctica mientras la app estaba cargando otras, podía no aparecer hasta la siguiente vez.

### Interno

- Pruebas nuevas de arranque: iPhone con la red colgada, sin `supabase.js` y al volver a la app; Windows sin releer resultados y con el juego encima.

## [1.39.2] - 2026-12-24

### Nuevo

- El ingeniero te avisa si los **frenos están muy calientes** (en los autos que simulan su temperatura) y, al salir de boxes, si llevas las
  **llantas frías**.

## [1.39.1] - 2026-12-24

### Nuevo

- El ingeniero te avisa **en el momento si estás quemando las llantas**, aunque no vayas en una recta. También te dice si siguen muy calientes,
  cuando ya se recuperaron y cuando se están gastando.
- El coach te dice **cuántos metros** frenar antes o después, y al empezar cada vuelta, en qué curva perdiste más.

### Cambios

- **Aviso de boxes por gasolina**: ahora te lo recuerda antes de las últimas tres curvas, no casi en la meta.
- El ingeniero aprende las rectas de la pista y habla donde cabe la frase completa.
- En Análisis avanzado, la lista de sesiones va agrupada por pista y con nombres más cortos.

### Arreglos

- **El modo coach casi no hablaba**: en pistas donde se cruza la meta muy rápido descartaba tus vueltas guardadas, y a veces también las que ibas dando.
- **Los avisos del ingeniero se perdían** si no encontraba una recta a tiempo. Ahora esperan y se repiten si sigue pasando.
- **Las prácticas tardaban en subir** o se quedaban para la próxima vez que abrías la app. Ahora suben al terminar y te avisa cuando están.
- El análisis de prácticas corría las curvas unos 100 metros y dejaba fuera algunas vueltas en esas mismas pistas. Tus prácticas se vuelven a
  calcular solas la primera vez que abras esta versión.

## [1.39.0] - 2026-12-23

### Nuevo

- **Volante, pedales y botones sin Content Manager**, en Manejar: asigna cada pedal pisándolo, cada botón apretándolo, la cruceta, el teclado, el
  control y la palanca en H. Ves todo moverse en vivo, ajustas la fuerza del volante y usas los mismos perfiles de Content Manager. Guarda una copia
  antes de tocar nada y se puede deshacer. Si Windows cambia el orden de tus aparatos, te avisa y lo corrige.
- **Modo coach** del ingeniero de carrera, en En pista: antes de cada curva te dice cómo frenar y en qué marcha, y un tono suena justo donde toca
  frenar. Se guía por tu vuelta ideal o por tu mejor vuelta con ese auto en esa pista. Si perdiste tiempo ahí la vuelta anterior, te dice qué cambiar.

### Cambios

- **Aviso de gasolina**: ahora te avisa en la vuelta en que hay que parar, te lo recuerda poco antes de la entrada a boxes y, al entrar, te dice
  cuántos litros te faltan. Si no te alcanza ni para terminar la vuelta, también te lo dice.

## [1.38.0] - 2026-12-23

### Nuevo

- **Límite de FPS** en Manejar → Gráficos y ayudas del juego, con la frecuencia de tu monitor entre las opciones.

### Cambios

- Al salir del juego, tus tiempos aparecen en cuanto el juego los guarda, sin esperar a que termine de cerrarse, y la app nota el cierre
  en cerca de un segundo (antes podía tardar un minuto).
- El número de versión, abajo a la derecha, vuelve a ser solo el número, sin recuadro. Si lo tocas, busca actualizaciones.

### Arreglos

- Una práctica ya no se parte en dos si tu nombre está escrito con otras mayúsculas en Telemetrick y en el juego.
- **"Abrir Steam" no hacía nada.** Ahora sí lo abre y el aviso se quita solo cuando Steam ya está abierto.

## [1.37.1] - 2026-12-23

### Arreglos

- **La app abría vacía** (sin perfil, campeonato ni historial) si tenías marcada la opción "Solo lo del listado oficial". No se borró nada.
- Un ajuste guardado dañado, una pista que ya no está instalada o un dato raro en la nube ya no detienen la app.

### Nuevo

- **Avisos cuando algo falla**: si una pantalla no se puede mostrar, te lo dice ahí mismo con Reintentar y las demás siguen funcionando.
- **Sin conexión con la nube**: sale una barra y la app reintenta sola. Mientras tanto ya no parece que no tuvieras campeonato ni historial.
- Si la app no termina de cargar, puedes buscar la actualización, volver a los ajustes de fábrica o copiar el detalle (sin correos ni claves).

## [1.37.0] - 2026-12-22

### Nuevo

- **Ingeniero de carrera con voz** (Windows, En pista): te avisa mientras manejas si no te alcanza la gasolina, si las llantas siguen frías o se
  están calentando, cuál fue tu mejor vuelta y cuántas faltan. Habla casi siempre en las rectas. Escoges voz de hombre o de mujer, el volumen y
  cuánto habla. Viene apagado; las voces van dentro de la app y no usan internet.

## [1.36.0] - 2026-12-22

### Nuevo

- **Tu auto en vivo** (Windows, En pista): mientras manejas ves marcha, velocidad, pedales, tiempos, diferencia contra tu mejor vuelta,
  temperatura, presión y vida de las llantas, golpes, y si la gasolina alcanza para terminar. No hay que instalar nada.
- **RaceHub graba tus sesiones solo**: si Telemetrick no exporta una carrera, igual queda en tu análisis. Si Telemetrick sí la exportó, se usa
  la suya, que además trae el balance del auto.
- **Hoy** (iPhone y iPad): al abrir la app ves quién va ganando, la última carrera, la próxima fecha, el último récord y los momentos.
- **Detalle de cada carrera** (iPhone y iPad): qué pasó en una frase, la brecha y los tiempos vuelta por vuelta.

### Cambios

- En el iPhone y el iPad, las carreras van por mes, con filtro por pista y por quién ganó.
- Análisis quedó en tres partes: Pistas, Pilotos (ahí están también marcas y categorías, ya en tarjetas) y Mi manejo, que abre con tus propias prácticas.
- Las tarjetas de Análisis empiezan con la conclusión; la explicación del cálculo se abre si la quieres. También en Windows.
- En el iPad acostado, la lista queda a la izquierda y el detalle a la derecha.
- Los filtros de Mi manejo se juntaron en un botón, y lo que se toca es más grande.

## [1.35.0] - 2026-12-22

### Nuevo

- **Carreras de noche**: en Opciones del servidor ahora puedes elegir cualquier hora, también de noche y al amanecer. Las luces van encendidas.
- **Clima sorpresa**: elige "Sorpresa: sol, nubes o niebla" o "Sorpresa: puede llover" y el clima cambia una o dos veces durante la carrera, en
  un momento al azar que nadie sabe. Las dos PCs necesitan Custom Shaders Patch; la app avisa si a alguien le falta.

### Cambios

- **Un solo lugar para unirse**: el botón verde de arriba lleva a En pista, donde Unirme quedó arriba de todo. El aviso flotante sale una sola
  vez, no tapa las pestañas y se va solo a los 20 segundos.
- En pista muestra el estado de la carrera como una línea de avance.
- Los pilotos salen con sus nombres de perfil en vez de "Yo" y "Mi amigo".
- "Qué tan parejos" ya no tacha las opciones que no elegiste. Si con tus filtros un nivel no tiene autos, se apaga y dice por qué.
- El letrero para armar un campeonato solo sale si nunca han armado uno.
- **La app web ahora se adapta al iPad**: en horizontal tiene barra lateral y el campeonato muestra la tabla y el calendario lado a lado; en vertical
  usa todo el ancho, con las tarjetas en columnas. También funciona con la pantalla dividida.
- App del iPhone más liviana: al abrir baja solo las carreras y prácticas nuevas, y la página pesa menos.

### Arreglos

- **Vueltas calculadas por tiempo**: un trompo o una reparación larga hacía creer que la pista era más lenta y salían vueltas de menos; con un
  auto que no está en la lista quedaban siempre 3 vueltas; si ya habían corrido ahí con otro auto, podía tomar de referencia uno muy distinto
  (un F1 para un GT3), y las variantes cortas usaban un largo aproximado. Ahora usa el ritmo sin accidentes, el auto más parecido y el largo real.
- Las vueltas del sorteo a la vista se recalculan cuando terminan de cargar las carreras y las prácticas.

### Interno

- Las versiones nuevas ya no llevan el puente para la app vieja de Electron.

## [1.34.1] - 2026-12-19

### Cambios

- Campeonatos: solo quien armó el campeonato puede levantar el servidor de sus fechas. Los demás ven "Entrar a esta fecha": abre En pista con la fecha, sin el botón de Levantar servidor, y cuando el anfitrión la levanta entran con Unirme.
- "Levantar el servidor solo" tampoco arranca el servidor en una fecha de un campeonato que no armaste.
- Los campeonatos viejos sin dueño conocido los puede seguir levantando cualquiera.

## [1.34.0] - 2026-12-19

### Cambios

- Pestañas más simples. Arriba quedan **Carrera**, **En pista** y **Manejar**; después Resultados, Análisis, Pistas, Autos, Contenido e Historial.
- **Carrera** junta Sorteo, Campeonato y Carrera rápida en un selector: **Sortear · Campeonato · Elegir**. Recuerda el último que usaste.
- **Sortear**: arriba solo van los pilotos, el modo de autos y el botón. Los filtros y las opciones (listado oficial, variar, calificaciones, no repetir) van plegados, con un resumen de una línea.
- **Campeonato**: la fecha que sigue sale en grande arriba, con sus autos y "Correr esta fecha". Cambiar la pista o los autos de una fecha está en el menú **⋯** de esa fecha; pausar y abandonar, en el **⋯** del campeonato. Armar uno nuevo va en tres pasos: nombre y fechas, autos, puntos.
- **Elegir** (antes Carrera rápida): el botón ahora dice "Preparar carrera" y te lleva a En pista. El servidor solo se levanta si tienes marcado "Levantar el servidor solo".
- **Práctica juntos**: la "Práctica en línea" de Manejar pasó a En pista. Levanta una práctica en la pista de la carrera que tienes preparada, con sus autos, y la del otro sale ahí con Unirme.
- **Manejar** queda para correr a solas: práctica, carrera contra la IA, vuelta rápida y gráficos y ayudas. La tarjeta flotante de un servidor del otro ahora también sale ahí.

## [1.33.0] - 2026-12-19

### Nuevo

- Pestaña **En pista** (solo app de Windows): una sola tarjeta para correr la carrera, venga del Sorteo, de una fecha del Campeonato o de Carrera rápida. Trae la silueta de la pista, la foto de cada auto con su piloto y su color, las vueltas, los minutos, el récord y de dónde viene ("Sorteo", "Campeonato · fecha N", "Elegida").
- Estado en vivo arriba de la tarjeta: servidor arriba, esperando, corriendo y resultado. Al terminar la carrera sale el ganador, la diferencia con el 2.º y, si es del campeonato, "Cuenta para la fecha N" con un botón a Campeonato.
- Si tu amigo levanta la carrera, En pista te muestra la suya sola, con tu auto marcado ("Te tocó") y el botón Unirme.

### Cambios

- "Correr fecha N" (Campeonato y la barra del Sorteo) y "Arrancar servidor" de Carrera rápida abren En pista en vez de saltar al Sorteo. Después de sortear, el botón **En pista →** te lleva ahí.
- Las opciones del servidor (minutos, clima, hora, temperatura, espera, el tiempo avanza, levantar solo) y los botones Levantar servidor, Entrar a mi servidor y Detener pasaron del Sorteo a En pista. Las opciones van plegadas, con un resumen de una línea.
- El chip "Unirme a …" y "Servidor arriba" de arriba llevan a En pista. La tarjeta flotante de una carrera ahora muestra la silueta y la foto de tu auto, y "Ver la carrera" abre En pista.

## [1.32.0] - 2026-12-16

### Nuevo

- Análisis avanzado → "Tu ADN de piloto": medidor nuevo, **Frenada**. Mide cuánto de tu frenada ya va con el volante girado (soltar el freno poco a poco mientras entras a la curva). Lo ideal es más o menos entre 20 % y 40 %; trae su "Qué es lo ideal" y, si te vas mucho a un lado, un consejo en "Lo que más se repite".
- Tus prácticas y carreras se vuelven a procesar y subir solas una vez al abrir la app, para medir la frenada en todas.

## [1.31.3] - 2026-12-16

### Cambios

- Análisis avanzado → "Tu ADN de piloto": la etiqueta de cada medidor ya no dice qué tan seguros son los datos (eso confundía: "Alta" en Uso de ayudas parecía que usabas demasiadas). Ahora dice **Bien**, **Cerca** o **A trabajar**, y el arco marca en verde la zona ideal. "Dónde arriesgas" es estilo y dice **Equilibrado** o **Tu estilo**.
- Cada medidor tiene "Qué es lo ideal", con la explicación de hacia dónde conviene estar y por qué. La confianza de los datos pasó al final de "Por qué".

## [1.31.2] - 2026-12-16

### Arreglos

- Análisis avanzado: la telemetría grabada durante una carrera (del sorteo o de una fecha del campeonato) ya no dice "Práctica libre": dice "Carrera" o "Carrera del campeonato · fecha N", y en el selector sale marcada como carrera.
- Esas sesiones de carrera ya no cuentan como práctica en "Práctica contra carrera", en la ficha de la pista ("En práctica libre") ni para calcular las vueltas del sorteo, así no se compara una carrera contra sí misma.
- Análisis avanzado: al salir de "Comparar pilotos" el selector de sesiones ya no se queda con solo unas pocas (se quedaba filtrado por la pista que usaste para comparar), y "Todas las prácticas de …" siempre muestra a todos los pilotos.

## [1.31.1] - 2026-12-16

### Arreglos
- **La telemetría de las carreras en línea (campeonato, servidor) ya se sube.** En esas sesiones Telemetrick anota la distancia
  acumulada de toda la sesión y RaceHub no reconocía ninguna vuelta, así que no subía nada. Ahora se leen bien y las carreras que ya
  corriste se procesan y suben solas al abrir la app (también se vuelven a procesar las prácticas, una sola vez).

## [1.31.0] - 2026-12-16

### Cambios
- **Más tiempo antes de largar**: nueva opción "Espera antes de largar" en el servidor (1, 2, 3 o 5 minutos; 3 por defecto). Antes era
  1 minuto desde que se levantaba el servidor, y al que entraba por Radmin casi no le alcanzaba.
- **Buscar actualizaciones a mano**: toca la versión abajo a la derecha ("Buscar actualizaciones"). Si hay una nueva la baja y te
  ofrece "Reiniciar y actualizar"; si no, te dice que ya tienes la más nueva.
- **Unirme también en la pestaña Campeonato**, arriba, cuando el otro tiene un servidor arriba.
- **Pistas menos repetidas**: una pista que salió hace poco tarda más en volver con todas sus chances (hasta pasar por la mitad de las
  pistas que tienen), las que más se han corrido últimamente pesan menos, y el sorteo ya cuenta las fechas que faltan de los campeonatos.
  Los campeonatos nuevos prefieren pistas que no han salido si tienes marcado "No repetir pista hasta pasar por todas".

## [1.30.1] - 2026-12-16

### Cambios
- **Unirte al servidor del otro siempre a la mano**: botón "Unirme a …" arriba, junto a las pestañas, en cualquier pantalla, y la
  misma opción en el Sorteo debajo de los botones del servidor. Además del aviso flotante.
- **Eliges con qué auto entras** en el aviso y en el Sorteo: la lista marca "te tocó" y de quién es cada auto. Lo que elijas se recuerda,
  así la próxima carrera ya sabe cuál de los pilotos del sorteo eres tú.

## [1.30.0] - 2026-12-16

### Nuevo
- **Instalar CSP desde RaceHub**: bájalo de su página oficial (enlace en Contenido) y suelta el .zip en la ventana. RaceHub muestra
  qué versión trae y cuál tienes, lo copia a la carpeta del juego y guarda lo que reemplaza en `racehub-respaldo`. Al terminar, tu
  amigo ve tu versión nueva en Contenido.
- **Paquetes para la carpeta del juego**: Sol, apps de Lua o los ajustes de CSP que traen algunos autos y pistas (carpetas `extension`,
  `apps`, `content\weather`) ahora también se instalan soltando el archivo, con respaldo de lo que se reemplaza.
- **Climas de Sol en el servidor y en Manejar**: la lista de clima incluye los de Sol que tengas instalados (lluvia, niebla, tormenta…),
  y avisa si a tu amigo le falta ese clima. Nueva opción "El tiempo avanza" (×2 a ×16) para que la luz cambie durante la sesión.
- **Gráficos y ayudas sin Content Manager** (Manejar → "Gráficos y ayudas del juego"): resolución, pantalla completa, VSync,
  antialiasing, sombras, reflejos, post-proceso; ABS, control de tracción, estabilidad, cambios y embrague automáticos, línea ideal,
  daño, consumo, desgaste y más. Solo cambia lo que ya está en tus archivos del juego y guarda una copia antes del primer cambio.
  Los controles del volante siguen en el lanzador de Kunos.

- **Entrar a mi servidor** en el Sorteo: quien levanta el servidor de la carrera entra con un clic, con el auto y el color que le tocaron.

### Arreglos
- Levantar el servidor ya no falla con "el archivo está siendo utilizado por otro proceso": solo copia lo que cambió, y si hay otro
  servidor abierto (uno que quedó de antes o el de Content Manager) te avisa y te ofrece cerrarlo.
- "Viene con el juego" reconoce también los autos y pistas originales que no empiezan con `ks_` (BMW M3, Ferrari 458, Lotus, Pagani,
  Imola, Monza, Spa…).
- Con los nombres del sorteo "Yo" y "Mi amigo", Unirme ya sabe qué auto te tocó.

### Base de datos
- Columna nueva `inventories.weather` (climas instalados en cada PC): migración `20261216220000_climas_instalados.sql`.

## [1.29.0] - 2026-12-16

### Nuevo
- **Unirme a la carrera del sorteo** con el auto y el color que te tocaron (puedes cambiar de auto en Manejar si quieres otro).
- **Aviso flotante cuando tu amigo levanta un servidor**: sale abajo a la derecha en cualquier pestaña, con **Unirme** para entrar
  directo y **Ver** para ir a Manejar. Lo cierras con ✕ y se quita solo cuando apaga el servidor. Si RaceHub está minimizado, la barra
  de tareas parpadea.
- La carrera del sorteo también se anuncia: tu amigo la ve y entra con Unirme, igual que en la práctica en línea.
- Servidor de carrera con **hora del día** (8:00 a 18:00) y **temperatura**, además del clima.
- **Solo lo del listado oficial** en Filtros y ajustes: sortea únicamente pistas y autos del listado (más lo que viene con el juego).
- **Versión de Custom Shaders Patch** de cada uno en Contenido: avisa si alguien tiene una más vieja o si tiene autos o pistas que piden
  un CSP más nuevo que el suyo.
- **Borrar una práctica** desde Análisis → Avanzado (solo las que subiste tú). Esa PC no la vuelve a subir.

### Cambios
- Los pesos del índice de rendimiento se guardan en tu cuenta: los ves iguales en Windows y en el iPhone.
- Lo que viene con el juego se reconoce solo (autor Kunos o carpeta `ks_` sin autor) y sale como "Viene con el juego".
- Vuelve "Fuera del listado" al final de Contenido (cerrado): lo que alguno tiene instalado y no está en el listado.

### Base de datos
- Columna nueva `servers.assign` (qué auto y color le tocó a cada piloto en la carrera del sorteo): migración `20261216213000_servidor_autos_por_piloto.sql`.
- Migración `20261216210000_csp_kunos_pesos.sql`: columnas `inventories.csp`, `inventories.kunos` y `profiles.idx_w`. Solo agrega
  columnas; se aplica sola al juntar en `main`.

## [1.28.0] - 2026-12-16

### Nuevo
- **Instalar contenido desde RaceHub**, sin Content Manager: arrastra a la ventana el .zip, .7z o .rar que bajaste (o la carpeta
  ya descomprimida), o usa "Elegir archivos…" en Contenido. Antes de copiar nada te muestra qué trae (autos, pistas y colores, con
  foto o trazado, versión y tamaño) y si ya lo tienes. Si reemplazas algo, la versión anterior se guarda en
  `assettocorsa\racehub-respaldo`. Al terminar vuelve a leer tu carpeta: lo nuevo sale en el sorteo, en Manejar y en la lista de tu
  amigo. Los colores solo se instalan si tienes el auto. Las carpetas `extension` (CSP) y `apps` no se instalan; te avisa si vienen.
- Los .rar se abren con 7-Zip si lo tienes instalado (si no, con lo que trae Windows).

### Cambios
- Soltar archivos de resultados (…_RACE.json) sigue funcionando: ahora se pueden soltar en cualquier parte de la ventana.

## [1.27.0] - 2026-12-16

### Nuevo
- Manejar → **Práctica en línea entre los dos**: cuando uno levanta el servidor de práctica, la app del otro lo ve al momento
  (arriba en Manejar y con una notificación): quién lo levantó, pista, autos y desde qué hora. Con **Unirme** revisa que el
  servidor responda por Radmin, que tengas la pista y el auto, y abre el juego directo en ese servidor. Si tienes varios de sus
  autos, eliges con cuál. El aviso se quita solo al apagar el servidor.
- Análisis → Avanzado → Comparar pilotos: **mapa de dónde gana cada uno**. La pista va pintada tramo por tramo del color de quien
  saca tiempo ahí (más intenso = más diferencia, gris = parejo), con las curvas marcadas y el total que gana cada uno.

### Base de datos
- Tabla nueva `servers` (servidores activos): migración `20261216180000_servidores_activos.sql`, se aplica sola al publicar.

## [1.26.0] - 2026-12-16

### Nuevo
- Manejar → Carrera contra la IA: **pilotos de verdad como IA**. Puedes meter a "George (IA)" (o a ti mismo) entre los rivales:
  lleva su nombre y un nivel de IA calibrado para ir a su ritmo (cuánto más rápido o lento es que tú en sus carreras juntos, primero
  en esa pista) y una agresividad según cuánto choca. El nivel se afina solo con cada carrera contra la IA que corres. Copia su
  ritmo y su carácter, no su forma de manejar.
- Las carreras contra la IA guardan el nivel de cada rival, para esa calibración.
- Análisis → Avanzado: **filtros** por piloto, pista y auto arriba de la lista de prácticas (también filtran la vista general).
- Análisis → Avanzado: **Comparar pilotos**. Eliges pista (y auto, si quieres) y ves quién va más rápido (mejor vuelta, ideal,
  ritmo, variación, velocidad máxima), el ritmo de cada uno práctica por práctica con su tendencia, las dos mejores vueltas
  encimadas (velocidad, diferencia acumulada, acelerador y freno) y curva por curva dónde gana cada uno.

## [1.25.0] - 2026-12-16

### Nuevo
- Análisis → Avanzado → Ritmo: **Tu progreso en una pista**. Eliges una pista con un auto como referencia y ves, práctica por
  práctica, todas tus vueltas lanzadas y su promedio con la línea de tendencia (diagrama de dispersión), y otro diagrama de ritmo
  contra constancia (abajo a la izquierda = rápido y parejo). Arriba: cómo cambió tu ritmo promedio, tu constancia, tu velocidad
  máxima media y cuánto bajas por práctica.

## [1.24.1] - 2026-12-16

### Nuevo
- Las carreras contra la IA de Manejar ahora se guardan: salen en Resultados, en una sección aparte "Contra la IA" (también en el
  iPhone y la página), con posiciones, mejor vuelta y todas tus vueltas. No cuentan para el marcador, el campeonato ni los hitos
  contra tu amigo. La última que corriste se sube sola la próxima vez que entres a Manejar.

## [1.24.0] - 2026-12-16

### Nuevo
- Manejar → **Práctica en línea**: levanta desde ahí un servidor solo de práctica con la pista, la variante y tu auto (o tu auto y
  otros parejos para escoger), la duración (se vuelve a empezar sola), las plazas, la hora, el clima y la temperatura. Te muestra la
  dirección de Radmin para que tu amigo entre desde Content Manager, te avisa si le falta la pista o algún auto, y "Entrar a mi
  servidor" abre el juego ya conectado.
- Manejar: filtros para encontrar más fácil la pista y el auto: buscar por nombre o país, tipo y largo de pista, categoría, marca y
  tracción del auto, "que encajen" entre sí y tus favoritos (4★ o más). Si la búsqueda deja uno solo, se elige solo; "Al azar"
  también respeta los filtros.

### Arreglos
- Manejar: tus tiempos no aparecían al cerrar el juego. El juego a veces se vuelve a abrir solo a través de Steam y la app creía que
  ya había terminado; ahora espera a que de verdad se cierre. Y si la app no estaba abierta (o se cerró) mientras jugabas, al entrar a
  Manejar muestra la última sesión que guardó el juego.
- Manejar → Práctica: los autos de la IA se quedaban estacionados en pits. Era la función de CSP para bajarte a caminar
  ("walking out"), que viene prendida y en práctica deja a la IA parada; RaceHub la apaga solo mientras dura una práctica con IA y la
  deja como estaba al cerrar el juego.
- Análisis → Avanzado: el mapa de "dónde se va el tiempo" y "Todas tus vueltas" se encimaban desde la 1.23.0.

## [1.23.0] - 2026-12-16

### Nuevo
- Pestaña **Manejar**: abre Assetto Corsa directo desde RaceHub, sin Content Manager. Elige práctica (con o sin tráfico de la IA y
  tiempo límite), carrera contra la IA (vueltas, cuántos rivales, nivel, autos parejos al tuyo o el mismo, desde dónde sales y
  clasificación opcional) o vuelta rápida con fantasma; pista, variante, auto y color, hora, clima y temperatura. "Traer el último
  sorteo" pone la pista y tu auto del sorteo. Al cerrar el juego ves tus tiempos ahí mismo. Revisa antes que Steam esté abierto y
  que no haya quedado el juego colgado (y lo cierra si se lo pides), y no deja poner más rivales que lugares en pits.

## [1.22.3] - 2026-12-16

### Cambios
- iPhone: el logo de RaceHub ahora sale en la pantalla para entrar y arriba en "Más". El ícono de la pantalla de inicio cambia
  cuando quitas la app y la vuelves a agregar (así funciona en el iPhone).

## [1.22.2] - 2026-12-16

### Cambios
- La app del iPhone y la página de resultados abren más rápido y gastan mucho menos datos y batería: antes bajaban y leían todas
  las fotos de autos y pistas (unos 6,5 MB) cada vez que abrías; ahora cada foto se baja solo cuando aparece en pantalla y queda
  guardada para la próxima. En una prueba con un teléfono simulado, abrir pasó de bajar 6,5 MB a 0,8 MB, de 5,6 s a 2,3 s hasta
  quedar lista y de 19 MB a 5 MB de memoria.
- Fechas y listas de pistas y autos más rápidas (también en Windows).

## [1.22.1] - 2026-12-16

### Arreglos
- El programa ahora se llama `RaceHub.exe` (antes `sorteo-assetto-corsa.exe`); los accesos directos del menú Inicio y del escritorio
  se cambian solos al actualizar.
- Si tenías la app vieja anclada a la barra de tareas, ese ícono ahora abre RaceHub en vez de quedar roto.
- Se crea el acceso directo de RaceHub en el escritorio (una sola vez: si lo borras, no vuelve).

## [1.22.0] - 2026-12-16

### Cambios
- La app ahora se llama **RaceHub**: en Windows, en el iPhone (al volver a agregarla a la pantalla de inicio) y en la página de
  resultados. Por dentro sigue todo igual: tu cuenta, tus carreras y tus campeonatos.
- Logo e ícono nuevos: un tacómetro con la zona roja y la marca "raceHub" en el encabezado, en el ícono de Windows y en el del iPhone.
- La app de Windows ahora está hecha con Tauri (Rust) en vez de Electron: el instalador pesa una fracción de antes, abre más rápido y
  usa mucha menos memoria mientras juegas. Se ve y funciona igual.
- Se actualiza sola desde la versión anterior: la primera vez instala la nueva, quita la vieja y trae tu configuración, tu sesión, los
  filtros y el historial. No tienes que volver a iniciar sesión ni escoger la carpeta de Assetto Corsa.
- Se instala en tu usuario (sin pedir permisos de administrador). Las actualizaciones van firmadas.

### Interno
- `src-tauri/` (Rust) reemplaza `src/main.js` y `src/preload.js`; `src/tauri/acapp.js` arma `window.acApp` con la misma forma.
  `telemetria.js` corre dentro de la interfaz. El pipeline publica `latest.json` (Tauri) y `latest.yml` (para la app vieja).

## [1.21.1] - 2026-12-16

### Arreglos
- iPhone, Análisis: ya no se cortan los nombres del menú ("Marcas y categorías" queda como "Marcas") y las seis secciones de Avanzado van en dos filas. El encabezado de Avanzado se ve claro en tema claro y el trazado ya no queda blanco sobre blanco.

## [1.21.0] - 2026-12-15

### Nuevo
- Análisis → Avanzado: vista **general** de cada piloto con todas sus prácticas juntas (se elige arriba en el selector). Las mismas seis secciones: cuánto has practicado y cómo vas bajando el tiempo, tu ADN y puntuación promedio, lo que se repite en tu manejo, balance por tracción y llantas por auto, constancia y las curvas que más te cuestan, tus récords e historial, y contra el otro piloto en cada auto y pista.
- Análisis → Pilotos: ahora usa también las prácticas de Telemetrick. Cada piloto tiene su tarjeta con su estilo (balance, forma de curva, dónde arriesga, constancia, ayudas, acelerador), lo que más se repite en su manejo y un botón a su análisis avanzado. La tabla suma vueltas de práctica, variación, lo que te falta para tu vuelta ideal y la puntuación de piloto.
- Práctica contra carrera: en la misma pista, variante y auto, cuánto más lento (o rápido) vas en carrera que en práctica, en mejor vuelta y en ritmo.
- Ficha de pista (Circuitos): tarjeta "En práctica libre" con la mejor vuelta e ideal de cada uno en esa pista y las curvas donde más se pierde.

### Cambios
- Vueltas del sorteo: si nunca han corrido una carrera con ese auto en esa pista pero sí lo practicaron con Telemetrick, las vueltas se calculan con su ritmo de práctica en vez de estimarlas.

## [1.20.1] - 2026-12-15

### Nuevo
- Análisis → Avanzado: si la app no encuentra Telemetrick en tu PC te avisa una vez y te explica cómo instalarlo y configurarlo, con el enlace de descarga. Al final de la pestaña también está la guía, por si tu amigo no ve sus prácticas.
- Llantas: el auto visto desde arriba, con las medidas reales de cada auto (distancia entre ejes y ancho de vía), y cada llanta en tres franjas (exterior, centro, interior) y colores por temperatura (fría, en ventana, caliente).

### Arreglos
- Mapa de "dónde se va el tiempo": colores más claros (gris, amarillo, naranja, rojo) con su leyenda en segundos, y los nombres de curva ya no se encimen.
- Teléfono: el selector "Comparar con" de las trazas ya no se monta sobre el texto.

## [1.20.0] - 2026-12-15

### Nuevo
- **Análisis → Avanzado**: tus prácticas libres con telemetría. La app de Windows encuentra sola los archivos de Telemetrick (app de CSP) en Documentos, los procesa y los sube; los ves también en la página de resultados y en el iPhone.
- Seis secciones por práctica: **Ritmo** (mejor vuelta, vuelta ideal, trazas metro a metro contra cualquier vuelta, mapa de dónde se va el tiempo), **Piloto** (tu ADN en medidores, puntuación por situación, pedales y lo que dicen tus datos), **Auto** (subviraje o sobreviraje, llantas, autos y pistas que mejor te van), **Constancia** (vuelta por curva y consejo por curva), **Récords** (historial, todas las vueltas, cómo se arma tu ideal) y **Comparativa** (tus combinaciones, plan para la próxima tanda y contra el otro piloto curva por curva).
- Recuerda entrar a pits al terminar cada tanda: si sales del juego desde la pista, Telemetrick no guarda el archivo.

### Arreglos
- Tema claro: el selector de pista de la ficha de Circuitos ya se lee bien sobre el recuadro oscuro.

### Base de datos
- Tabla nueva `practices` (migración `20261216041000_practicas.sql`): una fila por práctica (piloto, auto, pista y día) con el resumen y las trazas. Todos leen; cada uno sube, cambia y borra las suyas.

### Interno
- `src/telemetria.js` lee los CSV de Telemetrick y hace el análisis en JavaScript (mismos números que el script de Python que usábamos).

## [1.19.0] - 2026-12-15

### Nuevo
- Catálogo más grande: 94 autos y 16 pistas nuevas con nombre, marca, potencia, peso, foto y silueta. Entre ellos la temporada completa de F1 1991, el BTCC 2024, los TCR, 17 GT4, los Super GT GT500, varios GT3 nuevos, los NSX de los 90, Pikes Peak, Paul Ricard, Kyalami, Donington, Road Atlanta, Sachsenring, Okayama e Interlagos F1 2026.
- Categoría nueva **Turismos**: BTCC, TCR, Super Turismo, STW y los clásicos de grupo A y DTM (BMW M3 E30, Mercedes 190E EVO II, Alfa 155). En modo parejos un turismo solo se empareja con otro turismo.
- Categoría nueva **Super GT (GT500)**: Supra, GT-R, Z y NSX-GT.
- En Análisis, Fórmula se separa en F1 moderna, F1 clásica y fórmulas de formación; en modo parejos no se mezclan entre sí.

### Cambios
- Las categorías nuevas aparecen marcadas en los filtros del sorteo la primera vez que abres esta versión.
- Los GT3 de RSS (Mercedes, Porsche, Aston) ahora cuentan como GT3 en Análisis.

## [1.18.3] - 2026-12-14

### Cambios
- iPhone: la app abre al instante. Se abre desde lo que ya tienes guardado en el teléfono (también tus carreras y el campeonato) y se actualiza sola por detrás.
- iPhone: ya no se ve un momento la pantalla de sorteo de escritorio al abrir.
- Los datos y las fotos cargan en paralelo en vez de uno tras otro.

### Arreglos
- El aviso de "momentos nuevos" ya no sale con toda la historia la primera vez que abres la app en un equipo nuevo.

## [1.18.2] - 2026-12-14

### Cambios
- Hitos: el filtro por tipo de momento ahora es un menú desplegable (se ve mejor en el iPhone).
- El repo en GitHub muestra capturas de cómo se ve la app.

### Arreglos
- Las siluetas de Riverside (todas sus variantes) y Mónaco ya no traen un cuadro blanco encima.

## [1.18.1] - 2026-12-14

### Cambios
- El atajo del campeonato en Sorteo ahora muestra la silueta del circuito y la foto de cada auto de la siguiente fecha.

## [1.18.0] - 2026-12-14

### Nuevo
- Hitos: nueva pestaña en Análisis con los momentos de su historia (primera victoria con una marca o en una pista, victoria número 10, fin de una racha de derrotas, récords personales y absolutos, la carrera más cerrada, foto finish, pases en la última vuelta y remontadas). Cuando pasa algo nuevo, la app te avisa.
- Combinaciones más competitivas: qué pista con qué autos les dio las carreras más peleadas, y qué parejas de autos.
- Evolución del mejor tiempo en la ficha de cada pista: cómo fue bajando tu mejor vuelta, cuándo la hiciste, con qué auto, tu marca anterior, cuánto mejoraste y en cuántos intentos.
- Mejores marcas de cada piloto en Análisis → Pilotos.
- Gráfica de la evolución de la temporada en el campeonato: puntos de cada uno fecha por fecha.
- En Sorteo, si hay campeonato en curso, la siguiente fecha queda a un clic ("Correr fecha N").

### Cambios
- Las pestañas van en orden de lo que más usan: Sorteo, Campeonato y Carrera rápida primero; lo demás después y más discreto.

### Arreglos
- El aviso para calificar pistas y autos al terminar un campeonato ya no sale si ya calificaste todo, y solo muestra lo que te falta.

## [1.17.0] - 2026-12-14

### Nuevo
- Análisis → Circuitos: "Vueltas en pelea" en la ficha de cada pista (qué parte de la carrera estuvieron a 1 segundo o menos) y la diferencia promedio vuelta a vuelta.
- Gráfica "Brecha vuelta a vuelta" con la última carrera en esa pista: ves dónde se abrió o se cerró la pelea.

### Cambios
- Pistas más reñidas: el índice ahora mira toda la carrera y no solo el final. Pesa vueltas en pelea 35 %, diferencia promedio 25 %, diferencia al final en segundos 20 %, cambios de liderato 15 % y reparto de victorias 5 %.
- "Dónde domina cada uno" pasa a "Dónde gana cada uno": salen las pistas donde cada uno ha ganado, de mayor a menor porcentaje, y una ★ si domina.

## [1.16.1] - 2026-12-14

### Arreglos
- Ritmo en el índice de rendimiento ya no sale en 0: se calcula con tus vueltas limpias y tu carrera típica, y ya no cuentan las carreras donde alguien abandonó o se desconectó (más de 10 % de diferencia), que inflaban el promedio.

## [1.16.0] - 2026-12-14

### Nuevo
- Análisis → Pilotos ya funciona (antes solo contaba carreras): índice de rendimiento de 0 a 100 de cada uno, armado con ritmo, consistencia, victorias, resultados y récords, con una barra por cada parte.
- Consistencia de cada piloto: cuánto varían tus vueltas, qué tan lejos queda tu vuelta normal de la mejor, cuántas vueltas caen a medio por ciento de tu ritmo y cuántas haces sin cortar.
- Evolución: una línea con tu regularidad en las últimas carreras y si vas mejorando o empeorando.
- Puedes ver todas las carreras o solo las últimas 15, y cambiar cuánto pesa cada parte del índice.

## [1.15.7] - 2026-12-14

### Nuevo
- Pestaña "Carrera rápida": eliges la pista (y su variante) y el auto de cada piloto, o los pides al azar con "Todo al azar", "Al azar" para la pista, "Autos al azar" o ⟳ por piloto. Opción "Mismo auto para todos".
- Avisa si la pista no es la ideal para esos autos o si los autos no están parejos, pero te deja correr igual.
- "Arrancar servidor" levanta el servidor directo desde la app de Windows; en la versión web prepara la carrera y sus archivos. Solo aparece lo que tienen instalado todos.

## [1.15.6] - 2026-12-14

### Nuevo
- Recomendados nuevos en Contenido: Toyota GR Yaris (de Fuzo, el de los TCR), Lexus LFA Nürburgring Package (de Jerry Wei, gratis) y el paquete de 9 Honda NSX de los 90 (Some1 y Arch, pide CSP).

## [1.15.5] - 2026-12-14

### Cambios
- Listado oficial de Contenido al día: las 11 pistas y 16 autos recomendados que ya instalaste pasan al listado con su enlace de descarga, versión y notas, así tu amigo ve qué le falta y dónde bajarlo.
- Nueva recomendada: Paul Ricard de Strarck3D, la versión que sí es de Assetto Corsa (WTCC, Blancpain, 24 h y práctica).
- Los autos y pistas que vienen con el juego (BMW, Lotus, Ferrari 458, F40, Pagani, Monza, Spa, Mugello, Imola y otros) ya dicen "Viene con el juego" en vez de mandarte a buscarlos.

### Arreglos
- Se quitaron del listado las descargas que no sirven: el Paul Ricard 71-85 (es de rFactor, no de Assetto Corsa), los paquetes de pinturas de URD y RSS que necesitan autos de pago que no tenemos, y el complemento de lluvia de Hockenheim como recomendada aparte (ahora va como nota de la pista).

## [1.15.4] - 2026-12-14

### Arreglos
- "⟳ Actualizar" en Contenido espera a terminar de subir tu lista antes de traer la de tu amigo, dice en qué paso va ("Revisando tu carpeta…", "Trayendo la lista de tu amigo…") y avisa si no pudo leer la carpeta.
- Al actualizar, las listas que tenías abiertas se quedan abiertas.
- Thomson Road Grand Prix y otras pistas con nombre largo ya se reconocen como instaladas.

### Cambios
- Arriba de Contenido se ve cuántas pistas y autos tienes en tu PC y a qué hora se revisó. El aviso de abajo dice cuántas pistas y autos nuevos encontró.

## [1.15.3] - 2026-12-14

### Arreglos
- Las recomendadas por instalar ahora se dan cuenta de lo que ya instalaste: las reconoce por nombre (no traían carpeta) y, al tocar "⟳ Actualizar", marcan "✓ Ya la tienes · Falta: GeorgeLBS". Cuando las tienen los dos, desaparecen.

### Cambios
- Pestaña Contenido en otro orden: primero las recomendadas (las que te faltan a ti, arriba) y al final "Lo que le falta a cada uno", cerrado; tocas el nombre para ver la lista.

## [1.15.2] - 2026-12-14

### Cambios
- **El listado oficial ahora es todo lo que tienen entre los dos** (más las recomendadas con enlace). Cada uno ve lo que le falta para tener lo mismo que el otro.
- **Botón "⟳ Actualizar"** en la pestaña Contenido: vuelve a leer tu carpeta de Assetto Corsa, trae la lista más nueva de tu amigo y te dice qué le falta a cada uno.
- Cada tarjeta dice de quién es ("Tú (juzupan)" o "GeorgeLBS"), con su foto, qué significa lo que falta y de cuándo es la lista de tu amigo.

## [1.15.1] - 2026-12-14

### Cambios
- Pestaña Contenido más clara: cada tarjeta dice de quién es ("Tú (juzupan)" o "GeorgeLBS"), con su foto, y explica qué significa lo que le falta a cada uno.

## [1.15.0] - 2026-12-14

### Nuevo
- **Listado oficial y lo que le falta a cada uno:** nueva pestaña "Contenido" en la app de Windows. Compara lo que tiene instalado cada piloto contra el listado oficial de pistas y autos (las 70 pistas y 279 autos que ya tienen) y muestra lo que le falta a cada uno, con su botón "Descargar". Lo que no tiene enlace todavía trae "Buscar" en Overtake.gg, y lo de Kunos dice que viene con el juego o un DLC.
- **Recomendadas por instalar:** la misma pestaña trae 25 pistas y autos recomendados de Overtake.gg con su enlace, su versión y si piden Custom Shaders Patch (CSP).
- **Fuera del listado:** también ves lo que alguno tiene instalado pero no está en el listado, para decidir si lo agregan.

## [1.14.0] - 2026-12-14

### Nuevo
- **Sorteo por piloto:** en el sorteo, cada placa tiene "⟳ Otro auto para…". Sortea solo el auto de ese piloto, parejo con el del otro y acorde a la pista. El otro auto, su color y la pista no cambian.
- **Cambiar autos del campeonato con un toque:** "⟳ Sortear autos" sortea autos nuevos para los dos, y "⟳ Otro auto" en cada auto sortea solo el de ese piloto. Se aplica a las fechas que faltan, y si alguna pista deja de quedarles, se vuelve a sortear sola. Con autos por fecha, cada fecha tiene "⟳ Autos".

### Cambios
- "Elegir" sigue disponible para escoger los autos a mano, y ahora trae "⟳ Sortear" junto a cada piloto y "⟳ Sortear los dos".

## [1.13.0] - 2026-12-14

### Nuevo
- **Cambiar autos en el campeonato:** "Cambiar autos" en la tarjeta de autos (o "Autos" en cada fecha, si cambian por fecha). Sirve antes de empezar o para las fechas que faltan; las ya corridas no se tocan. Si una pista no les queda a los autos nuevos, la vuelve a sortear (se puede desmarcar).
- **Sorteo más variado:** nueva opción "Variar más" (activada). Lo que salió en los últimos sorteos y carreras sale bastante menos: el mismo auto, la misma marca, la misma pista y pistas parecidas (mismo tipo o largo similar). En pruebas de 30 sorteos seguidos, los autos repetidos bajaron a menos de la mitad y las marcas repetidas un 40 %.

### Cambios
- "Preferir lo mejor calificado" pesa menos: las pistas y autos de 5 estrellas siguen saliendo más, pero ya no acaparan el sorteo.
- El segundo auto de cada sorteo también respeta las estrellas y la variedad (antes solo el primero).

## [1.12.0] - 2026-12-14

### Nuevo
- **Elegir con qué auto corre cada uno en el campeonato:** al crear un campeonato hay una tercera opción, "Elegimos los autos". Cada piloto escribe o busca su auto en la lista, y el calendario sortea pistas que les queden bien a esos autos. Si los autos no son parejos, la app avisa, pero deja seguir.

## [1.11.0] - 2026-12-14

### Nuevo
- **La foto del auto cambia según el color:** en el sorteo y en el campeonato, la foto muestra el color que les tocó (o el que elijas en la lista), tomada de la vista previa de ese color en tu carpeta de Assetto Corsa. Si un color no trae vista previa, se queda la foto normal del auto.

### Cambios
- En el iPhone y en la página de resultados se sigue viendo la foto del color por defecto, porque ahí no está la carpeta del juego.

## [1.10.1] - 2026-12-14

### Cambios
- El campeonato muestra la foto de los autos: con los mismos autos todo el campeonato hay una tarjeta "Autos del campeonato" con la foto, el auto y el color de cada piloto; con autos nuevos en cada fecha, cada fecha lleva la miniatura de sus autos.

## [1.10.0] - 2026-12-14

### Nuevo
- **Otra pista para una sola fecha:** en el calendario del campeonato, cada fecha que todavía no se corrió tiene el botón "⟳ Otra pista". Sortea otra pista acorde a los autos de esa fecha, sin repetir las demás, y deja el resto del calendario igual.
- **Pausar y reanudar campeonatos:** con "Pausar" el campeonato queda guardado tal como va y pueden empezar otro. Los que están en pausa aparecen en la sección "En pausa" con "Reanudar". Si hay otro en curso, al reanudar te pide confirmar y deja el actual en pausa.

### Cambios
- Al reanudar, las carreras que corrieron mientras el campeonato estaba en pausa no se cuentan para sus fechas.

### Base de datos
- Los campeonatos aceptan el estado "en pausa" y guardan cuándo se reanudaron. Se aplica solo al publicar.

### Interno
- Los cambios a la base de datos se aplican solos: al llegar a `main`, el pipeline corre en Supabase las migraciones nuevas de `supabase/migrations/`. Ya no hay que pegar SQL a mano.

## [1.9.1] - 2026-12-12

### Arreglos
- Tu foto de perfil ahora aparece junto a tu nombre aunque no hayas llenado "Tu nombre en Assetto Corsa": la app te reconoce por tu nombre para mostrar o por tu correo. El campo se llena solo si encuentra tu nombre en las carreras.
- La foto también sale en el marcador de arriba, en las etiquetas de piloto del sorteo, en el ganador de cada carrera y en el marcador del iPhone.
- Al guardar la foto se actualizan al instante el marcador, el sorteo y el campeonato, y en el equipo de tu amigo sin recargar.
- Si la foto no se puede guardar, el mensaje dice el motivo exacto.

## [1.9.0] - 2026-12-12

### Nuevo
- **Mi cuenta**: toca tu nombre arriba a la derecha (en el iPhone, en Más → Cuenta) para:
  - Poner **foto de perfil** (se recorta en cuadrado y se achica sola) y tu **nombre para mostrar**.
  - Indicar tu **nombre en Assetto Corsa**: así tu foto sale junto a tus victorias y en la tabla del campeonato.
  - **Cambiar la contraseña** (pide la actual) y **cambiar el correo** (llega un enlace para confirmar).
  - **Cerrar sesión** aquí o en todos los dispositivos.
- **¿Olvidaste tu contraseña?** en la pantalla de entrada: te llega un enlace que abre la página de resultados para poner una nueva.

### Cambios
- Los sorteos y calificaciones guardan tu nombre para mostrar en vez de la parte del correo.

### Base de datos
- Tabla `profiles` (nombre, nombre en AC y foto). Hay que correr `supabase_schema.sql` en Supabase.

## [1.8.2] - 2026-12-12

### Cambios
- **App del iPhone rediseñada siguiendo el estilo de iOS**: colores y letra del sistema, listas agrupadas, control segmentado, título grande que se achica al bajar y barra de pestañas flotante. Modo claro y oscuro según el teléfono.
- La app del iPhone ahora es solo para resultados y estadísticas: pestañas Resultados, Campeonato, Análisis y Más. Los sorteos y los campeonatos se arman en la app de Windows.
- Resumen con marcador de victorias entre los dos pilotos. Récords en lista: auto, pista, piloto y tiempo.
- Campeonato con barra de avance, clasificación y calendario; los anteriores se abren para ver carrera por carrera.
- En Más calificas pistas y autos con estrellas.

### Arreglos
- Los campos de correo y contraseña ya no muestran un borde que se sale.
- En la hoja de fin de temporada los nombres y las estrellas ya no se salen de la pantalla.
- Los trazados de las pistas aparecen en las carreras y el calendario aunque las fotos terminen de cargar después.

### Interno
- Se quitó la letra Archivo de la app del iPhone (ahora usa la del sistema). Pantallas de inicio regeneradas con los nuevos fondos.

## [1.8.1] - 2026-12-12

### Nuevo
- **Tema claro y oscuro automático** en la app de Windows, la versión web y la página de resultados: siguen el modo de tu computadora o teléfono. En modo claro, el semáforo, la tarjeta de la pista y la cabecera del campeonato quedan oscuros, como gráfica de TV.

## [1.8.0] - 2026-12-12

### Nuevo
- **App del iPhone rediseñada**: fondo claro (u oscuro, según el modo del teléfono), títulos grandes en letra ancha, tarjeta oscura con el semáforo y la pista, pestañas con raya roja, botones redondeados y barra de pestañas flotante.
- Los filtros del sorteo se abren en una hoja desde abajo con el botón "Filtros y ajustes"; la pantalla del sorteo queda solo con el resultado.
- Resultados en tres pestañas: Resumen, Carreras y Récords. Cada carrera se ve como tabla: posición, piloto con su auto, tiempo final o diferencia y mejor vuelta. Tocar la carrera abre la ficha de la pista.
- Campeonato con una tarjeta por fecha (pista, autos, estado y trazado) y tabla de posiciones numerada.
- Pantalla "Más" con tu perfil, el catálogo y la versión.
- Vibración suave al terminar el sorteo y al cambiar de pestaña (iPhone con iOS 18 o más nuevo).

### Arreglos
- La app del iPhone ya no se queda en una versión vieja: al abrirla o volver a ella revisa si hay versión nueva y se recarga sola. Con conexión siempre abre la última publicada; sin conexión, la última que guardó.

### Interno
- Las fotos se guardan aparte y solo se bajan de nuevo si cambian.
- La letra de los títulos (Archivo, licencia libre OFL) va incluida en la app para que funcione sin conexión.

## [1.7.0] - 2026-12-12

### Nuevo
- **App para iPhone (PWA)** en https://juzupan.github.io/sorteo-asseto-publico/app/: se instala desde Safari con "Compartir → Agregar a inicio". Tiene todo menos el servidor de AC: sorteo, campeonatos, calificaciones, resultados y análisis, con la misma cuenta.
- Funciona sin conexión y avisa con "Actualizar" cuando hay versión nueva. Ícono propio y pantalla de inicio para cada iPhone.
- Interfaz estilo iOS solo en el teléfono: pestañas abajo (Sorteo, Campeonato, Resultados, Análisis y Más), título grande que se compacta al bajar, listas agrupadas, interruptores y hoja inferior para calificar.
- "Compartir" usa la hoja nativa de iOS (WhatsApp, Mensajes…).

### Cambios
- En el teléfono el contenido sorteable sale del cruce de lo que tienen instalado todos (inventarios), porque ahí no hay carpeta de AC.
- La app de escritorio y la página web siguen con el estilo de transmisión TV.

### Interno
- `CLAUDE.md`: sección "Cómo colaborar" (ramas, Pull Requests y quién sube la versión).
- La revisión de sintaxis también cubre el service worker.

## [1.6.0] - 2026-12-11

### Nuevo
- **Pestaña Análisis** (también en la página web):
  - Circuitos: ranking de pistas más reñidas y "Dónde domina cada uno" (70 % o más de victorias con al menos 3 carreras).
  - Ficha por pista: más victorias, último ganador, récord absoluto y por auto, diferencia promedio 1.º–2.º, victorias por piloto y últimas carreras.
  - Índice de competitividad de 0 a 100: qué tan cerradas terminan las carreras, qué tan repartidas están las victorias y los cambios de liderato.
  - Marcas y categorías: carreras, victorias y ritmo de cada piloto por marca o categoría (GT3, GT4, GTE y Copa separadas), con lo mejor y lo peor de cada uno.
  - Pilotos: cuántas carreras tienen vueltas guardadas, base para la consistencia.
- Cada carrera guarda el tiempo de cada vuelta, los cortes de pista por vuelta y los choques contra autos y contra el muro.
- Tocar una pista en "Récords por pista" abre su ficha.

### Cambios
- Las carreras viejas que siguen en `server\results` se completan solas con sus vueltas al abrir la app.
- El ritmo se mide como % detrás del más rápido de cada carrera, para comparar pistas distintas. Con vueltas guardadas usa la vuelta típica limpia (sin la primera, sin cortes ni trompos).

## [1.5.0] - 2026-12-11

### Nuevo
- Rediseño completo con estilo de **gráfica de transmisión de TV**: placas con corte en ángulo, tiempos en letra monoespaciada y sin la franja roja y blanca.
- Sorteo: marcador general fijo arriba (con siglas tipo F1), placas de piloto con siglas, **cara a cara** de los autos (potencia, peso/potencia y velocidad máxima) y franja de carrera con vueltas, minutos y récord de la pista.
- Semáforo de largada: las luces se encienden una por una, esperan un tiempo al azar y al apagarse entran las placas animadas.

### Cambios
- Posiciones con placas "P1/P2" y etiqueta "Campeón" en vez de emojis de trofeo.
- Casillas, botones y títulos rediseñados en todas las pantallas y en la página de resultados.
- En el celular los indicadores de Resultados van de dos en dos.

### Arreglos
- "ganó las últimas 1" ahora dice "ganó la última".

## [1.4.1] - 2026-12-11

### Nuevo
- Al terminar un campeonato aparece una ventana con el campeón, la tabla y las pistas y autos de la temporada para calificarlos. "Listo" no la vuelve a mostrar; "Después" la guarda para la próxima vez. También se abre desde Campeonatos anteriores.

## [1.4.0] - 2026-12-11

### Nuevo
- Calificaciones de 1 a 5 estrellas para pistas y autos, por piloto. El sorteo prefiere lo mejor calificado (se puede apagar) y el tablero muestra los favoritos de cada uno.
- Campeonatos anteriores se abren con el desglose fecha por fecha: posición, puntos, vuelta rápida y total.
- La versión se ve en la esquina de la app y de la página.

### Cambios
- La IA que llena la parrilla ya no suma puntos ni cuenta para ganador, marcador, récords ni rivales (se distingue por el GUID de Steam). Las carreras viejas se corrigen al volver a leer los archivos.
- Las vueltas se calculan con el ritmo real de sus carreras en esa pista; sin datos de la pista, la fórmula se corrige con todas las carreras.

### Base de datos
- Tabla `ratings` y permiso para actualizar las carreras propias (correr `supabase_schema.sql`).

## [1.3.2] - 2026-12-11

### Cambios
- El campeonato siempre sortea autos parejos entre pilotos, aunque el sorteo normal esté en modo libre.
- Velocidad máxima estimada por peso/potencia para autos que no la traen, para que no se cuelen pares muy distintos.

### Arreglos
- Al levantar el servidor ya no falla con "src and dest cannot be the same" cuando Content Manager usa enlaces o junctions en `server\content`.

## [1.3.1] - 2026-12-11

### Cambios
- Campeonato con autos fijos: busca un juego de autos con pistas acordes para todas las fechas. Con autos por fecha, vuelve a sortear hasta encontrar pista acorde sin repetir.
- El calendario ya no toca la lista de "no repetir pistas" del sorteo normal. Las fechas sin pista ideal quedan marcadas.

## [1.3.0] - 2026-12-10

### Nuevo
- Diferencia de tiempos entre pilotos (ritmo por vuelta, mejor vuelta y tiempo final), visible solo para la cuenta dueña.

## [1.2.0] - 2026-12-10

### Nuevo
- Modo campeonato con calendario sorteado y puntos tipo F1.
- Récords por auto y pista.
- Actualizaciones automáticas desde las Releases del repo público.
- Página de resultados en GitHub Pages.

## [1.1.0] - 2026-12-10

### Nuevo
- Primera versión de la app de Windows: sorteo de pista y autos, servidor dedicado, resultados compartidos con Supabase y pipeline de compilación.
