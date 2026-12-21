// Sayings, name roots and word patterns. Bilingual strings: 'English|Español'.
Object.assign(TAG_LABEL, {INS:'by, in a language (-z)|mediante, en un idioma (-z)', REL:'that, which (-n on the verb)|que (-n en el verbo)'});
const SAYINGS = [
  {f:'Ezina ekinez egina.', g:'The impossible is done by persevering|Lo imposible se logra perseverando', n:'popular saying|refrán popular'},
  {f:'Izena duen guztia omen da.', g:'Everything that has a name exists|Todo lo que tiene nombre existe', n:'old proverb|refrán antiguo'},
  {f:'Euskara, jalgi hadi plazara.', g:'Basque, go out into the world|Euskera, sal a la plaza', n:'Bernard Etxepare, 1545: the first book printed in Basque|Bernard Etxepare, 1545: el primer libro impreso en euskera'},
  {f:'Hitzak haizeak eramaten ditu.', g:'Words are carried off by the wind|Las palabras se las lleva el viento', n:'the wind is the doer, so haizeak takes -k|el viento es el agente: haizeak lleva -k'},
  {f:'Nolako egurra, halako ezpala.', g:'A chip off the old block|De tal palo, tal astilla', n:'lit. like the wood, so the splinter|lit. como la madera, así la astilla'},
  {f:'Poliki-poliki, urrutira.', g:'Slowly but surely you go far|Poco a poco se llega lejos'},
  {f:'Euskal Herrian euskaraz.', g:'In the Basque Country, in Basque|En Euskal Herria, en euskera', n:'slogan of the language movement|lema del movimiento por el euskera'},
  {f:'Mila esker.', g:'Many thanks|Mil gracias', n:'lit. a thousand thanks|lit. mil gracias'},
];
const ROOTS = [
  {f:'etxe', g:'house|casa', n:'Etxeberria / Echeverría (new house), and Javier from Etxeberri|Etxeberria / Echeverría (casa nueva), y Javier de Etxeberri'},
  {f:'berri', g:'new|nuevo', n:'Etxeberria (new house)|Etxeberria (casa nueva)'},
  {f:'zahar', g:'old|viejo', n:'Etxezarreta (old house)|Etxezarreta (casa vieja)'},
  {f:'iturri', g:'spring, fountain|fuente', n:'Iturbide, Iturriaga'},
  {f:'mendi', g:'mountain|monte', n:'Mendieta, Mendizabal'},
  {f:'zabal', g:'wide|ancho', n:'Zabala, Mendizabal (wide mountain)|Zabala, Mendizabal (monte ancho)'},
  {f:'ibar', g:'valley, riverside|vega', n:'Ibarra, Ibarretxe'},
  {f:'zubi', g:'bridge|puente', n:'Zubiri, Zubizarreta'},
  {f:'goi', g:'high, top|alto', n:'Goikoetxea (the house up high)|Goikoetxea (la casa de arriba)'},
  {f:'aran', g:'valley|valle', n:'Arana, Aranzadi'},
  {f:'harri', g:'stone|piedra', n:'Arrieta (stony place)|Arrieta (pedregal)'},
  {f:'ezker', g:'left|izquierda', n:'probably the source of Spanish "izquierda"|probable origen de "izquierda"'},
  {f:'txabola', g:'hut|chabola', n:'gave Spanish "chabola"|dio el castellano "chabola"'},
  {f:'akelarre', g:'witches\' gathering|aquelarre', n:'aker (billy goat) + larre (meadow)|aker (macho cabrío) + larre (prado)'},
  {f:'sagardoa', g:'cider|sidra', n:'sagar (apple) + ardo (wine)|sagar (manzana) + ardo (vino)'},
];
const PATTERN_TABLES = [
  {h:'Latin you already know|Latín que ya conoces', body:'Basque has borrowed from Latin for 2,000 years.|El euskera lleva 2.000 años tomando palabras del latín.',
    rows:[['Euskara','English|Español','Latin / Spanish|Latín / español'],['liburu','book|libro','libro'],['eliza','church|iglesia','iglesia'],['errege','king|rey','rey (regem)'],['bake','peace|paz','paz (pacem)'],['gaztelu','castle|castillo','castillo'],['denbora','time|tiempo','tempora']]},
  {h:'Word-building pieces|Piezas para formar palabras', body:'Learn the piece once and you can guess new words.|Aprende la pieza una vez y podrás adivinar palabras nuevas.',
    rows:[['Piece|Pieza','Meaning|Significado','Examples|Ejemplos'],['-le','person who|persona que','ikasle, irakasle, idazle'],['-tegi / -degi','place|lugar','okindegi, liburutegi (library|biblioteca)'],['-ari','meal|comida','gosari, bazkari, afari'],['-ero','every|cada','egunero, astero'],['-dun','having|que tiene','euskaldun (with Basque|con euskera)'],['-tasun','-ness|-dad','askatasun (freedom|libertad)'],['-garri','-ing, -able','interesgarri (interesting|interesante)'],['-ago','more|más','mantsoago (slower|más despacio)']]},
];
Object.assign(PARSE, {
'Ezina ekinez egina.':[['Ezina','ezin-a','the impossible|lo imposible','ART'],['ekinez','ekin-ez','by persevering|perseverando','INS'],['egina','egin-a','done|hecho','ART']],
'Izena duen guztia omen da.':[['Izena','izen-a','the name|el nombre','ART'],['duen','du-en','that has|que tiene','REL'],['guztia','guzti-a','all|todo','ART'],['omen','omen','they say|dicen que','','reported-speech word|palabra de "se dice"'],['da','izan','is|es']],
'Euskara, jalgi hadi plazara.':[['Euskara','euskara','Basque|euskera'],['jalgi','jalgi','go out|salir','','old word for irten|palabra antigua por irten'],['hadi','izan','(you) be|(tú) sé','','old familiar imperative|imperativo familiar antiguo'],['plazara','plaza-ra','to the square|a la plaza','ALL']],
'Hitzak haizeak eramaten ditu.':[['Hitzak','hitz-ak','the words|las palabras','PL'],['haizeak','haize-a-k','the wind (doer)|el viento (agente)','ERG'],['eramaten','eraman-ten','carries off|se lleva','IMPF'],['ditu','ukan','(it) has them|(las)','','plural object|objeto plural']],
'Nolako egurra, halako ezpala.':[['Nolako','nola-ko','what kind of|qué tipo de'],['egurra','egur-ra','the wood|la madera','ART'],['halako','hala-ko','that kind of|tal'],['ezpala','ezpal-a','the splinter|la astilla','ART']],
'Poliki-poliki, urrutira.':[['Poliki-poliki','poliki','slowly|despacio','','doubling = gradually|duplicar = poco a poco'],['urrutira','urruti-ra','to far away|a lo lejos','ALL']],
'Euskal Herrian euskaraz.':[['Euskal Herrian','Euskal Herri-a-n','in the Basque Country|en Euskal Herria','INE'],['euskaraz','euskara-z','in Basque|en euskera','INS']],
'Mila esker.':[['Mila','mila','a thousand|mil'],['esker','esker','thanks|gracias']],
});
