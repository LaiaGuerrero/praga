const places = [
 {id:'wenceslas',day:1,category:'Ciudad e historia',name:'Plaza de Wenceslao',local:'Václavské náměstí',period:'Ciudad Nueva | desde 1348',story:'No es una plaza al uso, sino un bulevar en cuesta que acaba en el Museo Nacional. Carlos IV montó aquí el mercado de caballos en el siglo XIV. La estatua de san Wenceslao a caballo (1912) ha visto de todo: celebraciones, protestas y las manifestaciones de la Revolución de Terciopelo en 1989.',art:'La escultura es puro orgullo nacional del XIX: el santo patrón rodeado de otros santos bohemios, como unos guardaespaldas en bronce y piedra.',tech:'La cuesta hace de escenario gigante. Debajo de cada extremo tenéis metro para moveros rápido: Muzeum (líneas A y C) y Můstek (líneas A y B).',look:'Mirad desde abajo hacia el Museo Nacional y luego daos la vuelta para ver cómo cae la ciudad.',source:'https://prague.eu/en/objevujte/wenceslas-square-vaclavske-namesti'},
 {id:'museum',day:1,category:'Arquitectura',name:'Museo Nacional (por fuera)',local:'Národní muzeum',period:'Neorrenacimiento · 1885–1891',story:'Lo levantaron a lo grande para presumir de ciencia e historia checa. Reabrió tras una reforma brutal en 2018 (justo para el centenario de Checoslovaquia) y dentro guarda el Panteón con figuras clave del país.',art:'Fachada simétrica, escalinata y cúpula: el típico "templo del saber" del siglo XIX para impresionar nada más verlo.',tech:'Josef Schulz diseñó el hall y la cúpula. La parte nueva enganchada al edificio histórico mezcla piedra y vidrio.',look:'Fijaos en los agujeros de bala en la fachada: los dejaron a propósito para recordar la invasión soviética de 1968.',source:'https://www.nm.cz/en/rents/rent-our-building/historical-building-of-the-national-museum'},
 {id:'lucerna',day:1,category:'Arte y diseño',name:'Pasaje Lucerna y el caballo',local:'Pasáž Lucerna',period:'Pasaje comercial · principios del siglo XX',story:'Los pasajes son atajos cubiertos que cruzan manzanas llenos de tiendas, cafés y cines. En la cúpula de este, David Černý colgó en el 2000 una troleada épica: san Wenceslao montado en un caballo muerto y boca abajo.',art:'Es una parodia directa de la estatua solemne que acabáis de ver fuera. Cero solemnidad, 100% humor negro checo.',tech:'Está hecha de poliestireno para que pese poco y no tire abajo la cúpula. Vale la pena mirarla desde varios pisos.',look:'Buscad el caballo colgado y comparadlo con el de la plaza.',source:'https://prague.eu/en/objevujte/statue-the-horse/'},
 {id:'oldtown',day:1,category:'Ciudad e historia',name:'Plaza de la Ciudad Vieja',local:'Staroměstské náměstí',period:'Mercado desde el siglo X',story:'El corazón de Praga desde hace mil años. Aquí se mezcla todo: casas medievales, las torres góticas de Týn, la iglesia barroca de San Nicolás, el palacio Kinský y el Ayuntamiento. En el suelo veréis 27 cruces blancas por los nobles ejecutados en 1621.',art:'El monumento a Jan Hus (1915) es puro Art Nouveau y simbolismo: mezcla al reformador religioso con figuras de resistencia.',tech:'Algunas casas parecen tener los sótanos hundidos porque hace siglos subieron el nivel de la calle para evitar inundaciones. Buscad también la línea del meridiano de Praga en el suelo.',look:'Cazad las 27 cruces junto al Ayuntamiento y sacad fotón a las torres de Týn.',source:'https://prague.eu/en/objevujte/old-town-square-staromestske-namesti'},
 {id:'clock',day:1,category:'Tecnología',name:'Reloj Astronómico',local:'Pražský orloj',period:'Mecanismo iniciado hacia 1410',story:'Obra de Mikuláš de Kadaň y el astrónomo Jan Šindel. Cada hora en punto salen los doce apóstoles y varias figuras móviles en un mini teatro mecánico. Lo de que dejaron ciego al maestro Hanuš para que no hiciera otro igual es puro cuento, pero mola.',art:'La esfera de abajo es un calendario precioso con copias de las pinturas de los meses de Josef Mánes (siglo XIX).',tech:'El disco de arriba marca el horizonte, el ecuador celeste y varias formas antiguas de medir el tiempo. Nada de mirar la hora rápido: es una computadora medieval.',look:'Buscad el anillo del zodiaco, el Sol dorado y dónde está respecto al horizonte.',source:'https://prague.eu/en/about-the-old-town-astronomical-clock/'},
 {id:'castle',day:2,category:'Ciudad e historia',name:'Castillo de Praga',local:'Pražský hrad',period:'Complejo fundado hacia 880',story:'Ojo, que no es un castillo de cuento con una sola torre: es una mini ciudad de patios, palacios e iglesias que fue creciendo con cada rey. Desde el siglo X mandaban desde aquí y hoy sigue siendo la sede del presidente.',art:'Cada patio tiene un estilo distinto según la época en que lo reformaron; es como un collage gigante de arquitectura.',tech:'Está en lo alto de la colina controlando el río y los cruces. Los patios en fila funcionaban como filtros de seguridad.',look:'Antes de cruzar, fijaos en cómo las puertas y patios enmarcan la Catedral al fondo.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/other/history-of-prague-castle-10340'},
 {id:'vitus',day:2,category:'Arquitectura',name:'Catedral de San Vito',local:'Katedrála sv. Víta',period:'Gótica desde 1344 · acabada en 1929',story:'Aquí hubo primero una iglesia redonda (925), luego una basílica y por fin esta catedral gótica que impulsó Carlos IV. Las guerras husitas pararon la obra y no la terminaron del todo hasta 1929.',art:'La Capilla de San Wenceslao está forrada de piedras semipreciosas y frescos del XIV. Y no os perdáis la vidriera de Alfons Mucha, que mete estilo modernista en medio del gótico.',tech:'Bóvedas de crucería y arbotantes aguantan el peso para poder abrir ventanales enormes. Ojo: casi todas las vidrieras son de los siglos XIX y XX, no medievales.',look:'Comparad la parte gótica antigua con la entrada neogótica más moderna.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/objects-for-visitors/st.-vitus-cathedral-10330'},
 {id:'vladislav',day:2,category:'Tecnología',name:'Antiguo Palacio Real y Salón Vladislav',local:'Starý královský palác',period:'Salón rehecho c. 1490–1502',story:'Benedikt Ried mezcló gótico tardío con toques renacentistas. Aquí se hacían banquetes, mercados de lujo y hasta torneos a caballo bajo techo. En el ala Ludwig está la famosa ventana de la Defenestración de 1618, cuando tiraron a unos gobernadores por la ventana y liaron la Guerra de los Treinta Años.',art:'La bóveda tiene nervios que hacen curvas súper elegantes y unos ventanales enormes que llenan todo de luz.',tech:'Conseguieron cubrir un salón gigante sin plantar ni una columna en medio. Además, tiene una rampa (Escalera de los Jinetes) hecha para que los caballeros subieran montados.',look:'Mirad el techo de piedra y asomaos a la ventana donde empezó el lío de 1618.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/objects-for-visitors/old-royal-palace-10332'},
 {id:'george',day:2,category:'Arquitectura',name:'Basílica de San Jorge',local:'Bazilika sv. Jiří',period:'Fundada hacia 920 · románica',story:'La fundó el príncipe Vratislao I y la reconstruyeron tras un incendio en 1142. Aquí están enterrados varios miembros de la primera dinastía checa. Por fuera es barroca y rojiza, pero por dentro es puro románico.',art:'Después de lo alta y luminosa que es San Vito, entrar aquí da sensación de cueva acogedora, sobria y pegada al suelo.',tech:'Muros gordísimos y ventanas pequeñas: la única forma de que no se cayera el techo en el siglo XII.',look:'Comparad la luz y el grosor de las paredes con la catedral de al lado.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/objects-for-visitors/st.-georges-basilica-and-convent-10333'},
 {id:'goldenlane',day:2,category:'Ciudad e historia',name:'Callejón del Oro',local:'Zlatá ulička',period:'Fortificaciones de fines del siglo XV',story:'Casitas diminutas pegadas a la muralla donde vivían los guardias del castillo, artesanos y familias (lo de los alquimistas fabricando oro es más mito que otra cosa). Franz Kafka vivió y escribió en el nº 22 entre 1916 y 1917.',art:'Los colores tan vivos de las fachadas los diseñó el ilustrador Jiří Trnka en los años 50.',tech:'Aprovecharon hasta el último centímetro de la muralla defensiva para construir estas pequeñas viviendas.',look:'En el nº 12 veréis la historia de una señora que escondió rollos de cine durante la ocupación nazi.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/objects-for-visitors/golden-lane-10334'},
 {id:'daliborka',day:2,category:'Ciudad e historia',name:'Torre Daliborka',local:'Daliborka',period:'Torre defensiva del siglo XV',story:'Esta torre redonda formaba parte de las fortificaciones del Castillo y más tarde se utilizó como prisión. Su nombre está ligado a Dalibor de Kozojedy, uno de sus primeros presos según la tradición.',art:'Su silueta cilíndrica y sus muros robustos contrastan con las casitas de colores del Callejón del Oro, justo al lado.',tech:'La torre tenía varios niveles, troneras defensivas y una mazmorra en la parte inferior.',look:'Al final del Callejón del Oro, fijaos en la forma redonda de la torre y en sus aberturas defensivas.',source:'https://www.hrad.cz/en/prague-castle-for-visitors/objects-for-visitors/golden-lane-10334',photo:false},
 {id:'nerudova',day:2,category:'Ciudad e historia',name:'Nerudova y Malá Strana',local:'Nerudova · Malá Strana',period:'Ruta real de coronación',story:'Esta calle empinada era por donde subían los reyes a coronarse. El barrio de Malá Strana creció a los pies del castillo y hoy es un laberinto precioso de palacios barrocos y callejuelas.',art:'Antes de que existieran los números de portal, las casas se distinguían por símbolos en la fachada: leones, llaves, cálices o soles.',tech:'Cuesta abajo y con adoquines: en diciembre puede resbalar, así que id con buen calzado.',look:'Elegid cada uno un símbolo de fachada e inventaos qué familia vivía ahí.',source:'https://prague.eu/en/'},
 {id:'lennon',day:2,category:'Arte y diseño',name:'Muro de Lennon',local:'Lennonova zeď',period:'Mural de paz y protesta desde 1980',story:'Cuando asesinaron a John Lennon en 1980, la gente empezó a pintar letras de los Beatles y mensajes de paz aquí. La policía comunista lo pintaba de blanco y al día siguiente volvía a estar lleno. Se convirtió en símbolo de libertad.',art:'Cambia todo el rato porque sigue siendo un muro vivo. Lennon jamás pisó Praga, pero el sitio ya es suyo.',tech:'Hoy está permitido pintar con lápiz, rotulador o tiza, pero ojo con los sprays que están prohibidos.',look:'Haced fotos de cerca a las capas de pintura y mensajes superpuestos.',source:'https://prague.eu/en/objevujte/john-lennon-wall-zed-johna/'},
 {id:'kampa',day:2,category:'Tecnología',name:'Isla de Kampa y canal Čertovka',local:'Ostrov Kampa',period:'Molinos, talleres y jardines',story:'Una isla artificial formada entre el río Moldava y el canal Čertovka ("canal del Diablo"). Antiguamente estaba llena de molinos y huertos; hoy es un parque súper tranquilo junto al agua.',art:'Buscad los bebés gigantes sin cara gateando (otra obra de David Černý) y la rueda de madera del viejo molino.',tech:'El canal movía los molinos con la fuerza del agua antes de convertirse en rincón de paseo.',look:'Asomaos al canal y ved cómo el agua separa la isla del resto del barrio.',source:'https://prague.eu/en/objevujte/kampa/'},
 {id:'bridge',day:2,category:'Tecnología',name:'Puente de Carlos',local:'Karlův most',period:'Construcción iniciada en 1357',story:'Lo mandó hacer Carlos IV en 1357 (dicen que puso la primera piedra en una fecha capicúa numerológica) tras llevarse una riada el puente anterior. Las 30 estatuas de santos se fueron poniendo siglos después.',art:'La torre de entrada desde la Ciudad Vieja es una joya gótica. La estatua más sobada es la de san Juan Nepomuceno: tocadla por si acaso da suerte.',tech:'Aguanta gracias a arcos de piedra maciza. Curiosidad: hasta 1965 pasaban tranvías y coches por encima.',look:'Buscad a Bradáč ("el barbudo"), una cara tallada en el muro junto al río que servía para medir si venía inundación.',source:'https://prague.eu/en/objevujte/charles-bridge-karluv-most/'},
 {id:'josefov',day:3,category:'Ciudad e historia',name:'Josefov, antiguo Barrio Judío',local:'Josefov',period:'Reformas urbanas de fines del siglo XIX',story:'Durante siglos fue el barrio judío amurallado. A finales del XIX tiraron casi todo abajo para higienizar la zona y abrir avenidas pijas como Pařížská, pero por suerte se salvaron las sinagogas principales y el cementerio.',art:'El contraste entre las tiendas de lujo de Pařížská y las sinagogas históricas que sobrevivieron es brutal.',tech:'La reforma urbana cambió calles estrechas por bulevares amplios, borrando gran parte del barrio original.',look:'Pensad mientras camináis que lo que queda en pie es solo una pequeña parte de lo que hubo.',source:'https://www.jewishmuseum.cz/en/info/visit/'},
 {id:'maisel',day:3,category:'Arquitectura',name:'Sinagoga Maisel',local:'Maiselova synagoga',period:'Renacentista 1590–1592 · neogótica actual',story:'La pagó Mordecai Maisel, un líder judío riquísimo de la época de Rodolfo II. Se quemó en 1689 y la reconstruyeron varias veces hasta darle el toque neogótico que tiene hoy.',art:'Dentro tenéis una expo muy buena sobre la historia judía en Bohemia y Moravia.',tech:'Tenía veinte pilares y tras el incendio se quedó en catorce. Hay una animación digital de una maqueta antigua de Praga que mola mucho.',look:'Fijaos en su fachada neogótica e imaginad cómo sería en el Renacimiento.',source:'https://www.jewishmuseum.cz/en/explore/sites/maisel-synagogue/'},
 {id:'cemetery',day:3,category:'Ciudad e historia',name:'Cementerio Judío Antiguo',local:'Starý židovský hřbitov',period:'En uso 1439–1787',story:'Es uno de los cementerios judíos más antiguos de Europa y impresiona muchísimo. Hay más de 12.000 lápidas amontonadas: como no podían ampliar el terreno, iban echando tierra encima y enterrando por capas (hasta diez niveles en algunos sitios).',art:'Fijaos en los dibujos de las lápidas: manos bendiciendo, jarras, uvas o animales indican el apellido o el oficio del difunto.',tech:'Las raíces de los árboles y el paso del tiempo han ido inclinando y moviendo las lápidas creando ese paisaje tan surrealista.',look:'Id con calma, respetad el silencio y fijaos en los símbolos tallados en la piedra.',source:'https://www.jewishmuseum.cz/en/explore/sites/old-jewish-cemetery/'},
 {id:'pinkas',day:3,category:'Memoria',name:'Sinagoga Pinkas',local:'Pinkasova synagoga',period:'1535 · memorial de la Shoah',story:'Pone los pelos de punta. Todas las paredes interiores están pintadas a mano con los nombres de casi 80.000 judíos checos asesinados en el Holocausto. Arriba se exponen los dibujos que hicieron los niños en el campo de Terezín.',art:'La caligrafía convierte las paredes en un homenaje íntimo y sobrecogedor, ordenado por pueblos y familias.',tech:'Se recopiló todo a partir de listas de deportación y archivos. Hay pantallas donde se pueden consultar historias y nombres.',look:'Tomaos un momento en silencio para leer los nombres en las paredes.',source:'https://www.jewishmuseum.cz/en/explore/sites/pinkas-synagogue/'},
 {id:'klausen',day:3,category:'Arquitectura',name:'Sinagoga Klausen',local:'Klausová synagoga',period:'Barroca · 1694',story:'Se levantó tras el incendio de 1689 sobre una antigua escuela talmúdica ligada al famoso rabino Loew. Ojo: está cerrada por obras de reforma hasta 2028, así que la veremos solo por fuera.',art:'Es la sinagoga más grande del antiguo barrio y un buen ejemplo del barroco local.',tech:'Como está en obras en diciembre de 2026, ni os molestéis en hacer cola aquí: foto por fuera y seguimos.',look:'Echad un vistazo al edificio desde fuera antes de pasar a la siguiente.',source:'https://www.jewishmuseum.cz/en/explore/sites/klausen-synagogue/'},
 {id:'spanish',day:3,category:'Arquitectura',name:'Sinagoga Española',local:'Španělská synagoga',period:'1868 · decoración 1882–1883',story:'Se llama "Española" no porque hubiera judíos españoles aquí, sino porque la decoraron imitando la Alhambra de Granada y el arte mudéjar. Es espectacular por dentro.',art:'Cúpula dorada, estucos árabes y vitrales de colores: brilla por todas partes. Además tiene una expo sobre los siglos XIX y XX.',tech:'Su acústica es tan buena que suelen hacer conciertos de música clásica con su órgano.',look:'Levantad la cabeza hacia la cúpula y flipad con los detalles dorados.',source:'https://www.jewishmuseum.cz/en/explore/sites/spanish-synagogue/'},
 {id:'oldnew',day:3,category:'Arquitectura',name:'Sinagoga Vieja-Nueva',local:'Staronová synagoga',period:'Gótica temprana · siglo XIII',story:'La sinagoga en activo más antigua de Europa (lleva funcionando desde el siglo XIII). Primero fue la "Nueva", pero al abrir otras más modernas se quedó como "Vieja-Nueva". Cuenta la leyenda que en su desván duerme el Golem de barro.',art:'Es pequeña, oscura y súper auténtica. Sigue siendo lugar de culto activo, no solo un museo.',tech:'Tiene bóvedas góticas de cinco nervios (en vez de cuatro) para no formar cruces en el techo.',look:'Respetad las normas de vestimenta y silencio al entrar.',source:'https://www.synagogue.cz/en/old-new-synagogue'},
 {id:'powder',day:3,category:'Arquitectura',name:'Torre de la Pólvora',local:'Prašná brána',period:'Fundada en 1475 · toque neogótico XIX',story:'Era una de las puertas de entrada a la Ciudad Vieja y desde aquí arrancaban los reyes hacia el castillo para coronarse. En el siglo XVIII la usaron para guardar pólvora, y de ahí el nombre (y el color negro del hollín).',art:'Llena de estatuas de reyes, escudos y pináculos góticos que imponían respeto al entrar a la ciudad.',tech:'Mide 65 metros y si os animáis a subir sus 186 escalones de caracol, hay mirador a 44 metros.',look:'Fijaos en cómo contrasta esta torre negra medieval con el edificio modernista que tiene pegado.',source:'https://prague.eu/en/objevujte/powder-gate-tower-prasna-brana/'},
 {id:'municipal',day:3,category:'Arte y diseño',name:'Casa Municipal',local:'Obecní dům',period:'Art Nouveau · 1905–1911',story:'Una joya del Art Nouveau levantada donde antes estaba el palacio real. Aquí se proclamó la independencia de Checoslovaquia en 1918. Alfons Mucha decoró por dentro la Sala del Alcalde.',art:'Mosaicos, vidrieras, hierro forjado y dorado por todos lados. No os perdáis el mosaico gigante sobre la entrada.',tech:'Cuando se inauguró era lo más moderno de Europa: tenía ascensores, correo neumático y ventilación avanzada.',look:'Mirad juntas la Torre de la Pólvora y la Casa Municipal: dos épocas chocando cara a cara.',source:'https://prague.eu/en/objevujte/municipal-house-obecni-dum/'},
 {id:'rudolfinum',day:3,category:'Arquitectura',name:'Rudolfinum',local:'Rudolfinum',period:'Neorrenacimiento · 1876–1884',story:'Sala de conciertos y galería de arte junto al río. Aquí dio su primer concierto la Filarmónica Checa dirigida por Dvořák en 1896. Entre guerras fue la sede del Parlamento checoslovaco.',art:'Columnas, escalinata y estatuas de compositores en el tejado: elegancia pura mirando al Moldava.',tech:'Su sala principal (Sala Dvořák) tiene una acústica brutal para más de mil personas.',look:'Buscad las estatuas de músicos en lo alto y disfrutad de las vistas al río.',source:'https://prague.eu/en/objevujte/rudolfinum/'},
 {id:'river',day:3,category:'Ciudad e historia',name:'Paseo junto al Moldava',local:'Vltava',period:'El río que parte Praga en dos',story:'El Moldava ha sido autopista comercial, fuente de energía para molinos y culpable de unas cuantas inundaciones históricas. Pasear por su orilla da las mejores vistas de los puentes y el castillo.',art:'Con la luz baja de diciembre, los reflejos del castillo y los puentes en el agua son de postal.',tech:'Los muelles están hechos a distintos niveles para aguantar las crecidas del río.',look:'Bajad desde el Rudolfinum hacia el sur mirando de vez en cuando hacia atrás.',source:'https://prague.eu/en/'},
 {id:'dancing',day:3,category:'Arquitectura',name:'Casa Danzante',local:'Tančící dům',period:'1992–1996 · arquitectura contemporánea',story:'El edificio más raro y moderno del centro, diseñado por Vlado Milunić y Frank Gehry. Le llaman "Fred y Ginger" porque parece una pareja bailando (una torre de piedra y otra de cristal). Se levantó en un hueco dejado por una bomba en 1945.',art:'Rompe por completo con todos los edificios clásicos de alrededor, dando sensación de movimiento.',tech:'Aunque parezca una escultura loca, por dentro son oficinas, un hotel y un bar arriba con buenas vistas.',look:'Sacad la foto desde la esquina del río para pillar bien la curva del edificio.',source:'https://prague.eu/en/objevujte/dancing-house-tancici-dum'}
];

const days=[
 {id:1,label:'Día 1',date:'Lun 21 dic',title:'Aterrizaje y primer pateo',intro:'Madrugón, vuelo a Praga y primera vuelta por el centro histórico.',stops:[
  {time:'05:25',title:'Salimos de casa',text:'Toca madrugar: salimos con tiempo para estar en aeropuerto T1 a las 6:15.'},
  {time:'06:15',title:'Aeropuerto de Barcelona',text:'Directos a pasar el control de seguridad y buscar puerta de embarque de Vueling.'},
  {time:'07:50',title:'Barcelona → Praga',text:'Volamos con Vueling, número de vuelo VY1194.'},
  {time:'10:20',title:'¡Ya estamos en Praga!',text:'Llegada al aeropuerto Václav Havel (PRG). Al llegar, vamos al hotel con transporte público.'},
  {time:'14:00',title:'Check-in Hotel Prague Star',text:'Dejamos mochilas, nos abrigamos bien y salimos cuando estemos listos.'},
  {time:'Tarde',title:'Hotel → Plaza de Wenceslao',text:'Salimos del hotel y caminamos hasta la plaza de Wenceslao.'},
  {time:'Tarde',title:'Plaza de Wenceslao y Museo',text:'Subimos el bulevar hasta el Museo Nacional y saludamos a san Wenceslao a caballo.',place:'wenceslas'},
  {time:'Tarde',title:'Paseo de Wenceslao a Lucerna',text:'Caminamos desde la plaza de Wenceslao hasta el Pasaje Lucerna.'},
  {time:'Tarde',title:'Pasaje Lucerna',text:'Nos colamos en la galería cubierta para ver el caballo colgado boca abajo de David Černý.',place:'lucerna'},
  {time:'Tarde',title:'Paseo hasta el centro histórico',text:'Desde el Pasaje Lucerna caminamos hasta la Plaza de la Ciudad Vieja.'},
  {time:'Tarde',title:'Plaza de la Ciudad Vieja',text:'Paseo hasta el centro histórico para ver el Reloj Astronómico, las torres de Týn y el mercadillo navideño con algo caliente en la mano.',place:'oldtown'},
  {time:'Tarde',title:'Volvemos al hotel',text:'Al terminar la visita, caminamos desde la Plaza de la Ciudad Vieja hasta el Hotel Prague Star.'}],maps:[
  ['Hotel → Plaza de Wenceslao','https://www.google.com/maps/dir/?api=1&origin=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&destination=Wenceslas+Square,+Prague&travelmode=walking',5],
  ['Plaza de Wenceslao → Pasaje Lucerna','https://www.google.com/maps/dir/?api=1&origin=Wenceslas+Square,+Prague&destination=Lucerna+Passage,+Prague&travelmode=walking',7],
  ['Pasaje Lucerna → Plaza de la Ciudad Vieja','https://www.google.com/maps/dir/?api=1&origin=Lucerna+Passage,+Prague&destination=Old+Town+Square,+Prague&travelmode=walking',9],
  ['Plaza de la Ciudad Vieja → Hotel Prague Star','https://www.google.com/maps/dir/?api=1&origin=Old+Town+Square,+Prague&destination=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&travelmode=walking',11]]},
 {id:2,label:'Día 2',date:'Mar 22 dic',title:'Castillo, Malá Strana y Puente de Carlos',intro:'Subimos al Castillo a primera hora y luego vamos bajando hasta cruzar el río.',stops:[
  {time:'08:10 aprox.',title:'Hotel → Castillo de Praga',text:'Salimos andando o en transporte público hasta el Castillo.'},
  {time:'09:00',title:'Entrada al Castillo',text:'Empezamos la visita recorriendo los patios del complejo histórico, que sigue siendo la sede del presidente checo.',place:'castle',group:'Visita al Castillo de Praga'},
  {time:'Visita al Castillo',title:'Catedral de San Vito',text:'Visitamos la catedral gótica, su Capilla de San Wenceslao y la vidriera de Mucha.',place:'vitus'},
  {time:'Visita al Castillo',title:'Antiguo Palacio Real',text:'Entramos al gran Salón Vladislav y vemos la ventana relacionada con la defenestración de 1618.',place:'vladislav'},
  {time:'Visita al Castillo',title:'Basílica de San Jorge',text:'Descubrimos esta iglesia románica, una de las más antiguas del complejo del Castillo.',place:'george'},
  {time:'Visita al Castillo',title:'Callejón del Oro',text:'Paseamos entre las casitas de colores y vemos la casa donde escribió Kafka.',place:'goldenlane'},
  {time:'Visita al Castillo',title:'Torre Daliborka',text:'Terminamos esta parte de la visita en la torre defensiva que más tarde se utilizó como prisión.',place:'daliborka'},
  {time:'Tarde',title:'Castillo → Nerudova',text:'Al terminar la visita al Castillo, bajamos caminando hasta Nerudova.'},
  {time:'Tarde',title:'Nerudova',text:'Recorremos esta calle empinada entre fachadas barrocas y buscamos los símbolos de las casas.',place:'nerudova'},
  {time:'Tarde',title:'Nerudova → Muro de Lennon',text:'Seguimos el paseo desde Nerudova hasta el Muro de Lennon.'},
  {time:'Tarde',title:'Muro de Lennon',text:'Visitamos el muro lleno de grafitis y mensajes de paz.',place:'lennon'},
  {time:'Tarde',title:'Muro de Lennon → Kampa',text:'Continuamos andando desde el Muro de Lennon hasta la isla de Kampa.'},
  {time:'Tarde',title:'Isla de Kampa',text:'Paseamos junto al canal del molino y buscamos los bebés gigantes de David Černý.',place:'kampa'},
  {time:'Tarde',title:'Kampa → Puente de Carlos',text:'Desde Kampa caminamos hasta el Puente de Carlos.'},
  {time:'Tarde',title:'Puente de Carlos',text:'Cruzamos el puente buscando a Bradáč, la cara tallada en el muro junto al río.',place:'bridge'},
  {time:'Tarde',title:'Volvemos al hotel',text:'Al terminar el paseo, volvemos andando desde el Puente de Carlos hasta el Hotel.'}],maps:[
  ['Hotel → Castillo','https://www.google.com/maps/dir/?api=1&origin=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&destination=Prague+Castle,+Prague&travelmode=transit',0],
  ['Castillo → Nerudova','https://www.google.com/maps/dir/?api=1&origin=Prague+Castle,+Prague&destination=Nerudova,+Prague&travelmode=walking',7],
  ['Nerudova → Muro de Lennon','https://www.google.com/maps/dir/?api=1&origin=Nerudova,+Prague&destination=Lennon+Wall,+Prague&travelmode=walking',9],
  ['Muro de Lennon → Kampa','https://www.google.com/maps/dir/?api=1&origin=Lennon+Wall,+Prague&destination=Kampa+Island,+Prague&travelmode=walking',11],
  ['Kampa → Puente de Carlos','https://www.google.com/maps/dir/?api=1&origin=Kampa+Island,+Prague&destination=Charles+Bridge,+Prague&travelmode=walking',13],
  ['Puente de Carlos → Hotel Prague Star','https://www.google.com/maps/dir/?api=1&origin=Charles+Bridge,+Prague&destination=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&travelmode=walking',15]]},
 {id:3,label:'Día 3',date:'Mié 23 dic',title:'Josefov, sinagogas y paseo junto al río',intro:'Recorremos Josefov y sus sinagogas, entrando en las que estén abiertas, y terminamos en la Torre de la Pólvora; por la tarde seguimos junto al Moldava.',stops:[
  {time:'Mañana',title:'Hotel → Josefov',text:'Salimos del Hotel y caminamos hasta el Museo Judío de Praga.'},
  {time:'Mañana',title:'Josefov, antiguo Barrio Judío',text:'Paseamos por el antiguo barrio judío antes de visitar el cementerio y sus sinagogas.',place:'josefov'},
  {time:'Mañana',title:'Cementerio Judío Antiguo',text:'Recorremos el histórico cementerio, con miles de lápidas acumuladas a lo largo de los siglos.',place:'cemetery'},
  {time:'Mañana',title:'Sinagogas de Josefov',text:'Después del cementerio, iremos viendo las sinagogas del barrio y entraremos en las que estén abiertas.'},
  {time:'Mañana',title:'Sinagoga Pinkas',text:'Es un memorial a las víctimas judías de Bohemia y Moravia durante el Holocausto; sus paredes llevan inscritos sus nombres. Si está abierta, entraremos.',place:'pinkas'},
  {time:'Mañana',title:'Sinagoga Klausen',text:'Es una sinagoga barroca con una exposición sobre la vida y las tradiciones judías. Está cerrada por reformas hasta 2028.',place:'klausen'},
  {time:'Mañana',title:'Sinagoga Vieja-Nueva',text:'De origen gótico del siglo XIII, es una de las sinagogas más antiguas de Europa que sigue en activo. Si está abierta, entraremos.',place:'oldnew'},
  {time:'Mañana',title:'Sinagoga Maisel',text:'Fundada a finales del siglo XVI, hoy alberga una exposición sobre la historia de los judíos en Bohemia y Moravia. Si está abierta, entraremos.',place:'maisel'},
  {time:'Mañana',title:'Sinagoga Española',text:'Su decoración de inspiración morisca recuerda a la Alhambra. Si está abierta, entraremos a verla.',place:'spanish'},
  {time:'Mediodía',title:'Hacia la Torre de la Pólvora y la Casa Municipal',text:'Dejamos Josefov y nos acercamos a este conjunto monumental: la Torre de la Pólvora fue una antigua entrada gótica a la Ciudad Vieja y, a su lado, la Casa Municipal destaca por su estilo Art Nouveau.'},
  {time:'Mediodía',title:'Torre de la Pólvora',text:'Llegamos a esta antigua puerta gótica de la Ciudad Vieja.',place:'powder'},
  {time:'Mediodía',title:'Casa Municipal',text:'Nos detenemos en sus mosaicos y esculturas Art Nouveau. En el interior, Alfons Mucha decoró la Sala del Alcalde; aquí se proclamó la independencia de Checoslovaquia en 1918.',place:'municipal'},
  {time:'Tarde',title:'Paseo de tarde junto al Moldava',text:'Seguimos el río, pasamos por el Rudolfinum y terminamos el paseo en la Casa Danzante.'},
  {time:'Tarde',title:'Rudolfinum',text:'Nos acercamos al río para ver la sala de conciertos neorrenacentista.',place:'rudolfinum'},
  {time:'Tarde',title:'Casa Danzante',text:'Paseamos junto al Moldava hasta el edificio conocido como "Fred y Ginger".',place:'dancing'},
  {time:'Tarde',title:'Volvemos al hotel',text:'Al terminar la visita a la Casa Danzante, regresamos andando al Hotel Prague Star.'}],maps:[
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
 {id:4,label:'Día 4',date:'Jue 24 dic',title:'Nochebuena y vuelta a casa',intro:'Checkout a las 11:00, desayuno de despedida y salida con tiempo hacia el aeropuerto para volver a casa.',stops:[
  {time:'11:00',title:'Checkout del hotel',text:'Dejamos la habitación y preparamos el equipaje para salir.'},
  {time:'Después del checkout',title:'Desayuno de despedida',text:'Paramos a desayunar cerca del hotel o en un sitio de camino al aeropuerto, sin alejarnos de la ruta.'},
  {time:'12:50',title:'Llegada al aeropuerto de Praga',text:'Llegamos a la Terminal 2 dos horas antes del vuelo para facturar y pasar los controles.'},
  {time:'14:50',title:'Praga → Barcelona · Ryanair FR3040',text:'Vuelo de vuelta a Barcelona desde la Terminal 2.'},
  {time:'17:15',title:'Llegada a Barcelona',text:'Aterrizamos en Barcelona-El Prat, Terminal 1.'}],maps:[['Hotel → aeropuerto (transporte público)','https://www.google.com/maps/dir/?api=1&origin=Hotel+Prague+Star,+Ve+Sme%C4%8Dk%C3%A1ch+12,+Prague&destination=V%C3%A1clav+Havel+Airport+Prague&travelmode=transit',1]]}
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