/* Svärd & Tangenter: storlek och plats på allt.
   Ändra siffrorna, spara filen och lägg den i samma mapp som index.html.
   Enklast är att ändra i spelet, under Layout, och ladda ner filen därifrån.
   100 är normal storlek. x flyttar åt höger och y uppåt. Negativa tal går åt andra hållet.
   vand: true spegelvänder figuren. */
window.LAYOUT = {
  /* true: fliken Layout syns på kartan. false: den göms, men adressen index.html#layout fungerar ändå */
  visaFlik: true,

  hjalte: { storlek: 100, x: 0, y: 0, vand: false },
  monster: {
    goblin:   { storlek: 80, x: -37, y: 0, vand: false }, /* Goblin */
    gobbow:   { storlek: 75, x: 0, y: 0, vand: false }, /* Goblinskytt */
    wisp:     { storlek: 95, x: -17, y: 0, vand: false }, /* Lyktgubbe */
    witch:    { storlek: 85, x: 0, y: 0, vand: false }, /* Häxa */
    shroom:   { storlek: 81, x: -38, y: 0, vand: false }, /* Flugsvamp */
    bat:      { storlek: 70, x: 3, y: 60, vand: false }, /* Fladdermus */
    oak:      { storlek: 101.5, x: 0, y: 0, vand: false }, /* Ekjätten */
    troll:    { storlek: 125, x: 0, y: 0, vand: false }, /* Troll */
    mino:     { storlek: 115, x: 0, y: 0, vand: false }, /* Minotaur */
    skel:     { storlek: 75, x: -41, y: 0, vand: false }, /* Benrangel */
    mking:    { storlek: 125, x: 0, y: 0, vand: false }, /* Bergakungen */
    crab:     { storlek: 81, x: 0, y: 0, vand: false }, /* Krabba */
    jelly:    { storlek: 80, x: 0, y: 0, vand: false }, /* Manet */
    ghost:    { storlek: 100, x: 0, y: 0, vand: false }, /* Gast */
    swan:     { storlek: 111, x: 0, y: 0, vand: false }, /* Svarta svanen */
    wolf:     { storlek: 100, x: 0, y: 0, vand: false }, /* Varulv */
    yeti:     { storlek: 120, x: 0, y: 0, vand: false }, /* Snöbest */
    queen:    { storlek: 100, x: 0, y: 0, vand: false }, /* Frostdrottningen */
    lindorm:  { storlek: 125, x: 0, y: 0, vand: false }, /* Draken */
    king:     { storlek: 100, x: 0, y: 0, vand: false }, /* Den tysta kungen */
    door:     { storlek: 100, x: 0, y: 0, vand: false }, /* Låst dörr */
  },

  /* mobil och surfplatta i stående läge */
  staende: {
    uppstallning: "over", /* "over" = scenen ovanför noterna, "bredvid" = scenen till vänster om noterna */
    scenHojd: 56, /* scenens höjd i procent av skärmen, när scenen är ovanför */
    scenBredd: 50, /* scenens bredd i procent av skärmen, när scenen är bredvid */
    scenZoom: 100, /* hur nära scenen visas, i procent; större tal ger större figurer */
    tangentHojd: 17.5, /* tangenternas höjd i procent av skärmen */
    notStorlek: 100, /* noternas storlek i procent */
    textStorlek: 100, /* textens storlek i procent */
    avstand: 0, /* extra avstånd mellan riddaren och monstret, om scenen är bred nog */
    teaterBredd: 100, /* hur stor del av bredden teatern fyller, i procent */
  },

  /* dator och surfplatta i liggande läge */
  liggande: {
    uppstallning: "bredvid", /* "over" = scenen ovanför noterna, "bredvid" = scenen till vänster om noterna */
    scenHojd: 47, /* scenens höjd i procent av skärmen, när scenen är ovanför */
    scenBredd: 50, /* scenens bredd i procent av skärmen, när scenen är bredvid */
    scenZoom: 115, /* hur nära scenen visas, i procent; större tal ger större figurer */
    tangentHojd: 20, /* tangenternas höjd i procent av skärmen */
    notStorlek: 130, /* noternas storlek i procent */
    textStorlek: 100, /* textens storlek i procent */
    avstand: 110, /* extra avstånd mellan riddaren och monstret, om scenen är bred nog */
    teaterBredd: 100, /* hur stor del av bredden teatern fyller, i procent */
  },

  /* mobil i liggande läge */
  liggandeMobil: {
    uppstallning: "bredvid", /* "over" = scenen ovanför noterna, "bredvid" = scenen till vänster om noterna */
    scenHojd: 45, /* scenens höjd i procent av skärmen, när scenen är ovanför */
    scenBredd: 38, /* scenens bredd i procent av skärmen, när scenen är bredvid */
    scenZoom: 100, /* hur nära scenen visas, i procent; större tal ger större figurer */
    tangentHojd: 26, /* tangenternas höjd i procent av skärmen */
    notStorlek: 100, /* noternas storlek i procent */
    textStorlek: 90, /* textens storlek i procent */
    avstand: 0, /* extra avstånd mellan riddaren och monstret, om scenen är bred nog */
    teaterBredd: 100, /* hur stor del av bredden teatern fyller, i procent */
  },
};
