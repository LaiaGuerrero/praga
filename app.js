const places = [
 {id:'wenceslas',day:1,category:'Ciudad e historia',name:'Plaza de Wenceslao',local:'Václavské náměstí',period:'Ciudad Nueva | Año 1348',story:'Primera trampa visual de Praga: aunque se llame "plaza", en realidad es un bulevar gigante de 750 metros en cuesta que acaba en el Museo Nacional. Carlos IV lo trazó en 1348 como mercado de caballos, y con los siglos pasó a ser el termómetro político del país: aquí se celebró la independencia en 1918, entraron los tanques en 1968 y cientos de miles de personas hicieron sonar sus llaves en la Revolución de Terciopelo de 1989.',art:'La estatua ecuestre de san Wenceslao (1912), obra de Josef Václav Myslbek —el padre de la escultura moderna checa—, tardó más de treinta años en terminarse. Es puro nacionalismo romántico en bronce: el duque patrón aparece con armadura y lanza escoltado por cuatro santos bohemios (Ludmila, Procopio, Adalberto e Inés) como una guardia real de piedra y metal.',tech:'Ese desnivel natural convierte la avenida en un anfiteatro urbano de acústica y visibilidad brutales, ideal para manifestaciones masivas. Bajo tierra es un nudo de ingeniería: en la parte alta tenéis la estación Muzeum (donde se cruzan las líneas A y C del metro) y abajo Můstek (líneas A y B), justo donde antes había un puente medieval sobre el foso de la Ciudad Vieja.',look:'Poneos abajo del todo para ver el Museo Nacional coronando la cuesta como un templo, y luego subid y daos la vuelta: desde los pies de san Wenceslao tenéis una perspectiva perfecta de cómo cae el bulevar hacia el casco antiguo.',source:'https://prague.eu/en/objevujte/wenceslas-square-vaclavske-namesti'},
 {id:'museum',day:1,category:'Arquitectura',name:'Museo Nacional',local:'Národní muzeum',period:'Neorrenacimiento | 1885–1891',story:'Lo levantaron a lo grande para presumir de ciencia, arte e historia checa en plena cabecera del bulevar. Sobrevivió a los impactos de 1968 y reabrió tras una reforma descomunal en 2018 —justo para el centenario de Checoslovaquia—, guardando dentro el Panteón con figuras clave de la cultura checa.',art:'Fachada simétrica, escalinata monumental y cúpula: el típico "templo del saber" del siglo XIX diseñado para imponer respeto nada más verlo.',tech:'Josef Schulz combinó arquitectura neorrenacentista con soluciones estructurales de su época y, en la reforma moderna, se conectó mediante un pasaje subterráneo con el edificio del antiguo Parlamento, sumando vitrinas y espacios expositivos actuales.',look:'Fijaos en los agujeros de bala en la fachada: los dejaron a propósito para recordar la invasión soviética de 1968.',source:'https://www.nm.cz/en/rents/rent-our-building/historical-building-of-the-national-museum'},
 {id:'lucerna',day:1,category:'Arte y diseño',name:'Pasaje Lucerna',local:'Pasáž Lucerna',period:'Principios del siglo XX',story:'Los pasajes de Praga son atajos cubiertos que atraviesan manzanas llenos de tiendas, cafés y cines. En la cúpula de este, David Černý colgó en el 2000 una troleada inolvidable: san Wenceslao montado en un caballo muerto y boca abajo.',art:'Es una parodia directa de la estatua solemne de Myslbek que acabáis de ver fuera. Cero solemnidad, 100% humor negro y sátira política checa.',tech:'Está hecha de poliestireno y fibra de vidrio para aligerar el peso y no castigar la estructura de la cúpula. Vale la pena mirarla desde varios pisos.',look:'Buscad el caballo colgado y comparadlo con el de la plaza.',source:'https://prague.eu/en/objevujte/statue-the-horse/'},
 {id:'oldtown',day:1,category:'Ciudad e historia',name:'Plaza de la Ciudad Vieja',local:'Staroměstské náměstí',period:'Siglo X',story:'El corazón de Praga desde hace mil años, donde se cruzan rutas comerciales y siglos de historia. Aquí conviven casas medievales, las torres góticas de Týn, la iglesia barroca de San Nicolás, el palacio Kinský y el Ayuntamiento. En el suelo veréis 27 cruces blancas por los líderes de la rebelión de 1618 ejecutados en 1621.',art:'El monumento a Jan Hus (1915) es puro Art Nouveau con carga simbólica: mezcla al reformador religioso con figuras que representan la lucha espiritual y la libertad.',tech:'Algunas casas parecen tener los sótanos hundidos porque durante siglos se fue elevando el nivel de la calle para protegerse de las crecidas del río. Buscad también la línea del meridiano de Praga en el suelo, usada en su día como referencia horaria local.',look:'Cazad las 27 cruces junto al Ayuntamiento y sacad fotón a las torres de Týn.',source:'https://prague.eu/en/objevujte/old-town-square-staromestske-namesti'},
 {id:'clock',day:1,category:'Tecnología',name:'Reloj Astronómico',local:'Pražský orloj',period:'Año 1410',story:'Obra del relojero Mikuláš de Kadaň y del astrónomo Jan Šindel. Cada hora en punto salen los doce apóstoles y figuras alegóricas en un mini teatro mecánico. Lo de que dejaron ciego al maestro Hanuš para que no hiciera otro igual es leyenda popular, pero tiene su gracia.',art:'La esfera inferior es un calendario precioso con copias de las pinturas de los meses de Josef Mánes (siglo XIX), llenas de escenas agrícolas y signos del zodiaco.',tech:'Es una auténtica computadora astronómica medieval: el disco superior marca el horizonte, el ecuador celeste, las posiciones del Sol y la Luna, y distintas escalas horarias antiguas (babilónica, bohemia e igual).',look:'Buscad el anillo del zodiaco, el Sol dorado y dónde está respecto al horizonte.',source:'https://prague.eu/en/about-the-old-town-astronomical-clock/'},
 {id:'castle',day:2,category:'Ciudad e historia',name:'Castillo de Praga',local:'Pražský hrad',period:'Siglo IX',story:'Ojo, que no es un castillo de cuento con una sola torre: es un enorme conjunto monumental de patios, palacios, iglesias y jardines que fue creciendo con cada soberano. Desde el siglo X ha sido centro de poder bohemio y hoy sigue siendo la sede del presidente.',art:'Cada patio y ala refleja la época en que se reformó, del románico y el gótico al renacimiento, el barroco y el clasicismo.',tech:'Situado en lo alto de la colina sobre el Moldava, su sucesión de patios, murallas y puertas actuaba como sistema defensivo y de control de accesos.',look:'Antes de cruzar, fijaos en cómo las puertas y patios enmarcan la Catedral al fondo.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/other/history-of-prague-castle-10340'},
 {id:'vitus',day:2,category:'Arquitectura',name:'Catedral de San Vito',local:'Katedrála sv. Víta',period:'Gótico | Año 1344 · acabada en 1929',story:'Aquí hubo primero una iglesia redonda (925), luego una basílica románica y por fin esta gran catedral gótica impulsada por Carlos IV y Matthias de Arras. Las guerras husitas frenaron las obras y no se completó hasta 1929.',art:'La Capilla de San Wenceslao brilla con piedras semipreciosas y frescos del XIV. En la nave norte destaca la vidriera de Alfons Mucha, que mete su trazo Art Nouveau inconfundible dentro del gótico.',tech:'Bóvedas de crucería y arbotantes reparten los empujes para levantar muros altos y abrir grandes vidrieras; gran parte de los vitrales actuales son de los siglos XIX y XX, no medievales.',look:'Comparad la parte gótica antigua con la cabecera y la entrada neogótica más moderna.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/objects-for-visitors/st.-vitus-cathedral-10330'},
 {id:'vladislav',day:2,category:'Tecnología',name:'Antiguo Palacio Real',local:'Starý královský palác',period:'1490–1502',story:'Benedikt Ried combinó gótico tardío con los primeros aires renacentistas de Europa Central en su Salón Vladislav. Aquí se celebraban coronaciones, banquetes y torneos bajo techo. En el ala Luis está la ventana de la Defenestración de 1618, chispa de la Guerra de los Treinta Años.',art:'Las nervaduras de la bóveda dibujan curvas geométricas muy depuradas que contrastan con los grandes ventanales renacentistas.',tech:'Ried logró cubrir un salón enorme sin columnas intermedias mediante un entramado de nervios, y sumó la Escalera de los Jinetes, una rampa ancha pensada para subir a caballo.',look:'Mirad el techo de piedra y asomaos a la ventana donde empezó el lío de 1618.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/objects-for-visitors/old-royal-palace-10332'},
 {id:'george',day:2,category:'Arquitectura',name:'Basílica de San Jorge',local:'Bazilika sv. Jiří',period:'Románica | Siglo X',story:'La fundó el príncipe Vratislao I y se reconstruyó tras el incendio de 1142. Guarda las tumbas de varios miembros de la dinastía Premislida. Por fuera luce fachada barroca rojiza, pero por dentro conserva su esencia románica.',art:'Tras la verticalidad y la luz de San Vito, entrar aquí se siente como pasar a un espacio recogido, sobrio y de aire más terrenal.',tech:'Muros gruesos y vanos estrechos responden a la construcción románica del siglo XII para sostener las bóvedas con seguridad.',look:'Comparad la luz y el grosor de las paredes con la catedral de al lado.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/objects-for-visitors/st.-georges-basilica-and-convent-10333'},
 {id:'goldenlane',day:2,category:'Ciudad e historia',name:'Callejón del Oro',local:'Zlatá ulička',period:'Siglo XV',story:'Casitas diminutas adosadas a la muralla norte donde vivían tiradores de guardia, artesanos y vecinos modestos —lo de los alquimistas fabricando oro en serie es más mito que historia—. Franz Kafka vivió y escribió en el nº 22 entre 1916 y 1917.',art:'Los colores alegres de las fachadas actuales responden a la intervención del ilustrador y animador Jiří Trnka en los años 50.',tech:'Cada casa se encajó en el espacio disponible entre los arcos y el lienzo de la muralla defensiva, aprovechando al máximo metros y ángulos.',look:'En el nº 12 veréis la historia de una señora que escondió rollos de cine durante la ocupación nazi.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/objects-for-visitors/golden-lane-10334'},
 {id:'daliborka',day:2,category:'Ciudad e historia',name:'Torre Daliborka',local:'Daliborka',period:'Siglo XV',story:'Torre cilíndrica integrada en las fortificaciones del castillo que también funcionó como prisión. La tradición vincula su nombre a Dalibor de Kozojedy, uno de sus primeros presos.',art:'Su volumen redondo y compacto contrasta con las casitas bajas y coloridas del Callejón del Oro justo al lado.',tech:'Diseñada como bastión defensivo con muros gruesos, aspilleras y distintos niveles, incluido un espacio inferior de encierro.',look:'Al final del Callejón del Oro, fijaos en la forma redonda de la torre y en sus aberturas defensivas.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/objects-for-visitors/golden-lane-10334',photo:false},
 {id:'nerudova',day:2,category:'Ciudad e historia',name:'Calle Nerudova',local:'Nerudova',period:'Ruta histórica de coronación',story:'Esta calle empinada formaba parte del camino ceremonial por el que los reyes subían al Castillo de Praga.',art:'Antes de la numeración moderna, las casas se identificaban con emblemas en relieve, como los Dos Soles, la Llave de Oro o motivos musicales.',tech:'La pendiente pronunciada y los adoquines históricos pueden resbalar en diciembre si hay humedad o hielo.',look:'Elegid cada uno un símbolo de fachada e inventaos qué familia vivía ahí.',source:'https://prague.eu/en/'},
 {id:'mala-strana',day:2,category:'Ciudad e historia',name:'Malá Strana',local:'Malá Strana · Ciudad Pequeña',period:'Barrio histórico bajo el Castillo',story:'Este barrio histórico se extiende entre la colina del Castillo y el río Moldava. Sus calles reúnen palacios, iglesias, jardines y plazas que conservan el carácter de la Praga barroca.',art:'Fijaos en las fachadas ornamentadas y los palacios que recuerdan el pasado aristocrático del barrio.',tech:'El trazado de Malá Strana creció a los pies del Castillo y alrededor de antiguos caminos que conectaban la colina con los puentes sobre el Moldava.',look:'Al bajar por Nerudova, fijaos en cómo el barrio se abre hacia sus plazas, jardines y la isla de Kampa.',source:'https://prague.eu/en/',photo:false},
 {id:'lennon',day:2,category:'Arte y diseño',name:'Muro de Lennon',local:'Lennonova zeď',period:'Año 1980',story:'Tras el asesinato de John Lennon en diciembre de 1980, empezaron a aparecer versos de los Beatles y mensajes pacifistas en este muro. La policía del régimen comunista lo repintaba de blanco y al poco volvía a llenarse, convirtiéndose en símbolo de libertad.',art:'Es un lienzo colectivo y cambiante: Lennon nunca estuvo en Praga, pero el rincón se volvió un icono de expresión y memoria.',tech:'Hoy el acceso y las intervenciones se regulan con normas claras para preservar el muro y el entorno: suele permitirse escribir con rotulador, lápiz o tiza, evitando sprays.',look:'Haced fotos de cerca a las capas de pintura y mensajes superpuestos.',source:'https://prague.eu/en/objevujte/john-lennon-wall-zed-johna/'},
 {id:'kampa',day:2,category:'Tecnología',name:'Isla de Kampa',local:'Ostrov Kampa',period:'Siglo XII',story:'Isla fluvial separada del resto de Malá Strana por el canal Čertovka ("riachuelo del Diablo"). Durante siglos tuvo molinos hidráulicos, talleres y huertas; hoy es un respiro verde y tranquilo junto al Moldava.',art:'Entre el agua y los jardines asoman guiños contemporáneos, como las figuras de bebés sin rostro de David Černý y la rueda del viejo molino.',tech:'El canal desviaba agua del río con un caudal regulado para mover las ruedas de los molinos sin depender únicamente del cauce principal.',look:'Asomaos al canal y ved cómo el agua separa la isla del resto del barrio.',source:'https://prague.eu/en/objevujte/kampa/'},
 {id:'bridge',day:2,category:'Tecnología',name:'Puente de Carlos',local:'Karlův most',period:'Año 1357',story:'Carlos IV impulsó este puente de piedra en 1357 —rodeado de simbolismo numerológico en su colocación de la primera piedra— tras caer el anterior por una riada. Las 30 esculturas barrocas se añadieron sobre todo entre los siglos XVII y XVIII.',art:'La Torre de la Ciudad Vieja es una obra maestra del gótico tardío de Peter Parler. La estatua más tocada es la de san Juan Nepomuceno: pasad la mano por su relieve por si da suerte.',tech:'Apoyado en pilares con tajamares de sillería para cortar la corriente y el hielo del río; hasta mediados del siglo XX convivió con el tráfico rodado y el tranvía.',look:'Buscad a Bradáč ("el barbudo"), una cara tallada en el muro junto al río que servía para medir si venía inundación.',source:'https://prague.eu/en/objevujte/charles-bridge-karluv-most/'},
 {id:'josefov',day:3,category:'Ciudad e historia',name:'Josefov',local:'Josefov',period:'Siglo XIX',story:'Durante siglos fue el núcleo judío de Praga, con calles estrechas y sinagogas. A finales del XIX se acometió un saneamiento urbano que derribó buena parte del tejido antiguo para abrir avenidas como Pařížská, conservándose las sinagogas históricas y el cementerio.',art:'El contraste entre la arquitectura y los escaparates de Pařížská y los templos históricos que resistieron es uno de los choques visuales más marcados del centro.',tech:'El plan de saneamiento transformó un entramado denso y antiguo en calles anchas con infraestructuras modernas y alcantarillado.',look:'Pensad mientras camináis que lo que queda en pie es solo una pequeña parte de lo que hubo.',source:'https://www.jewishmuseum.cz/en/info/visit/'},
 {id:'cemetery',day:3,category:'Ciudad e historia',name:'Cementerio Judío Antiguo',local:'Starý židovský hřbitov',period:'1439–1787',story:'Uno de los cementerios judíos históricos más singulares de Europa. Concentra unas 12.000 lápidas visibles en un espacio reducido porque, al no poder ampliarse, se superponían capas de tierra y enterramientos.',art:'Las lápidas muestran símbolos tallados —como manos bendiciendo, cántaros, uvas o animales— ligados al linaje, el nombre o el oficio.',tech:'Con el paso de los siglos y el empuje de las raíces de los árboles, las piedras se han ido inclinando y solapando en varios estratos.',look:'Id con calma, respetad el silencio y fijaos en los símbolos tallados en la piedra.',source:'https://www.jewishmuseum.cz/en/explore/sites/old-jewish-cemetery/'},
 {id:'pinkas',day:3,category:'Memoria',name:'Sinagoga Pinkas',local:'Pinkasova synagoga',period:'Año 1535',story:'Edificio renacentista convertido en memorial por las víctimas judías de Bohemia y Moravia durante la Segunda Guerra Mundial. En la planta superior se conservan dibujos realizados por niños en el gueto y campo de Terezín.',art:'Los muros interiores están cubiertos a mano con nombres, apellidos y lugares de origen, creando un homenaje sobrio y de enorme fuerza.',tech:'El memorial se elaboró cruzando listas de transporte y registros históricos, complementado con paneles y recursos informativos para contextualizar las historias.',look:'Tomaos un momento en silencio para leer los nombres en las paredes.',source:'https://www.jewishmuseum.cz/en/explore/sites/pinkas-synagogue/'},
 {id:'klausen',day:3,category:'Arquitectura',name:'Sinagoga Klausen',local:'Klausová synagoga',period:'Barroca | Año 1694',story:'Construida a finales del siglo XVII tras el incendio de 1689 en un solar vinculado a la escuela talmúdica del rabino Loew. Ojo: figura cerrada por obras de reforma hasta 2028, así que se aprecia desde el exterior.',art:'Destaca por su volumen barroco y por haber sido el templo de mayor tamaño del antiguo barrio judío.',tech:'Al permanecer en obras de rehabilitación durante el viaje, conviene planificar el recorrido exterior sin contar con entrada al interior.',look:'Echad un vistazo al edificio desde fuera antes de pasar a la siguiente.',source:'https://www.jewishmuseum.cz/en/explore/sites/klausen-synagogue/'},
 {id:'oldnew',day:3,category:'Arquitectura',name:'Sinagoga Vieja-Nueva',local:'Staronová synagoga',period:'Gótica temprana | Siglo XIII',story:'Una de las sinagogas medievales más antiguas de Europa que siguen en uso litúrgico. Se llamó "Nueva" al levantarse y "Vieja-Nueva" cuando surgieron otras; en su desván sitúa la leyenda el Golem de barro.',art:'Sobria, gótica y con atmósfera recogida, sigue siendo un espacio de culto activo y no solo de visita patrimonial.',tech:'Su bóveda gótica de cinco nervios —en lugar de la habitual de cuatro— evita formar una cruz en el centro del techo.',look:'Respetad las normas de vestimenta y silencio al entrar.',source:'https://www.synagogue.cz/en/old-new-synagogue'},
 {id:'maisel',day:3,category:'Arquitectura',name:'Sinagoga Maisel',local:'Maiselova synagoga',period:'Renacentista, neogótica actual | 1590–1592',story:'Financiada por Mordecai Maisel, figura destacada de la comunidad judía en tiempos de Rodolfo II. Sufrió incendios y reconstrucciones hasta adoptar su aspecto neogótico actual tras la reforma de finales del siglo XIX.',art:'Hoy funciona como espacio expositivo del Museo Judío de Praga dedicado a la historia y vida de las comunidades judías de Bohemia y Moravia.',tech:'La reconstrucción tras el incendio de 1689 redujo el número de pilares interiores de veinte a catorce, y el museo incorpora recursos audiovisuales y reconstrucciones digitales.',look:'Fijaos en su fachada neogótica e imaginad cómo sería en el Renacimiento.',source:'https://www.jewishmuseum.cz/en/explore/sites/maisel-synagogue/'},
 {id:'spanish',day:3,category:'Arquitectura',name:'Sinagoga Española',local:'Španělská synagoga',period:'Año 1868',story:'Levantada en el solar de la sinagoga más antigua del barrio, recibe su nombre por su decoración inspirada en la Alhambra y el arte islámico-andalusí, no por una comunidad sefardí local.',art:'El interior deslumbra con estucos geométricos, dorados, policromía y vidrieras, además de albergar una exposición sobre los siglos XIX y XX.',tech:'Su sala abovedada y el órgano histórico favorecen una acústica cuidada que se aprovecha con frecuencia para conciertos.',look:'Levantad la cabeza hacia la cúpula y flipad con los detalles dorados.',source:'https://www.jewishmuseum.cz/en/explore/sites/spanish-synagogue/'},
 {id:'powder',day:3,category:'Arquitectura',name:'Torre de la Pólvora',local:'Prašná brána',period:'Neogótica | Año 1475',story:'Puerta monumental de acceso a la Ciudad Vieja y punto de partida de la Ruta Real de coronación. En el siglo XVII y XVIII sirvió como almacén de pólvora, de ahí su nombre.',art:'Rica en esculturas góticas de soberanos, escudos y pináculos, retocada en el siglo XIX bajo criterios neogóticos de Josef Mocker.',tech:'Torre gótica de 65 metros de altura con galería mirador a 44 metros tras subir una escalera de caracol de 186 peldaños.',look:'Fijaos en cómo contrasta esta torre negra medieval con el edificio modernista que tiene pegado.',source:'https://prague.eu/en/objevujte/powder-gate-tower-prasna-brana/'},
 {id:'municipal',day:3,category:'Arte y diseño',name:'Casa Municipal',local:'Obecní dům',period:'Art Nouveau | 1905–1911',story:'Centro cívico y cultural levantado en el antiguo emplazamiento de la corte real. Aquí se proclamó la independencia de Checoslovaquia en octubre de 1918.',art:'Escaparate total del modernismo checo, con mosaicos (incluido el de la entrada, *Homenaje a Praga*), vidrieras, forja y participación de artistas como Alfons Mucha y Max Švabinský.',tech:'Pionera en confort urbano para su época: incorporó ascensores, sistemas de ventilación, correo neumático y la gran Sala Smetana.',look:'Mirad juntas la Torre de la Pólvora y la Casa Municipal: dos épocas chocando cara a cara.',source:'https://prague.eu/en/objevujte/municipal-house-obecni-dum/'},
 {id:'rudolfinum',day:3,category:'Arquitectura',name:'Rudolfinum',local:'Rudolfinum',period:'Neorrenacimiento | 1876–1884',story:'Edificio neorrenacentista junto al Moldava que reúne sala de conciertos y galería de arte. En 1896 acogió el debut de la Filarmónica Checa bajo la batuta de Antonín Dvořák, y en el periodo de entreguerras fue sede parlamentaria.',art:'Fachada con ritmo de columnas, balaustrada y estatuas de grandes compositores en la cornisa mirando al río.',tech:'La Sala Dvořák está diseñada específicamente para música sinfónica, con acústica cuidada y aforo amplio.',look:'Buscad las estatuas de músicos en lo alto y disfrutad de las vistas al río.',source:'https://prague.eu/en/objevujte/rudolfinum/'},
 {id:'river',day:3,category:'Ciudad e historia',name:'Paseo junto al Moldava',local:'Vltava',period:' ',story:'El Moldava ha sido vía de transporte y comercio, motor para molinos y protagonista de crecidas históricas. Caminar por sus márgenes encadena vistas abiertas del castillo, los puentes y la vida urbana.',art:'En diciembre, con el sol bajo y el atardecer temprano, los reflejos sobre el agua dan estampas muy fotogénicas.',tech:'Los muros de contención y muelles escalonados ayudan a canalizar el caudal y amortiguar subidas del nivel del río.',look:'Bajad desde el Rudolfinum hacia el sur mirando de vez en cuando hacia atrás.',source:'https://prague.eu/en/'},
 {id:'dancing',day:3,category:'Arquitectura',name:'Casa Danzante',local:'Tančící dům',period:'1992–1996 · arquitectura contemporánea',story:'Obra de Vlado Milunić y Frank Gehry en un solar vacante tras los bombardeos de 1945. Conocida popularmente como "Fred y Ginger" por el movimiento de su silueta junto al río.',art:'Rompe con la línea de fachadas históricas del entorno mediante el juego entre una torre de piedra y otra acristalada de perfil curvo.',tech:'Combina estructura moderna de hormigón y acero con vidrio curvado a medida para lograr esa torsión visual, albergando usos mixtos y mirador.',look:'Sacad la foto desde la esquina del río para pillar bien la curva del edificio.',source:'https://prague.eu/en/objevujte/dancing-house-tancici-dum'}
];

const days=[
 {id:1,label:'Día 1',date:'Lun 21 dic',title:'Aterrizaje y primer pateo',intro:'Madrugón, vuelo a Praga y primera vuelta por el centro histórico.',stops:[
  {time:'05:25',title:'Salimos de casa',text:'Toca madrugar: salimos con tiempo para estar en la T1 del aeropuerto.'},
  {time:'06:15',title:'Aeropuerto de Barcelona',text:'Directos a pasar el control de seguridad y buscar puerta de embarque de Vueling.'},
  {time:'07:50',title:'Barcelona → Praga',text:'Volamos con Vueling, número de vuelo VY1194.'},
  {time:'10:20',title:'¡Ya estamos en Praga!',text:'Llegada al aeropuerto Václav Havel. Al llegar, vamos al hotel con transporte público.'},
  {time:'14:00',title:'Check-in Hotel',text:'Dejamos mochilas, nos abrigamos bien y salimos cuando estemos listos.'},
  {time:'Tarde',title:'Hotel → Plaza de Wenceslao',text:'Salimos del hotel y caminamos hasta la plaza de Wenceslao, un bulevar ancho con mucho ambiente.'},
  {time:'Tarde',title:'Plaza de Wenceslao y Museo',text:'Subimos el bulevar hasta el Museo Nacional y saludamos a san Wenceslao a caballo.',place:'wenceslas'},
  {time:'Tarde',title:'Paseo por Nové Město',text:'Caminamos hasta el Pasaje Lucerna por esta zona céntrica y que mezcla edificios históricos con vida moderna.'},
  {time:'Tarde',title:'Pasaje Lucerna',text:'Nos colamos en la galería cubierta para ver el caballo colgado boca abajo de David Černý.',place:'lucerna'},
  {time:'Tarde',title:'Paseo hasta el centro histórico',text:'Al salir, nos dirigimos hacia Staré Město, el casco antiguo de toda la vida.'},
  {time:'Tarde',title:'Plaza de la Ciudad Vieja',text:'Veremos el Reloj Astronómico, las torres de Týn y el mercadillo navideño con algo caliente en la mano.',place:'oldtown'},
  {time:'Tarde',title:'Volvemos al hotel',text:'Al terminar, volvemos al Hotel.'}],maps:[
  ['Hotel → Plaza de Wenceslao','https://www.google.com/maps/dir/?api=1&origin=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&destination=Wenceslas+Square,+Prague&travelmode=walking',5],
  ['Plaza de Wenceslao → Pasaje Lucerna','https://www.google.com/maps/dir/?api=1&origin=Wenceslas+Square,+Prague&destination=Lucerna+Passage,+Prague&travelmode=walking',7],
  ['Pasaje Lucerna → Plaza de la Ciudad Vieja','https://www.google.com/maps/dir/?api=1&origin=Lucerna+Passage,+Prague&destination=Old+Town+Square,+Prague&travelmode=walking',9],
  ['Plaza de la Ciudad Vieja → Hotel Prague Star','https://www.google.com/maps/dir/?api=1&origin=Old+Town+Square,+Prague&destination=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&travelmode=walking',11]]},
 {id:2,label:'Día 2',date:'Mar 22 dic',title:'Castillo y Malá Strana',intro:'Subimos al Castillo a primera hora y luego vamos bajando hasta cruzar el río.',stops:[
  {time:'08:10 aprox.',title:'Hotel → Castillo de Praga',text:'Salimos andando o en transporte público hasta el Castillo.'},
  {time:'09:00',title:'Entrada al Castillo',text:'Empezamos la visita recorriendo los patios del complejo histórico, que sigue siendo la sede del presidente checo.',place:'castle',group:'Visita al Castillo de Praga'},
  {time:'Mañana',title:'Catedral de San Vito',text:'Visitamos la catedral gótica, su Capilla de San Wenceslao y la vidriera de Mucha.',place:'vitus'},
  {time:'Mañana',title:'Antiguo Palacio Real',text:'Entramos al gran Salón Vladislav y vemos la ventana relacionada con la defenestración de 1618.',place:'vladislav'},
  {time:'Mañana',title:'Basílica de San Jorge',text:'Descubrimos esta iglesia románica, una de las más antiguas del complejo del Castillo.',place:'george'},
  {time:'Mañana',title:'Callejón del Oro',text:'Paseamos entre las casitas de colores y vemos la casa donde escribió Kafka.',place:'goldenlane'},
  {time:'Mañana',title:'Torre Daliborka',text:'Terminamos esta parte de la visita en la torre defensiva que más tarde se utilizó como prisión.',place:'daliborka'},
  {time:'Tarde',title:'Castillo → Nerudova',text:'Al terminar la visita al Castillo, bajamos caminando hasta el barrio de  Malá Strana.'},
  {time:'Tarde',title:'Nerudova',text:'Recorremos esta calle empinada entre fachadas barrocas fijándonos en los símbolos de las casas.',place:'nerudova'},
  {time:'Tarde',title:'Nerudova → Muro de Lennon',text:'Seguimos con un paseo cortito con contraste: pasamos de la subida épica de Nerudova a un rincón con mucha carga simbólica.'},
  {time:'Tarde',title:'Muro de Lennon',text:'Visitamos el muro lleno de grafitis y mensajes de paz.',place:'lennon'},
  {time:'Tarde',title:'Muro de Lennon → Kampa',text:'Continuamos andando por una zona más tranquila, pegada al río y con otro ritmo.'},
  {time:'Tarde',title:'Isla de Kampa',text:'Paseamos junto al canal del molino y bajamos revoluciones tras patear Malá Strana.',place:'kampa'},
  {time:'Tarde',title:'Kampa → Puente de Carlos',text:'Terminamos el día pasando de la calma ribereña de la isla a cruzar el río Moldava por su puente gótico de piedra más emblemático.'},
  {time:'Tarde',title:'Puente de Carlos',text:'Cruzamos el clásico puente sobre el Moldava, que une Malá Strana con la Ciudad Vieja, flanqueado por torres y esculturas barrocas.',place:'bridge'},
  {time:'Tarde',title:'Volvemos al hotel',text:'Último paseo para volver al hotel.'}],maps:[
  ['Hotel → Castillo','https://www.google.com/maps/dir/?api=1&origin=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&destination=Prague+Castle,+Prague&travelmode=transit',0],
  ['Castillo → Nerudova','https://www.google.com/maps/dir/?api=1&origin=Prague+Castle,+Prague&destination=Nerudova,+Prague&travelmode=walking',7],
  ['Nerudova → Muro de Lennon','https://www.google.com/maps/dir/?api=1&origin=Nerudova,+Prague&destination=Lennon+Wall,+Prague&travelmode=walking',9],
  ['Muro de Lennon → Kampa','https://www.google.com/maps/dir/?api=1&origin=Lennon+Wall,+Prague&destination=Kampa+Island,+Prague&travelmode=walking',11],
  ['Kampa → Puente de Carlos','https://www.google.com/maps/dir/?api=1&origin=Kampa+Island,+Prague&destination=Charles+Bridge,+Prague&travelmode=walking',13],
  ['Puente de Carlos → Hotel Prague Star','https://www.google.com/maps/dir/?api=1&origin=Charles+Bridge,+Prague&destination=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&travelmode=walking',15]]},
 {id:3,label:'Día 3',date:'Mié 23 dic',title:'Josefov y río Moldova',intro:'Recorremos Josefov y sus sinagogas, entrando en las que estén abiertas, y terminamos en la Torre de la Pólvora; por la tarde seguimos junto al Moldava.',stops:[
  {time:'Mañana',title:'Hotel → Josefov',text:'Salimos del Hotel y vamos hacia el Museo Judío de Praga.'},
  {time:'Mañana',title:'Josefov, antiguo Barrio Judío',text:'Paseamos por el antiguo barrio judío antes de visitar el cementerio y sus sinagogas.',place:'josefov'},
  {time:'Mañana',title:'Cementerio Judío Antiguo',text:'Recorremos el histórico cementerio, con miles de lápidas acumuladas a lo largo de los siglos.',place:'cemetery'},
  {time:'Mañana',title:'Sinagogas de Josefov',text:'Después del cementerio, iremos viendo las sinagogas del barrio. Podemos entrar en las que estén abiertas.'},
  {time:'Mañana',title:'Sinagoga Pinkas',text:'Es un memorial a las víctimas judías de Bohemia y Moravia durante el Holocausto; sus paredes llevan inscritos sus nombres.',place:'pinkas'},
  {time:'Mañana',title:'Sinagoga Klausen',text:'Es una sinagoga barroca. Está cerrada por reformas hasta 2028.',place:'klausen'},
  {time:'Mañana',title:'Sinagoga Vieja-Nueva',text:'De origen gótico del siglo XIII, es una de las sinagogas más antiguas de Europa que sigue en activo.',place:'oldnew'},
  {time:'Mañana',title:'Sinagoga Maisel',text:'Levantada a finales del siglo XVI, esta sinagoga ha sobrevivido a incendios y recontrucciones',place:'maisel'},
  {time:'Mañana',title:'Sinagoga Española',text:'Su decoración de inspiración morisca recuerda a la Alhambra de Granada.',place:'spanish'},
  {time:'Mediodía',title:'Vuelta al centro histórico',text:'Dejamos Josefov y nos acercamos a este conjunto monumental de la Ciudad Vieja.'},
  {time:'Mediodía',title:'Torre de la Pólvora',text:'Llegamos a la que fue una antigua puerta gótica de la Ciudad Vieja.',place:'powder'},
  {time:'Mediodía',title:'Casa Municipal',text:'Nos detenemos en sus mosaicos y esculturas Art Nouveau. En el interior, Alfons Mucha decoró la Sala del Alcalde; aquí se proclamó la independencia de Checoslovaquia en 1918.',place:'municipal'},
  {time:'Tarde',title:'Paseo junto al río',text:'Por la tarde, recorremos el río pasando por Rudolfinum y terminamos en la Casa Danzante.'},
  {time:'Tarde',title:'Rudolfinum',text:'Nos acercamos a la sala de conciertos neorrenacentista.',place:'rudolfinum'},
  {time:'Tarde',title:'Casa Danzante',text:'Seguimos junto al Moldava hasta el edificio conocido como "Fred y Ginger".',place:'dancing'},
  {time:'Tarde',title:'Volvemos al hotel',text:'Al terminar, regresamos andando al Hotel.'}],maps:[
  ['Hotel → Museo Judío de Praga','https://www.google.com/maps/dir/?api=1&origin=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&destination=Jewish+Museum+in+Prague&travelmode=walking',0],
  ['Museo Judío de Praga → Cementerio Judío Antiguo','https://www.google.com/maps/dir/?api=1&origin=Jewish+Museum+in+Prague&destination=Old+Jewish+Cemetery,+Prague&travelmode=walking',1],
  ['Cementerio Judío Antiguo → Sinagoga Pinkas','https://www.google.com/maps/dir/?api=1&origin=Old+Jewish+Cemetery,+Prague&destination=Pinkas+Synagogue,+Prague&travelmode=walking',3],
  ['Sinagoga Pinkas → Sinagoga Klausen','https://www.google.com/maps/dir/?api=1&origin=Pinkas+Synagogue,+Prague&destination=Klausen+Synagogue,+Prague&travelmode=walking',4],
  ['Sinagoga Klausen → Sinagoga Vieja-Nueva','https://www.google.com/maps/dir/?api=1&origin=Klausen+Synagogue,+Prague&destination=Old+New+Synagogue,+Prague&travelmode=walking',5],
  ['Sinagoga Vieja-Nueva → Sinagoga Maisel','https://www.google.com/maps/dir/?api=1&origin=Old+New+Synagogue,+Prague&destination=Maisel+Synagogue,+Prague&travelmode=walking',6],
  ['Sinagoga Maisel → Sinagoga Española','https://www.google.com/maps/dir/?api=1&origin=Maisel+Synagogue,+Prague&destination=Spanish+Synagogue,+Prague&travelmode=walking',7],
  ['Sinagoga Española → Torre de la Pólvora','https://www.google.com/maps/dir/?api=1&origin=Spanish+Synagogue,+Prague&destination=Powder+Tower,+Prague&travelmode=walking',9],
  ['Torre de la Pólvora → Casa Municipal','https://www.google.com/maps/dir/?api=1&origin=Powder+Tower,+Prague&destination=Municipal+House,+Prague&travelmode=walking',10],
  ['Casa Municipal → Rudolfinum','https://www.google.com/maps/dir/?api=1&origin=Municipal+House,+Prague&destination=Rudolfinum,+Prague&travelmode=walking',12],
  ['Rudolfinum → Casa Danzante','https://www.google.com/maps/dir/?api=1&origin=Rudolfinum,+Prague&destination=Dancing+House,+Prague&travelmode=walking',13],
  ['Casa Danzante → Hotel Prague Star','https://www.google.com/maps/dir/?api=1&origin=Dancing+House,+Prague&destination=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&travelmode=walking',15]]},
 {id:4,label:'Día 4',date:'Jue 24 dic',title:'Nochebuena y vuelta a casa',intro:'Checkout, desayuno de despedida y salida con tiempo hacia el aeropuerto para volver a casa.',stops:[
  {time:'11:00',title:'Checkout del hotel',text:'Dejamos la habitación y nos preparamos para salir.'},
  {time:'Mañana',title:'Desayuno de despedida',text:'Paramos a desayunar cerca del hotel o en un sitio de camino al aeropuerto.'},
  {time:'12:50',title:'Llegada al aeropuerto',text:'Llegamos a la Terminal 2 dos horas aprox antes del vuelo.'},
  {time:'14:50',title:'Praga → Barcelona',text:'Volamos con Ryanair, número de vuelo FR3040.'},
  {time:'17:15',title:'Llegada a Barcelona',text:'Aterrizamos en la Terminal 2.'}],maps:[['Hotel → aeropuerto (transporte público)','https://www.google.com/maps/dir/?api=1&origin=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&destination=V%C3%A1clav+Havel+Airport+Prague&travelmode=transit',1]]}
];
days[0].maps.unshift(['Aeropuerto → Hotel Prague Star','https://www.google.com/maps/dir/?api=1&origin=V%C3%A1clav+Havel+Airport+Prague&destination=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&travelmode=transit',3]);
const foods=[
 ['🥣','Kulajda','Sopa cremosa de setas, eneldo y huevo escalfado. Mano de santo para entrar en calor.','kulajda'],
 ['🥩','Svíčková na smetaně','Ternera con salsa cremosa de verduras, dumplings de pan, arándanos y nata. Suena raro, pero está brutal.','svickova'],
 ['🍲','Guláš con knedlíky','Estofado de carne bien potente con dumplings para mojar salsa sin piedad.','gulas'],
 ['🥬','Vepřo-knedlo-zelo','Cerdo asado, dumplings y chucrut: el plato checo más contundente.','vepro-knedlo-zelo'],
 ['🧀','Smažený sýr (smažák)','Un buen bloque de queso empanado y frito con patatas y salsa tártara. Cero ligero, 100% necesario.','smazeny-syr'],
 ['🥪','Chlebíčky','Los pintxos checos: rebanadas de pan con ensaladilla, embutido o huevo. Llevan haciéndolos desde 1916.','chlebicky'],
 ['🍞','Vánočka','Pan dulce trenzado típico de Navidad con pasas y almendras. Ideal para desayunar.','vanocka'],
 ['🍪','Vanilkové rohlíčky y perníčky','Galletitas navideñas de vainilla (en forma de media luna) y de jengibre.','vanilkove-rohlicky'],
 ['☕','Svařák / medovina','Vino caliente con especias o hidromiel en los puestos callejeros. Mano de santo contra el frío.','svarak-medovina'],
 ['🐟','Carpa y sopa de pescado','Lo que cenan los checos en Nochebuena. Si os pica la curiosidad el día 23 o 24, mejor reservar sitio.','carpa-sopa-pescado'],
 ['🍩','Trdelník','El rollo de masa asada con azúcar y canela (a veces con helado o Nutella). Es súper turístico, pero cae seguro.','trdelnik']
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
  const agenda=['Aterrizaje y primer pateo','Castillo, Malá Strana y Puente de Carlos','Barrio Judío, Ciudad Vieja y río','Nochebuena y vuelta a casa :('];
  preview.innerHTML=days.map((d,i)=>{
    const [weekday,day,month]=d.date.split(/\s+/);
    return `<a class="preview-card" href="itinerario.html#dia-${d.id}"><div class="preview-card-meta"><span class="preview-date"><strong>${day}</strong><small>${month}</small></span><span class="preview-weekday">${weekday}</span></div><b>${agenda[i]}</b><small class="preview-card-link">Ver el plan <span aria-hidden="true">↗</span></small></a>`;
  }).join('');
}
function renderDays(){ const tabs=$('#dayTabs');if(!tabs)return;tabs.innerHTML=days.map(d=>`<button role="tab" aria-selected="false" class="day-tab" data-day="${d.id}"><span class="day-tab-label">${d.label}</span><small>${d.date.replace(/^\p{L}+ /u,'')}</small></button>`).join('');$$('.day-tab').forEach(b=>b.onclick=()=>selectDay(+b.dataset.day));const deepLink=location.hash.match(/^#dia-(\d)$/);const requestedDay=deepLink?+deepLink[1]:1;selectDay(days.some(d=>d.id===requestedDay)?requestedDay:1)}
function selectDay(id){
  $$('.day-tab').forEach(b=>{b.classList.toggle('active',+b.dataset.day===id);b.setAttribute('aria-selected',+b.dataset.day===id)});
  const d=days.find(x=>x.id===id);if(!d)return;
  const mapsAfterStop=new Map();
  d.maps.forEach(([label,url,after])=>{
    const links=mapsAfterStop.get(after)||[];
    links.push(`<div class="stop timeline-map"><span class="timeline-map-title">Abrir ruta en Maps</span><a class="timeline-map-button" href="${url}" target="_blank" rel="noreferrer">${label} ↗</a></div>`);
    mapsAfterStop.set(after,links);
  });
  const mapLinks=after=>(mapsAfterStop.get(after)||[]).join('');
  const timeline=`${mapLinks(-1)}${d.stops.map((s,i)=>`${s.group?`<h3 class="timeline-group-label">${s.group}</h3>`:''}<div class="stop"><time>${s.time}</time><h3>${s.title}</h3><p>${s.text}</p>${s.place?`<a class="route-link" href="lugares.html#place-${s.place}">Más info ↗</a>`:''}</div>${mapLinks(i)}`).join('')}`;
  $('#dayContent').innerHTML=`<article class="day-panel"><div class="day-intro" data-day="${d.id}"><h2>${d.title}</h2><p>${d.intro}</p></div>${d.alert?`<div class="day-alert">${d.alert}</div>`:''}<div class="timeline">${timeline}</div></article>`;

}
const categories=['Todos','Ciudad e historia','Arquitectura','Arte y diseño','Tecnología','Memoria'];
function renderPlaces(){ const filters=$('#guideFilters');if(!filters)return;filters.innerHTML=categories.map((x,i)=>`<button class="chip ${i===0?'active':''}" data-filter="${x}">${x}</button>`).join('');$$('.chip').forEach(b=>b.onclick=()=>filterPlaces(b.dataset.filter));filterPlaces('Todos');const target=location.hash.match(/^#place-(.+)$/);if(target){const card=$(`#place-${target[1]}`);if(card){card.open=true;card.scrollIntoView({block:'start'})}} }
function filterPlaces(cat){
  $$('.chip').forEach(b=>b.classList.toggle('active',b.dataset.filter===cat));
  const arr=cat==='Todos'?places:places.filter(p=>p.category===cat);
  $('#placeList').innerHTML=arr.map(p=>{
    const mapsUrl=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name}, ${p.local}, Praga`)}`;
    return `<details class="place-card" id="place-${p.id}"><summary><span class="place-number day-${p.day}">${20+p.day}</span><span><h3>${p.name}</h3><small>${p.local} · ${p.period}</small></span></summary><div class="place-body">${p.photo===false?'':`<img class="place-photo" src="assets/places/${p.id}.jpg" alt="Foto de ${escapeHTML(p.name)}" loading="lazy" decoding="async">`}<p>${p.story}</p><div class="lens art"><span class="lens-icon" aria-hidden="true">🖼️</span><span class="sr-only">El rollo artístico</span><p>${p.art}</p></div><div class="lens"><span class="lens-icon" aria-hidden="true">⚙️</span><span class="sr-only">Cómo va esto</span><p>${p.tech}</p></div><div class="lens look"><span class="lens-icon" aria-hidden="true">👁️</span><span class="sr-only">No os perdáis</span><p>${p.look}</p></div><div class="place-links"><a class="source-link" href="${p.source}" target="_blank" rel="noreferrer">Más info por si acaso ↗</a><a class="source-link" href="${mapsUrl}" target="_blank" rel="noreferrer">Ver en Maps ↗</a></div></div></details>`;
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
  list.innerHTML=foods.map(([icon,name,desc,imageId])=>`<details class="food-card"><summary><span class="food-icon" aria-hidden="true">${icon}</span><span class="food-summary-copy"><h2>${name}</h2><p>${desc}</p></span></summary><div class="food-details"><div class="food-image" data-image-placeholder><div class="food-image-placeholder" aria-hidden="true">Falta la foto · ${imageId}.jpg</div><img class="food-photo" src="assets/foods/${imageId}.jpg" alt="Foto de ${escapeHTML(name)}" loading="lazy" decoding="async"></div></div></details>`).join('');
}
renderPreview();renderDays();renderPlaces();renderFoods();initialiseImagePlaceholders(document);
const searchToggle=$('#searchToggle'),searchPanel=$('#searchPanel'),searchInput=$('#searchInput');
const closeSearch=()=>{searchPanel.hidden=true;searchToggle.setAttribute('aria-expanded','false');searchInput.value='';$('#searchResults').innerHTML=''};
searchToggle.setAttribute('aria-expanded','false');searchToggle.onclick=()=>{searchPanel.hidden=!searchPanel.hidden;searchToggle.setAttribute('aria-expanded',String(!searchPanel.hidden));if(!searchPanel.hidden)searchInput.focus()};$('#searchClose').onclick=closeSearch;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!searchPanel.hidden){closeSearch();searchToggle.focus()}});
searchInput.addEventListener('input',()=>{const q=searchInput.value.trim().toLocaleLowerCase('es');if(q.length<2){$('#searchResults').innerHTML='';return}const hits=places.filter(p=>`${p.name} ${p.local} ${p.period} ${p.story} ${p.art} ${p.tech}`.toLocaleLowerCase('es').includes(q)).slice(0,8);const mealHits=foods.filter(f=>f.join(' ').toLocaleLowerCase('es').includes(q));$('#searchResults').innerHTML=[...hits.map(p=>`<a class="search-result" href="lugares.html#place-${p.id}" data-search-place><b>${p.name}</b><small>${p.local} · ${days[p.day-1].date}</small></a>`),...mealHits.map(f=>`<a class="search-result" href="comida.html" data-search-food><b>${f[1]}</b><small>Para comer y beber</small></a>`)].join('')||'<p class="empty-state">Nada por aquí con esa palabra. Prueba con otra cosa.</p>'});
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
      currencyResult.textContent='Pon un número que tenga sentido';
      return;
    }
    const result=amount*rate;
    if(!Number.isFinite(result)){
      currencyResult.textContent='Eso es un número demasiado loco';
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
    currencyAmountLabel.textContent=isCzkToEur?'¿Cuántas coronas (CZK)?':'¿Cuántos euros (€)?';
    currencyRateLabel.textContent=isCzkToEur?'Cambio a ojo (€ por 1 CZK)':'Cambio a ojo (CZK por 1 €)';
    czkRate.value=isCzkToEur?'0.041':'24.40';
    currencyResultLabel.textContent=isCzkToEur?'Te sale en euros:':'Te sale en coronas:';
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
    if(code===1)return ['🌤️','Casi despejado'];
    if(code===2)return ['⛅','Algo nublado'];
    if(code===3)return ['☁️','Nublado'];
    if([45,48].includes(code))return ['🌫️','Niebla'];
    if([51,53,55,56,57].includes(code))return ['🌦️','Chispea'];
    if([61,63,65,66,67,80,81,82].includes(code))return ['🌧️','Llueve'];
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
        const temperatureLabel=index===0?'Ahora mismo':'Máxima';
        return `<div class="weather-day" title="${description}: mínima ${low}°, máxima ${high}°"><small>${dayLabel(date,index)}</small><span class="weather-icon" aria-hidden="true">${icon}</span><b aria-label="${temperatureLabel}: ${temperature} grados">${temperature}°</b><small class="weather-range">${low}° / ${high}°</small></div>`;
      }).join('');
      lastWeatherUpdate=Date.now();
    }catch(error){
      if(!lastWeatherUpdate)weatherForecast.innerHTML='<p class="weather-loading">Ahora mismo no carga el tiempo, toca abrigarse por si acaso.</p>';
    }
  };
  refreshWeather();
  window.setInterval(refreshWeather,30*60*1000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastWeatherUpdate>30*60*1000)refreshWeather()});
}
if('serviceWorker'in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));