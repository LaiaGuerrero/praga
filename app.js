const places = [
 {id:'wenceslas',day:1,category:'Ciudad e historia',name:'Plaza de Wenceslao',local:'Václavské náměstí',period:'Ciudad Nueva · desde 1348',story:'No es una plaza cerrada, sino un gran bulevar en pendiente que termina visualmente en el Museo Nacional. Carlos IV creó aquí el mercado de caballos de la Ciudad Nueva. La estatua ecuestre de san Wenceslao, obra de Josef Václav Myslbek, se instaló en 1912. La plaza fue escenario de celebraciones, protestas y de las grandes concentraciones de la Revolución de Terciopelo de 1989.',art:'Leed la escultura como monumento nacional del siglo XIX: el santo patrón aparece rodeado por otros santos bohemios, una genealogía protectora hecha en bronce y piedra.',tech:'La pendiente y el eje visual ordenan el espacio como un escenario cívico. Bajo sus extremos se conectan estaciones de metro: Muzeum (A y C) y Můstek (A y B).',look:'Mirad desde abajo hacia el Museo Nacional y luego girad para ver cómo la ciudad cae hacia el centro.',source:'https://prague.eu/en/objevujte/wenceslas-square-vaclavske-namesti'},
 {id:'museum',day:1,category:'Arquitectura',name:'Museo Nacional (exterior)',local:'Národní muzeum',period:'Neorrenacimiento · 1885–1891',story:'El edificio histórico se levantó para dar una sede monumental a la ciencia y la historia nacional. Reabrió tras una gran restauración en 2018, coincidiendo con el centenario de Checoslovaquia. Conserva en su interior el Panteón con retratos y monumentos de figuras culturales checas.',art:'La fachada simétrica, la escalinata y la cúpula presentan el museo como un “templo del conocimiento” propio del siglo XIX.',tech:'El arquitecto Josef Schulz organizó una gran sala de acceso y una cúpula dominante. El volumen contemporáneo conectado con el histórico contrasta piedra y vidrio.',look:'Fijaos en los impactos que se conservan como memoria de la invasión de 1968.',source:'https://www.nm.cz/en/rents/rent-our-building/historical-building-of-the-national-museum'},
 {id:'lucerna',day:1,category:'Arte y diseño',name:'Pasaje Lucerna y el caballo',local:'Pasáž Lucerna',period:'Pasaje comercial · principios del siglo XX',story:'Los pasajes son calles interiores que atraviesan manzanas con tiendas, cafés, cines y salas de espectáculo. En la cúpula de Lucerna, David Černý instaló en 2000 una escultura satírica: san Wenceslao cabalga sobre un caballo muerto colgado boca abajo.',art:'La obra parodia la estatua ecuestre de Myslbek que acabáis de ver en la plaza. Cambia solemnidad nacional por humor negro.',tech:'La pieza de poliestireno es ligera para su gran tamaño y queda suspendida de la estructura de la cúpula. Miradla desde distintos niveles.',look:'Buscad el caballo colgado y comparadlo mentalmente con el monumento exterior.',source:'https://prague.eu/en/objevujte/statue-the-horse/'},
 {id:'oldtown',day:1,category:'Ciudad e historia',name:'Plaza de la Ciudad Vieja',local:'Staroměstské náměstí',period:'Mercado desde el siglo X',story:'Fue mercado, centro político y escenario de procesiones. La plaza reúne casas de orígenes románicos y góticos, Týn, la iglesia barroca de San Nicolás, el palacio rococó Kinský y el Ayuntamiento. En el pavimento, 27 cruces recuerdan a los dirigentes ejecutados en 1621.',art:'El monumento a Jan Hus, de Ladislav Šaloun, se inauguró en 1915. Su composición Art Nouveau y simbolista une al reformador religioso con figuras de resistencia y exilio.',tech:'Algunas casas medievales parecen tener sótanos hundidos: parte del nivel de calle se elevó siglos atrás para afrontar inundaciones. Buscad también la línea del meridiano de Praga.',look:'Encontrad las 27 cruces cerca del Ayuntamiento y las torres góticas de Týn.',source:'https://prague.eu/en/objevujte/old-town-square-staromestske-namesti'},
 {id:'clock',day:1,category:'Tecnología',name:'Reloj Astronómico',local:'Pražský orloj',period:'Mecanismo iniciado hacia 1410',story:'El reloj del Ayuntamiento se atribuye al relojero Mikuláš de Kadaň y al astrónomo Jan Šindel. Cada hora, figuras móviles y los doce apóstoles forman un breve teatro mecánico. La historia de que cegaron al maestro Hanuš es una leyenda posterior, no un hecho demostrado.',art:'La esfera y el calendario son también objetos artísticos: la parte baja muestra una copia de la pintura de meses de Josef Mánes, diseñada en el siglo XIX.',tech:'El disco astrolábico combina horizonte, ecuador celeste y eclíptica. La esfera reúne escalas para distintas formas históricas de medir el tiempo; no es un reloj digital con una única lectura.',look:'Busca el anillo zodiacal, el Sol dorado y su posición respecto del horizonte.',source:'https://prague.eu/en/about-the-old-town-astronomical-clock/'},
 {id:'castle',day:2,category:'Ciudad e historia',name:'Castillo de Praga',local:'Pražský hrad',period:'Complejo fundado hacia 880',story:'No es un único palacio: es un conjunto de patios, templos, residencias y defensas que fue creciendo bajo distintas dinastías. Desde el siglo X fue centro del gobernante y del obispo; con Carlos IV pasó a ser residencia imperial. Sigue siendo sede presidencial.',art:'Los patios muestran capas de estilos y épocas; el conjunto es un paisaje de arquitectura más que un monumento unitario.',tech:'La colina domina el río y los pasos entre orillas. Los patios sucesivos regulan el acceso y construyen una secuencia de seguridad y jerarquía.',look:'Antes de entrar, mirad cómo las puertas y patios conducen la vista hacia la Catedral.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/other/history-of-prague-castle-10340'},
 {id:'vitus',day:2,category:'Arquitectura',name:'Catedral de San Vito',local:'Katedrála sv. Víta',period:'Gótica desde 1344 · consagrada en 1929',story:'En el mismo lugar hubo una rotonda románica fundada hacia 925, luego una basílica y finalmente la catedral gótica promovida por Carlos IV. La obra se detuvo durante las guerras husitas y se completó en estilo neogótico siglos más tarde.',art:'La Capilla de San Wenceslao reúne piedras semipreciosas y pinturas del siglo XIV. La vidriera de Alfons Mucha combina dibujo modernista y luz coloreada.',tech:'Bóvedas de crucería y arbotantes conducen las cargas y permiten grandes ventanales. Muchas vidrieras visibles son de 1865–1969, no medievales.',look:'Compara el tramo gótico medieval con la nave occidental neogótica.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/objects-for-visitors/st.-vitus-cathedral-10330'},
 {id:'vladislav',day:2,category:'Tecnología',name:'Antiguo Palacio Real y Salón Vladislav',local:'Starý královský palác',period:'Salón rehecho c. 1490–1502',story:'Benedikt Ried combinó el gótico tardío con elementos renacentistas. En el salón hubo banquetes, mercados de lujo, torneos bajo techo y ceremonias de Estado. En el ala Ludwig, una ventana recuerda la Defenestración de 1618, detonante de la revuelta bohemia.',art:'La bóveda de nervios dibuja curvas entrelazadas; las grandes ventanas dan al salón una escala casi cívica.',tech:'La cubierta crea un gran espacio sin una hilera de columnas en medio. La escalera de los Jinetes fue diseñada para permitir que los caballeros entrasen montados.',look:'Busca la bóveda de piedra y luego la ventana asociada con 1618.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/objects-for-visitors/old-royal-palace-10332'},
 {id:'george',day:2,category:'Arquitectura',name:'Basílica de San Jorge',local:'Bazilika sv. Jiří',period:'Fundada hacia 920 · románica',story:'Fundada por el príncipe Vratislao I, se reconstruyó tras un incendio en 1142. En su interior descansan miembros de la dinastía Přemyslida. La fachada barroca actual contrasta con el interior románico.',art:'Frente a la verticalidad luminosa de San Vito, San Jorge se siente compacto, sobrio y horizontal.',tech:'Muros gruesos y ventanas pequeñas reflejan la lógica de la mampostería portante románica.',look:'Compara la escala, la luz y el grosor de los muros con la Catedral.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/objects-for-visitors/st.-georges-basilica-and-convent-10333'},
 {id:'goldenlane',day:2,category:'Ciudad e historia',name:'Callejón del Oro y Daliborka',local:'Zlatá ulička',period:'Fortificaciones de fines del siglo XV',story:'Las pequeñas casas nacieron junto a las defensas. Vivieron allí tiradores del Castillo, familias y artesanos; no fue un barrio exclusivo de alquimistas. Kafka ocupó brevemente la casa 22 en 1916–17. La torre Daliborka sirvió también de prisión.',art:'Los colores de las fachadas actuales siguen diseños de Jiří Trnka de los años cincuenta.',tech:'Las casas aprovechan espacios estrechos adosados al sistema defensivo. Daliborka es una torre cilíndrica de artillería; su nivel inferior fue prisión.',look:'En el nº 12 hay una historia sobre películas escondidas durante la ocupación nazi.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/objects-for-visitors/golden-lane-10334'},
 {id:'nerudova',day:2,category:'Ciudad e historia',name:'Nerudova y Malá Strana',local:'Nerudova · Malá Strana',period:'Ruta real de coronación',story:'La calle asciende hacia Hradčany y formaba parte de la ruta de coronación. Malá Strana creció bajo la colina del Castillo; incendios y reconstrucciones dejaron una mezcla de trazado medieval, palacios y fachadas barrocas.',art:'Los emblemas de casas —leones, llaves, cálices o soles— funcionaban como direcciones antes de la numeración moderna y revelan devociones u oficios.',tech:'La pendiente y el pavimento empedrado hacen del descenso una ruta bella pero irregular; en invierno conviene calzado con buen agarre.',look:'Elegid un emblema de fachada e inventad qué historia anuncia.',source:'https://prague.eu/en/'},
 {id:'lennon',day:2,category:'Arte y diseño',name:'Muro de Lennon',local:'Lennonova zeď',period:'Mural de paz y protesta desde 1980',story:'Tras la muerte de John Lennon, jóvenes dejaron flores, letras y mensajes de paz en el muro. Bajo el régimen comunista, las autoridades borraban las pintadas y estas reaparecían; el muro se convirtió en soporte informal de expresión.',art:'Hoy es un mural cambiante con intervenciones de artistas. No es un lugar que visitara Lennon: su vínculo es simbólico.',tech:'Funciona como una interfaz pública: soporte permanente, contenido efímero y reglas de uso. La información local permite escribir con lápiz, rotulador o tiza; el aerosol está prohibido.',look:'Fotografiad las capas y fragmentos, no solo el mural completo.',source:'https://prague.eu/en/objevujte/john-lennon-wall-zed-johna/'},
 {id:'kampa',day:2,category:'Tecnología',name:'Isla de Kampa y canal Čertovka',local:'Ostrov Kampa',period:'Molinos, talleres y jardines',story:'Kampa queda entre el Moldava y el canal Čertovka. Hubo molinos, huertos, mercados de cerámica y jardines aristocráticos. Hoy es un parque junto al río y alberga el museo Kampa.',art:'Buscad las esculturas de bebés de David Černý y el rodezno del antiguo molino del Gran Priorato.',tech:'El rodezno transforma el flujo del agua en rotación; el canal fue infraestructura productiva antes de convertirse en paisaje recreativo.',look:'Pasead por el borde del canal y mirad cómo el agua separa la isla de Malá Strana.',source:'https://prague.eu/en/objevujte/kampa/'},
 {id:'bridge',day:2,category:'Tecnología',name:'Puente de Carlos',local:'Karlův most',period:'Construcción iniciada en 1357',story:'Sustituyó al puente de Judith, destruido por una crecida en 1342; se terminó en 1402. Las treinta estatuas de santos que hoy lo adornan se añadieron sobre todo entre 1683 y 1928.',art:'La torre gótica de la Ciudad Vieja mezcla arquitectura y escultura política. La estatua de san Juan Nepomuceno es la más conocida.',tech:'Los arcos de mampostería conducen la carga por compresión hacia pilares y cimientos. El puente también llevó tranvías: el cable eléctrico se dispuso por el tablero para no cruzar el perfil visual; el transporte motorizado acabó en 1965.',look:'Busca a Bradáč, “el barbudo”, antigua señal visual del nivel del agua. Hay treinta estatuas en el puente; Bruncvík está en un pilar próximo a Kampa.',source:'https://prague.eu/en/objevujte/charles-bridge-karluv-most/'},
 {id:'josefov',day:3,category:'Ciudad e historia',name:'Josefov, antiguo Barrio Judío',local:'Josefov',period:'Reformas urbanas de fines del siglo XIX',story:'Josefov fue un barrio vivo con viviendas, calles, sinagogas, escuelas y comercio. A finales del XIX y comienzos del XX, el saneamiento urbano demolió gran parte de su tejido y abrió avenidas como Pařížská. El Museo Judío no es un edificio único, sino un conjunto de sinagogas, monumentos y exposiciones.',art:'Compara las fachadas monumentales de Pařížská con las calles interiores y las sinagogas preservadas: el barrio actual contiene tanto memoria como transformación urbana.',tech:'El saneamiento cambió anchuras de calles, parcelas, ventilación y circulación; también borró una parte importante del tejido social que pretendía “mejorar”.',look:'Recuerda que los monumentos sobrevivientes no representan por sí solos todo el barrio que desapareció.',source:'https://www.jewishmuseum.cz/en/info/visit/'},
 {id:'maisel',day:3,category:'Arquitectura',name:'Sinagoga Maisel',local:'Maiselova synagoga',period:'Renacentista 1590–1592 · neogótica actual',story:'La financió Mordecai Maisel, dirigente comunitario y mecenas durante el reinado de Rodolfo II. Un incendio en 1689 destruyó la bóveda; el saneamiento del XIX y Alfred Grotte dieron al edificio el aspecto neogótico actual.',art:'La exposición recorre la historia judía de Bohemia y Moravia desde la Edad Media hasta la Ilustración. El edificio superpone estilos y etapas.',tech:'La sinagoga original descansaba sobre veinte pilares; tras el incendio quedó más corta y hoy la sostienen catorce. Una animación del modelo de Langweil permite ver la antigua trama urbana.',look:'Mira la fachada neogótica y piensa en la sinagoga renacentista que hubo antes.',source:'https://www.jewishmuseum.cz/en/explore/sites/maisel-synagogue/'},
 {id:'cemetery',day:3,category:'Ciudad e historia',name:'Cementerio Judío Antiguo',local:'Starý židovský hřbitov',period:'En uso 1439–1787',story:'Es uno de los cementerios judíos más antiguos conservados de Europa. Hay más de 12.000 lápidas visibles; por falta de espacio se añadían capas de tierra y sepulturas sin perturbar las anteriores. Algunas estimaciones hablan de hasta diez niveles en ciertos puntos.',art:'Epitafios hebreos y símbolos —manos, jarras, animales o herramientas— pueden aludir a linaje, oficio, nombre o virtudes.',tech:'Las piedras y sus tallas ayudan a leer época y estatus, aunque la erosión y la superposición hacen que el terreno sea un archivo material complejo.',look:'Observa cambios en piedra, forma de letra y símbolos; guarda silencio en este espacio funerario.',source:'https://www.jewishmuseum.cz/en/explore/sites/old-jewish-cemetery/'},
 {id:'pinkas',day:3,category:'Memoria',name:'Sinagoga Pinkas',local:'Pinkasova synagoga',period:'1535 · memorial de la Shoah',story:'El interior lleva escritos los nombres de cerca de 80.000 judíos de Bohemia y Moravia asesinados durante la Shoah. El memorial fue diseñado por Václav Boštík y Jiří John en 1954–59; se cerró en 1968 y reabrió en 1996. En la planta alta hay dibujos de niños de Terezín.',art:'La caligrafía transforma el espacio arquitectónico en una inscripción colectiva. Los nombres se agrupan por último lugar de residencia.',tech:'Los registros se compilaron con fichas, listas de transporte y testimonios; una interfaz digital permite consultar nombres y documentos.',look:'Detente en silencio; lee cómo la disposición espacial agrupa a las personas en vez de convertir el memorial en una cifra abstracta.',source:'https://www.jewishmuseum.cz/en/explore/sites/pinkas-synagogue/'},
 {id:'klausen',day:3,category:'Arquitectura',name:'Sinagoga Klausen',local:'Klausová synagoga',period:'Barroca · 1694',story:'Se construyó tras el incendio del ghetto de 1689 en el lugar de tres edificios, uno de ellos una escuela talmúdica vinculada al rabino Loew. El Museo Judío informa que el edificio está en reforma y que la reapertura está prevista como máximo en 2028.',art:'Es la mayor sinagoga conservada del antiguo barrio y un ejemplo temprano del barroco en Josefov.',tech:'El volumen de nave amplia contrasta con la ornamentación de la Sinagoga Española. Para diciembre de 2026 no contéis con entrar sin comprobar el aviso oficial.',look:'Si está cerrada, observad el volumen exterior y seguid al siguiente punto sin alterar la ruta.',source:'https://www.jewishmuseum.cz/en/explore/sites/klausen-synagogue/'},
 {id:'spanish',day:3,category:'Arquitectura',name:'Sinagoga Española',local:'Španělská synagoga',period:'1868 · decoración 1882–1883',story:'Se construyó para la comunidad reformista local en el solar de una antigua sinagoga. Su nombre viene de la decoración de inspiración mudéjar y la Alhambra; no sirvió a una congregación sefardí.',art:'Cúpula, estuco arabesco, vitrales y dorados componen un interior brillante. La exposición trata de la vida judía checa de los siglos XIX y XX.',tech:'La cúpula y las galerías crean una sala envolvente; el órgano acompaña su uso como espacio musical.',look:'Fíjate en cómo los patrones decorativos hacen que la mirada recorra toda la sala.',source:'https://www.jewishmuseum.cz/en/explore/sites/spanish-synagogue/'},
 {id:'oldnew',day:3,category:'Arquitectura',name:'Sinagoga Vieja-Nueva',local:'Staronová synagoga',period:'Gótica temprana · siglo XIII',story:'Una de las sinagogas activas más antiguas de Europa. Primero se llamó Nueva o Gran; al abrirse otras, pasó a llamarse Vieja-Nueva. Las historias sobre el Golem en el ático y las piedras traídas del Templo son leyendas, no hechos arqueológicos.',art:'Su interior gótico temprano conserva una escala compacta y un uso religioso vivo. Recordad que es un lugar de culto, no una escenografía.',tech:'Bóvedas nervadas y soportes de piedra cubren la sala congregacional.',look:'Observa el espacio con respeto y atiende a las normas y posibles horarios de servicios.',source:'https://www.synagogue.cz/en/old-new-synagogue'},
 {id:'powder',day:3,category:'Arquitectura',name:'Torre de la Pólvora',local:'Prašná brána',period:'Fundada en 1475 · completada en estilo neogótico',story:'Fue puerta ceremonial de las procesiones de coronación y punto inicial de la Ruta Real hacia el Castillo. Se llamó Torre de la Pólvora cuando se usó como almacén en el siglo XVIII. Josef Mocker la restauró y completó entre 1875 y 1886.',art:'Reyes, escudos, pináculos y figuras hacen de una puerta defensiva un manifiesto de autoridad. Matěj Rejsek dirigió parte de la construcción medieval.',tech:'Tiene 65 m de altura, galería a 44 m y escalera de caracol con 186 peldaños. La base empezó en el fondo de un antiguo foso.',look:'Mira los relieves como si fueran un libro de piedra y observa cómo conecta con la Casa Municipal.',source:'https://prague.eu/en/objevujte/powder-gate-tower-prasna-brana/'},
 {id:'municipal',day:3,category:'Arte y diseño',name:'Casa Municipal',local:'Obecní dům',period:'Art Nouveau · 1905–1911',story:'Ocupa el lugar de la antigua Corte Real. Se concibió como centro de vida cultural checa y fue escenario de reuniones independentistas de 1918. Alfons Mucha decoró la Sala del Alcalde; Karel Špillar hizo el mosaico sobre la entrada.',art:'Mosaicos, figuras, vidrieras, hierro, mármol y mobiliario forman un conjunto de artes decorativas. Observa la cúpula azulada, el mosaico y los balcones.',tech:'Fue edificio de alta tecnología para su tiempo: ascensores, correo neumático, centralita, aspiración central y sistemas de ventilación se integraron al proyecto.',look:'Compara la torre medieval vecina con la fachada moderna: comparten el relato de una ciudad que se representa a sí misma.',source:'https://prague.eu/en/objevujte/municipal-house-obecni-dum/'},
 {id:'rudolfinum',day:3,category:'Arquitectura',name:'Rudolfinum',local:'Rudolfinum',period:'Neorrenacimiento · 1876–1884',story:'Nació como sala de conciertos y galería. La Filarmónica Checa dio aquí su primer concierto público en 1896 bajo la dirección de Antonín Dvořák. Entre 1919 y 1939 fue sede parlamentaria; luego volvió a su función musical.',art:'Esculturas de músicos, columnas y escalinata hacen que la fachada parezca un templo de las artes. El edificio mira hacia el río.',tech:'La Sala Dvořák tiene 1.023 asientos y acústica de concierto; adaptar el edificio a galería, parlamento y sala musical requirió cambios de circulación y equipamiento.',look:'Buscad las esculturas de músicos en la azotea y pensad qué significa adaptar un edificio histórico a nuevos usos.',source:'https://prague.eu/en/objevujte/rudolfinum/'},
 {id:'river',day:3,category:'Ciudad e historia',name:'Paseo junto al Moldava',local:'Vltava',period:'Río y columna vertebral de la ciudad',story:'El Moldava fue vía de transporte y comercio, fuerza para molinos y amenaza de inundación. Desde la ribera, los perfiles cambian entre torres medievales, cúpulas, puentes y edificios contemporáneos.',art:'Busca reflejos y encuadres con el Castillo al fondo. En invierno, la luz baja puede convertir el río en espejo.',tech:'Muelles y defensas combinan acceso al agua y protección frente a crecidas. El flujo explica canales, islas y molinos como Kampa.',look:'Desde el Rudolfinum seguid al sur; paraos a mirar atrás y comparar ambas orillas.',source:'https://prague.eu/en/'},
 {id:'dancing',day:3,category:'Arquitectura',name:'Casa Danzante',local:'Tančící dům',period:'1992–1996 · arquitectura contemporánea',story:'Vlado Milunić y Frank Gehry proyectaron el edificio para Nationale-Nederlanden. La imagen popular “Fred y Ginger” contrapone una torre de piedra y otra de vidrio. El solar quedó vacío tras el bombardeo de 1945.',art:'La geometría curva rompe con el tejido histórico vecino y hace que el edificio parezca moverse, aunque la metáfora de baile es una lectura visual.',tech:'No es una escultura maciza: contiene oficinas, núcleo, estructura y sistemas de soporte dentro de una geometría irregular.',look:'Para la foto, incluye en el encuadre el edificio y la ribera; compara sus ventanas con las de los edificios vecinos.',source:'https://prague.eu/en/objevujte/dancing-house-tancici-dum'}
];

const days=[
 {id:1,label:'Día 1',date:'Lun 21 dic',title:'Primer paseo por el centro',intro:'Salida desde casa, vuelo a Praga y primera toma de contacto con el centro histórico.',stops:[
  {time:'05:25',title:'Salida de casa',text:'Salid de casa con tiempo para llegar al aeropuerto de Barcelona a las 6:15.'},
  {time:'06:15',title:'Llegada al aeropuerto de Barcelona',text:'Aeropuerto Josep Tarradellas Barcelona-El Prat (BCN). Dirigíos a facturación y control de seguridad con las indicaciones de Vueling.'},
  {time:'Vuelo · VY1194',title:'Barcelona → Praga',text:'Vuelo de Vueling desde Barcelona (BCN) a Praga (PRG). La llegada indicada es a las 10:20, hora local; comprobad en la tarjeta de embarque la hora de salida y la terminal.'},
  {time:'10:20',title:'Llegada a Praga',text:'Llegada al aeropuerto Václav Havel (PRG). Recoged el equipaje y seguid las indicaciones hacia el transporte público.'},
  {time:'Traslado al hotel',title:'Aeropuerto → centro',text:'Trolebús 59 hasta Nádraží Veleslavín y metro A hasta Muzeum. Preguntad en el hotel si podéis dejar las maletas antes del check-in de las 14:00.'},
  {time:'14:00',title:'Check-in y pausa',text:'Hotel Prague Star, Ve Smečkách 12. Ajustad el paseo al cansancio y al frío.'},
  {time:'Tarde',title:'Plaza de Wenceslao y Museo Nacional',text:'Subid el bulevar, mirad el remate neorrenacentista del Museo Nacional y la estatua de san Wenceslao.',place:'wenceslas'},
  {time:'Después',title:'Pasaje Lucerna',text:'Entrad a la galería comercial y buscad el caballo invertido de David Černý.',place:'lucerna'},
  {time:'Atardecer',title:'Plaza de la Ciudad Vieja',text:'Caminad por el centro histórico hasta el reloj, las torres de Týn y el mercado navideño.',place:'oldtown'}],maps:[['Wenceslao · Lucerna · Plaza Vieja','https://www.google.com/maps/dir/?api=1&origin=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&destination=Old+Town+Square,+Prague&waypoints=National+Museum,+Prague%7CLucerna+Passage,+Prague&travelmode=walking',5]]},
 {id:2,label:'Día 2',date:'Mar 22 dic',title:'Castillo, Malá Strana y el puente',intro:'Entrada al Castillo a las 9:00 (hora indicada). Empieza arriba y termina cruzando el Moldava.',alert:'En invierno, los edificios históricos del Castillo publican horario de 9:00 a 16:00. El boleto principal ha figurado en 450 CZK adulto; confirma precio, acceso a San Vito y avisos del día. Sal del hotel alrededor de las 8:05–8:15.',stops:[
  {time:'08:10 aprox.',title:'Hotel → Castillo',text:'Camina a I. P. Pavlova, tranvía 22 hasta Pražský hrad y luego unos minutos a pie. Comprueba el planificador PID la víspera.',place:'castle'},
  {time:'09:00',title:'Recinto y Catedral de San Vito',text:'Patios, Catedral, Capilla de San Wenceslao y vidriera de Mucha. La visita interior puede cambiar por servicios.',place:'vitus'},
  {time:'Media mañana',title:'Palacio Real y Basílica de San Jorge',text:'Bóveda de Ried, ventana de 1618 y arquitectura románica.',place:'vladislav'},
  {time:'Antes de bajar',title:'Callejón del Oro y Daliborka',text:'Casas pequeñas, Kafka en el nº 22 y la torre de artillería/prisión.',place:'goldenlane'},
  {time:'Tarde',title:'Nerudova y Muro de Lennon',text:'Bajad por las fachadas barrocas y sus emblemas; parad en el mural de paz y protesta.',place:'lennon'},
  {time:'Después',title:'Kampa y Puente de Carlos',text:'Seguid el canal y el molino hasta el puente; cruzad despacio y buscad a Bradáč en la ribera.',place:'bridge'}],maps:[['Hotel → Castillo (transporte público)','https://www.google.com/maps/dir/?api=1&origin=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&destination=Prague+Castle,+Prague&travelmode=transit',-1],['Castillo → Nerudova → Lennon → Kampa → Puente','https://www.google.com/maps/dir/?api=1&origin=Prague+Castle,+Prague&destination=Charles+Bridge,+Prague&waypoints=Nerudova,+Prague%7CLennon+Wall,+Prague%7CKampa+Island,+Prague&travelmode=walking',3]]},
 {id:3,label:'Día 3',date:'Mié 23 dic',title:'Josefov, Ciudad Vieja y el río',intro:'Mañana de memoria y arquitectura; tarde caminando junto al Moldava desde Rudolfinum hasta la Casa Danzante.',alert:'El Museo Judío publica horario de invierno de 9:00 a 16:30. La Sinagoga Klausen está en reforma, con reapertura prevista como máximo en 2028; no cuentes con acceso interior sin confirmación.',stops:[
  {time:'Mañana',title:'Josefov y Cementerio Judío Antiguo',text:'Explorad las calles y el cementerio con calma. Cada sinagoga cuenta una etapa distinta de la vida judía en Praga.',place:'josefov'},
  {time:'09:00–12:00',title:'Sinagogas Maisel, Pinkas, Española y Vieja-Nueva',text:'Consulta entrada y accesos. Klausen puede estar cerrada por obras. Guarda silencio en el memorial de Pinkas.',place:'pinkas'},
  {time:'Después',title:'Plaza Vieja y Reloj Astronómico',text:'Mirad el mecanismo, el calendario y las 27 cruces junto al Ayuntamiento.',place:'clock'},
  {time:'Mediodía',title:'Torre de la Pólvora y Casa Municipal',text:'La primera señala la Ruta Real; la segunda mezcla Art Nouveau, mosaicos y tecnología moderna.',place:'municipal'},
  {time:'Tarde',title:'Rudolfinum',text:'Acercaos al río y mirad la fachada neorrenacentista de la sala de conciertos.',place:'rudolfinum'},
  {time:'Paseo',title:'Ribera del Moldava → Casa Danzante',text:'Seguid hacia el sur, disfrutad de las vistas y terminad con fotos del edificio “Fred y Ginger”.',place:'dancing'}],maps:[['Josefov → Plaza Vieja → Torre → Casa Municipal','https://www.google.com/maps/dir/?api=1&origin=Jewish+Museum+in+Prague&destination=Municipal+House,+Prague&waypoints=Old+Jewish+Cemetery,+Prague%7COld+Town+Square,+Prague%7CPowder+Tower,+Prague&travelmode=walking',-1],['Casa Municipal → Rudolfinum → Casa Danzante','https://www.google.com/maps/dir/?api=1&origin=Municipal+House,+Prague&destination=Dancing+House,+Prague&waypoints=Rudolfinum,+Prague&travelmode=walking',3],['Casa Danzante → hotel','https://www.google.com/maps/dir/?api=1&origin=Dancing+House,+Prague&destination=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&travelmode=walking',5]]},
 {id:4,label:'Día 4',date:'Jue 24 dic',title:'Despedida y vuelo',intro:'Mañana de salida. El horario del vuelo y del transporte se han facilitado; confirma terminal y servicio festivo.',alert:'FR3040 sale de Praga a las 14:50 (dato facilitado; destino no indicado). Como pauta prudente, intenta llegar al aeropuerto entre 12:00 y 12:20, sujeto a las recomendaciones de Ryanair.',stops:[
  {time:'10:30–10:45',title:'Salida recomendada del hotel',text:'Camina hasta Muzeum, metro A a Nádraží Veleslavín y trolebús 59 a la terminal. Calcula 50–65 minutos con esperas.'},
  {time:'Alternativa',title:'Taxi reservado',text:'Usa Uber Airport u otra app que muestre el precio antes de confirmar. En Nochebuena no lo dejes para última hora.'},
  {time:'Antes de salir',title:'Lista rápida',text:'Pasaportes, tarjetas de embarque, maletas, check-out y confirmación de terminal.'}],maps:[['Hotel → aeropuerto (transporte público)','https://www.google.com/maps/dir/?api=1&origin=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&destination=V%C3%A1clav+Havel+Airport+Prague&travelmode=transit',-1],['Hotel → aeropuerto (coche)','https://www.google.com/maps/dir/?api=1&origin=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&destination=V%C3%A1clav+Havel+Airport+Prague&travelmode=driving',1]]}
];
days[0].maps.unshift(['Aeropuerto → Hotel Prague Star','https://www.google.com/maps/dir/?api=1&origin=V%C3%A1clav+Havel+Airport+Prague&destination=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&travelmode=transit',4]);
const foods=[
 ['🥣','Kulajda','Sopa cremosa de setas, eneldo y huevo. Perfecta para una pausa de invierno.','kulajda'],
 ['🥩','Svíčková na smetaně','Ternera con salsa cremosa de verduras, dumplings de pan, arándanos y limón. El contraste dulce y ácido es parte de la gracia.','svickova'],
 ['🍲','Guláš con knedlíky','Guiso de carne acompañado de dumplings; pregunta si son de pan o patata.','gulas'],
 ['🥬','Vepřo-knedlo-zelo','Cerdo asado, dumplings y col: un clásico contundente.','vepro-knedlo-zelo'],
 ['🧀','Smažený sýr (smažák)','Queso empanado y frito, normalmente con patatas y salsa tártara; opción sin carne.','smazeny-syr'],
 ['🥪','Chlebíčky','Canapés abiertos sobre pan. La tradición praguense se remonta a 1916.','chlebicky'],
 ['🍞','Vánočka','Pan dulce navideño trenzado con pasas y almendras.','vanocka'],
 ['🍪','Vanilkové rohlíčky y perníčky','Galletitas navideñas de vainilla y de especias.','vanilkove-rohlicky'],
 ['☕','Svařák / medovina','Vino caliente especiado o hidromiel en los puestos; suele haber bebidas calientes sin alcohol.','svarak-medovina'],
 ['🐟','Carpa y sopa de pescado','La cena checa tradicional del 24 suele ser carpa empanada con ensalada de patata y sopa de pescado. Reservad si queréis probarla fuera de casa.','carpa-sopa-pescado'],
 ['🍩','Trdelník','Dulce de masa enrollada en un cilindro, asada y cubierta de azúcar y canela; a veces se sirve rellena.','trdelnik']
];

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function showView(name){$$('.view').forEach(v=>v.classList.toggle('active',v.id===`view-${name}`));$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===name));window.scrollTo({top:0,behavior:'smooth'});history.replaceState(null,'',`#${name}`)}
$$('.nav-item[data-view]').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));
const currentPage=location.pathname.split('/').pop().replace(/\.html?$/,'')||'index';
const currentNavPage=currentPage==='index'?'inicio':currentPage;
const currentNavItem=$(`.nav-item[data-page="${currentNavPage}"]`);
if(currentNavItem){currentNavItem.classList.add('active');currentNavItem.setAttribute('aria-current','page')}
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.go)));
function renderPreview(){
  const preview=$('#dayPreview');
  if(!preview)return;
  const agenda=['Llegada y centro histórico','Castillo de Praga, Puente de Carlos y Kampa','Barrio judío, Ciudad Vieja y paseo junto al río','Vuelta a casa :('];
  preview.innerHTML=days.map((d,i)=>{
    const [weekday,day,month]=d.date.split(/\s+/);
    return `<a class="preview-card" href="itinerario.html#dia-${d.id}"><div class="preview-card-meta"><span class="preview-date"><strong>${day}</strong><small>${month}</small></span><span class="preview-weekday">${weekday}</span></div><b>${agenda[i]}</b><small class="preview-card-link">Ver recorrido <span aria-hidden="true">↗</span></small></a>`;
  }).join('');
}
function renderDays(){ const tabs=$('#dayTabs');if(!tabs)return;tabs.innerHTML=days.map(d=>`<button role="tab" aria-selected="false" class="day-tab" data-day="${d.id}">${d.label}<br><small>${d.date.replace(/^\p{L}+ /u,'')}</small></button>`).join('');$$('.day-tab').forEach(b=>b.onclick=()=>selectDay(+b.dataset.day));const deepLink=location.hash.match(/^#dia-(\d)$/);const requestedDay=deepLink?+deepLink[1]:1;selectDay(days.some(d=>d.id===requestedDay)?requestedDay:1)}
function selectDay(id){
  $$('.day-tab').forEach(b=>{b.classList.toggle('active',+b.dataset.day===id);b.setAttribute('aria-selected',+b.dataset.day===id)});
  const d=days.find(x=>x.id===id);if(!d)return;
  const mapsAfterStop=new Map();
  d.maps.forEach(([label,url,after])=>{
    const links=mapsAfterStop.get(after)||[];
    links.push(`<div class="stop timeline-map"><span class="timeline-map-title">Ruta en Google Maps</span><a class="timeline-map-button" href="${url}" target="_blank" rel="noreferrer">${label} ↗</a></div>`);
    mapsAfterStop.set(after,links);
  });
  const mapLinks=after=>(mapsAfterStop.get(after)||[]).join('');
  const timeline=`${mapLinks(-1)}${d.stops.map((s,i)=>`<div class="stop"><time>${s.time}</time><h3>${s.title}</h3><p>${s.text}</p>${s.place?`<a class="route-link" href="lugares.html#place-${s.place}">Abrir ficha del lugar ↗</a>`:''}</div>${mapLinks(i)}`).join('')}`;
  $('#dayContent').innerHTML=`<article class="day-panel"><div class="day-intro"><h2>${d.title}</h2><p>${d.intro}</p></div>${d.alert?`<div class="day-alert">${d.alert}</div>`:''}<div class="timeline">${timeline}</div></article>`;

}
const categories=['Todos','Ciudad e historia','Arquitectura','Arte y diseño','Tecnología','Memoria'];
function renderPlaces(){ const filters=$('#guideFilters');if(!filters)return;filters.innerHTML=categories.map((x,i)=>`<button class="chip ${i===0?'active':''}" data-filter="${x}">${x}</button>`).join('');$$('.chip').forEach(b=>b.onclick=()=>filterPlaces(b.dataset.filter));filterPlaces('Todos');const target=location.hash.match(/^#place-(.+)$/);if(target){const card=$(`#place-${target[1]}`);if(card){card.open=true;card.scrollIntoView({block:'start'})}} }
function filterPlaces(cat){
  $$('.chip').forEach(b=>b.classList.toggle('active',b.dataset.filter===cat));
  const arr=cat==='Todos'?places:places.filter(p=>p.category===cat);
  $('#placeList').innerHTML=arr.map(p=>{
    return `<details class="place-card" id="place-${p.id}"><summary><span class="place-number day-${p.day}">${20+p.day}</span><span><h3>${p.name}</h3><small>${p.local} · ${p.period}</small></span></summary><div class="place-body"><img class="place-photo" src="assets/places/${p.id}.jpg" alt="Fotografía de ${escapeHTML(p.name)}" loading="lazy" decoding="async"><p>${p.story}</p><p class="lens art"><b>Historia del arte</b> · ${p.art}</p><p class="lens"><b>La mirada técnica</b> · ${p.tech}</p><p><b>Fijaos en:</b> ${p.look}</p><a class="source-link" href="${p.source}" target="_blank" rel="noreferrer">Fuente y más información ↗</a></div></details>`;
  }).join('');
}
function initialiseImagePlaceholders(root){
  root.querySelectorAll('[data-image-placeholder] img').forEach(image=>{
    const container=image.closest('[data-image-placeholder]');
    const showImage=()=>container.classList.add('has-image');
    if(image.complete){
      if(image.naturalWidth)showImage();
      else{image.alt='';image.hidden=true}
      return;
    }
    image.addEventListener('load',showImage,{once:true});
    image.addEventListener('error',()=>{image.alt='';image.hidden=true},{once:true});
  });
}
function renderFoods(){
  const list=$('#foodList');
  if(!list)return;
  list.innerHTML=foods.map(([icon,name,desc,imageId])=>`<details class="food-card"><summary><span class="food-icon" aria-hidden="true">${icon}</span><span class="food-summary-copy"><h2>${name}</h2><p>${desc}</p></span></summary><div class="food-details"><div class="food-image" data-image-placeholder><div class="food-image-placeholder" aria-hidden="true">Imagen pendiente · ${imageId}.jpg</div><img class="food-photo" src="assets/foods/${imageId}.jpg" alt="Fotografía de ${escapeHTML(name)}" loading="lazy" decoding="async"></div></div></details>`).join('');
}
renderPreview();renderDays();renderPlaces();renderFoods();initialiseImagePlaceholders(document);
const searchToggle=$('#searchToggle'),searchPanel=$('#searchPanel'),searchInput=$('#searchInput');
const closeSearch=()=>{searchPanel.hidden=true;searchToggle.setAttribute('aria-expanded','false');searchInput.value='';$('#searchResults').innerHTML=''};
searchToggle.setAttribute('aria-expanded','false');searchToggle.onclick=()=>{searchPanel.hidden=!searchPanel.hidden;searchToggle.setAttribute('aria-expanded',String(!searchPanel.hidden));if(!searchPanel.hidden)searchInput.focus()};$('#searchClose').onclick=closeSearch;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!searchPanel.hidden){closeSearch();searchToggle.focus()}});
searchInput.addEventListener('input',()=>{const q=searchInput.value.trim().toLocaleLowerCase('es');if(q.length<2){$('#searchResults').innerHTML='';return}const hits=places.filter(p=>`${p.name} ${p.local} ${p.period} ${p.story} ${p.art} ${p.tech}`.toLocaleLowerCase('es').includes(q)).slice(0,8);const mealHits=foods.filter(f=>f.join(' ').toLocaleLowerCase('es').includes(q));$('#searchResults').innerHTML=[...hits.map(p=>`<a class="search-result" href="lugares.html#place-${p.id}" data-search-place><b>${p.name}</b><small>${p.local} · ${days[p.day-1].date}</small></a>`),...mealHits.map(f=>`<a class="search-result" href="comida.html" data-search-food><b>${f[1]}</b><small>Comida y bebida</small></a>`)].join('')||'<p class="empty-state">No encontré ese término. Prueba otro nombre o tema.</p>'});
const currencyAmount=$('#currencyAmount'),czkRate=$('#czkRate'),currencyResult=$('#currencyResult');
const currencyAmountLabel=$('#currencyAmountLabel'),currencyRateLabel=$('#currencyRateLabel'),currencyResultLabel=$('#currencyResultLabel');
const czkToEur=$('#czkToEur'),eurToCzk=$('#eurToCzk');
if(currencyAmount&&czkRate&&currencyResult&&currencyAmountLabel&&currencyRateLabel&&currencyResultLabel&&czkToEur&&eurToCzk){
  let direction='czk-to-eur';
  const formatCZK=new Intl.NumberFormat('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2});
  const formatEUR=new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR',maximumFractionDigits:3});
  const updateCurrency=()=>{
    const amountText=currencyAmount.value.trim(),rateText=czkRate.value.trim();
    const amount=Number(amountText),rate=Number(rateText);
    if(!amountText||!rateText||!Number.isFinite(amount)||!Number.isFinite(rate)||amount<0||rate<=0){
      currencyResult.textContent='Introduce valores válidos';
      return;
    }
    const result=amount*rate;
    if(!Number.isFinite(result)){
      currencyResult.textContent='Importe fuera de rango';
      return;
    }
    currencyResult.textContent=direction==='czk-to-eur'?formatEUR.format(result):`${formatCZK.format(result)} CZK`;
  };
  const setDirection=nextDirection=>{
    if(direction!==nextDirection){
      direction=nextDirection;
      currencyAmount.value='1';
    }
    const isCzkToEur=direction==='czk-to-eur';
    currencyAmountLabel.textContent=isCzkToEur?'Importe en CZK':'Importe en €';
    currencyRateLabel.textContent=isCzkToEur?'Cambio aprox (EUR por 1 CZK)':'Cambio aprox (CZK por 1 €)';
    czkRate.value=isCzkToEur?'0.041':'24.40';
    currencyResultLabel.textContent=isCzkToEur?'Resultado en euros':'Resultado en coronas checas';
    czkToEur.classList.toggle('active',isCzkToEur);
    eurToCzk.classList.toggle('active',!isCzkToEur);
    czkToEur.setAttribute('aria-pressed',String(isCzkToEur));
    eurToCzk.setAttribute('aria-pressed',String(!isCzkToEur));
    updateCurrency();
  };
  currencyAmount.addEventListener('input',updateCurrency);
  czkToEur.addEventListener('click',()=>setDirection('czk-to-eur'));
  eurToCzk.addEventListener('click',()=>setDirection('eur-to-czk'));
  setDirection('czk-to-eur');
}
const initial=location.hash.replace('#','');if(['inicio','dias','guia','sabores','practico'].includes(initial))showView(initial);
const weatherForecast=$('#weatherForecast');
if(weatherForecast){
  const weatherDescription=code=>{
    if(code===0)return ['☀️','Despejado'];
    if(code===1)return ['🌤️','Mayormente despejado'];
    if(code===2)return ['⛅','Parcialmente nublado'];
    if(code===3)return ['☁️','Nublado'];
    if([45,48].includes(code))return ['🌫️','Niebla'];
    if([51,53,55,56,57].includes(code))return ['🌦️','Llovizna'];
    if([61,63,65,66,67,80,81,82].includes(code))return ['🌧️','Lluvia'];
    if([71,73,75,77,85,86].includes(code))return ['🌨️','Nieve'];
    if([95,96,99].includes(code))return ['⛈️','Tormenta'];
    return ['🌡️','Tiempo'];
  };
  let lastWeatherUpdate=0;
  const refreshWeather=async()=>{
    try{
      const response=await fetch('https://api.open-meteo.com/v1/forecast?latitude=50.0755&longitude=14.4378&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=4&temperature_unit=celsius&timezone=Europe%2FPrague',{cache:'no-store'});
      if(!response.ok)throw new Error('Weather unavailable');
      const data=await response.json();
      const dayLabel=(date,index)=>index===0?'HOY':new Intl.DateTimeFormat('es-ES',{weekday:'short',day:'numeric',timeZone:'UTC'}).format(new Date(`${date}T12:00:00Z`)).replace('.','').toUpperCase();
      weatherForecast.innerHTML=data.daily.time.map((date,index)=>{
        const code=index===0?data.current.weather_code:data.daily.weather_code[index];
        const [icon,description]=weatherDescription(code);
        const low=Math.round(data.daily.temperature_2m_min[index]);
        const high=Math.round(data.daily.temperature_2m_max[index]);
        const temperature=index===0?Math.round(data.current.temperature_2m):high;
        const temperatureLabel=index===0?'Temperatura actual':'Temperatura máxima';
        return `<div class="weather-day" title="${description}: mínima ${low}°, máxima ${high}°"><small>${dayLabel(date,index)}</small><span class="weather-icon" aria-hidden="true">${icon}</span><b aria-label="${temperatureLabel}: ${temperature} grados">${temperature}°</b><small class="weather-range">${low}° / ${high}°</small></div>`;
      }).join('');
      lastWeatherUpdate=Date.now();
    }catch(error){
      if(!lastWeatherUpdate)weatherForecast.innerHTML='<p class="weather-loading">Previsión no disponible ahora.</p>';
    }
  };
  refreshWeather();
  window.setInterval(refreshWeather,30*60*1000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastWeatherUpdate>30*60*1000)refreshWeather()});
}
if('serviceWorker'in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
