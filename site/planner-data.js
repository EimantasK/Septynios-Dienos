// Ingredients, store-search keywords and recipes for Septynios Dienos.
// Read by meal-planner.html AND by scrape_prices.py. Must stay valid JSON after the '='.
window.PLANNER_DATA = {
 "items": [
  {
   "id": "oats",
   "name": "Oat flakes",
   "lt": "Avižiniai dribsniai",
   "unit": "g",
   "pack": 500,
   "est": 0.99,
   "cat": "Grains & pasta",
   "al": [
    "gluten"
   ],
   "kind": [],
   "search": {
    "q": "avižiniai dribsniai",
    "inc": [
     [
      "aviz"
     ],
     [
      "dribsn"
     ]
    ],
    "exc": [
     "batonel",
     "sausain",
     "gerim",
     "kose",
     "granol",
     "musli",
     "javain",
     "skonio",
     "su "
    ]
   },
   "kcal": 370,
   "prot": 13
  },
  {
   "id": "buckwheat",
   "name": "Buckwheat",
   "lt": "Grikiai",
   "unit": "g",
   "pack": 1000,
   "est": 1.89,
   "cat": "Grains & pasta",
   "al": [],
   "kind": [],
   "search": {
    "q": "grikiai",
    "inc": [
     [
      "grik"
     ]
    ],
    "exc": [
     "milt",
     "dribsn",
     "traskuc",
     "kose",
     "duon",
     "trapuc",
     "sausain",
     "makaron",
     "arbat"
    ]
   },
   "kcal": 343,
   "prot": 13
  },
  {
   "id": "rice",
   "name": "Rice",
   "lt": "Ryžiai",
   "unit": "g",
   "pack": 1000,
   "est": 1.79,
   "cat": "Grains & pasta",
   "al": [],
   "kind": [],
   "search": {
    "q": "ryžiai",
    "inc": [
     [
      "ryzi"
     ]
    ],
    "exc": [
     "milt",
     "traskuc",
     "trapuc",
     "kose",
     "pyrag",
     "gerim",
     "dribsn",
     "makaron",
     "surel",
     "vafl",
     "acto",
     "actas",
     "popier",
     "pudin",
     "desert",
     "salot",
     "patiekal"
    ]
   },
   "kcal": 360,
   "prot": 7
  },
  {
   "id": "pasta",
   "name": "Pasta",
   "lt": "Makaronai",
   "unit": "g",
   "pack": 500,
   "est": 0.89,
   "cat": "Grains & pasta",
   "al": [
    "gluten"
   ],
   "kind": [],
   "search": {
    "q": "makaronai",
    "inc": [
     [
      "makaron",
      "spagec",
      "spageti",
      "penne",
      "fusilli"
     ]
    ],
    "exc": [
     "greit",
     "sriub",
     "padaz",
     "lazanij",
     "be gliuteno",
     "patiekal",
     "salot",
     "sur",
     "rinkin",
     "pilno grudo"
    ]
   },
   "kcal": 355,
   "prot": 12
  },
  {
   "id": "flour",
   "name": "Wheat flour",
   "lt": "Kvietiniai miltai",
   "unit": "g",
   "pack": 1000,
   "est": 0.89,
   "cat": "Grains & pasta",
   "al": [
    "gluten"
   ],
   "kind": [],
   "search": {
    "q": "kvietiniai miltai",
    "inc": [
     [
      "milt"
     ],
     [
      "kvieti"
     ]
    ],
    "exc": [
     "blyn",
     "misin",
     "pilno",
     "viso grudo",
     "spelt",
     "pica",
     "duonos"
    ]
   },
   "kcal": 340,
   "prot": 10
  },
  {
   "id": "semolina",
   "name": "Semolina",
   "lt": "Manų kruopos",
   "unit": "g",
   "pack": 800,
   "est": 0.89,
   "cat": "Grains & pasta",
   "al": [
    "gluten"
   ],
   "kind": [],
   "search": {
    "q": "manų kruopos",
    "inc": [
     [
      "manu"
     ],
     [
      "kruop"
     ]
    ],
    "exc": [
     "kose",
     "desert",
     "pudin",
     "sausain",
     "pyrag",
     "vaik",
     "greit"
    ]
   },
   "kcal": 360,
   "prot": 10
  },
  {
   "id": "barley",
   "name": "Pearl barley",
   "lt": "Perlinės kruopos",
   "unit": "g",
   "pack": 800,
   "est": 0.89,
   "cat": "Grains & pasta",
   "al": [
    "gluten"
   ],
   "kind": [],
   "search": {
    "q": "perlinės kruopos",
    "inc": [
     [
      "perlin"
     ]
    ],
    "exc": [
     "sriub",
     "kose",
     "dribsn",
     "milt",
     "patiekal"
    ]
   },
   "kcal": 352,
   "prot": 10
  },
  {
   "id": "lentils",
   "name": "Red lentils",
   "lt": "Raudonieji lęšiai",
   "unit": "g",
   "pack": 500,
   "est": 1.69,
   "cat": "Grains & pasta",
   "al": [],
   "kind": [],
   "search": {
    "q": "lęšiai",
    "inc": [
     [
      "lesi"
     ]
    ],
    "exc": [
     "sriub",
     "konserv",
     "traskuc",
     "makaron",
     "uzkand",
     "pastet",
     "salot",
     "patiekal",
     "skardin",
     "milt"
    ]
   },
   "kcal": 350,
   "prot": 24
  },
  {
   "id": "peas",
   "name": "Split peas",
   "lt": "Skaldyti žirniai",
   "unit": "g",
   "pack": 500,
   "est": 0.99,
   "cat": "Grains & pasta",
   "al": [],
   "kind": [],
   "search": {
    "q": "skaldyti žirniai",
    "inc": [
     [
      "zirni"
     ],
     [
      "skaldyt",
      "geltoni",
      "dziovint"
     ]
    ],
    "exc": [
     "konserv",
     "saldyt",
     "avinzirn",
     "traskuc",
     "sriub",
     "uzkand",
     "skardin",
     "milt"
    ]
   },
   "kcal": 340,
   "prot": 23
  },
  {
   "id": "bread",
   "name": "Rye bread",
   "lt": "Ruginė duona",
   "unit": "g",
   "pack": 800,
   "est": 1.39,
   "cat": "Bakery",
   "al": [
    "gluten"
   ],
   "kind": [],
   "search": {
    "q": "ruginė duona",
    "inc": [
     [
      "duon"
     ],
     [
      "rugin",
      "juod"
     ]
    ],
    "exc": [
     "traskuc",
     "dziuves",
     "trapuc",
     "tostin",
     "skrebuc",
     "milt",
     "misin"
    ]
   },
   "kcal": 240,
   "prot": 7,
   "may": [
    "sesame",
    "soy"
   ]
  },
  {
   "id": "crispbread",
   "name": "Rye crispbread",
   "lt": "Ruginiai trapučiai",
   "unit": "g",
   "pack": 250,
   "est": 1.29,
   "cat": "Bakery",
   "al": [
    "gluten"
   ],
   "kind": [],
   "search": {
    "q": "ruginiai trapučiai",
    "inc": [
     [
      "trapuc"
     ]
    ],
    "exc": [
     "ryziu",
     "kukuruz",
     "sokolad",
     "skon",
     "glaist",
     "vaik",
     "sur",
     "sald",
     "sezam",
     "aviet",
     "saldus"
    ]
   },
   "kcal": 340,
   "prot": 9,
   "may": [
    "sesame"
   ]
  },
  {
   "id": "tortillas",
   "name": "Wheat tortillas (6 pcs)",
   "lt": "Kvietinės tortilijos",
   "unit": "g",
   "pack": 370,
   "est": 1.49,
   "cat": "Bakery",
   "al": [
    "gluten"
   ],
   "kind": [],
   "search": {
    "q": "kvietinės tortilijos",
    "inc": [
     [
      "tortilij"
     ]
    ],
    "exc": [
     "traskuc",
     "skon",
     "sumust",
     "vyniot",
     "kept",
     "pica",
     "padaz",
     "kukuruz",
     "uzkand"
    ]
   },
   "kcal": 300,
   "prot": 8,
   "may": [
    "milk",
    "soy"
   ]
  },
  {
   "id": "potatoes",
   "name": "Potatoes",
   "lt": "Bulvės",
   "unit": "g",
   "pack": 2000,
   "est": 1.49,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "bulvės",
    "inc": [
     [
      "bulv"
     ]
    ],
    "exc": [
     "traskuc",
     "fri",
     "saldyt",
     "kose",
     "blyn",
     "cepelin",
     "kukul",
     "salot",
     "kept",
     "milt",
     "dribsn",
     "saldz",
     "batat",
     "krakmol",
     "virtin",
     "vaflin",
     "lazdel",
     "skiltel",
     "pyrag",
     "plokst",
     "kroket"
    ]
   },
   "kcal": 77,
   "prot": 2
  },
  {
   "id": "carrots",
   "name": "Carrots",
   "lt": "Morkos",
   "unit": "g",
   "pack": 1000,
   "est": 0.79,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "morkos",
    "inc": [
     [
      "mork"
     ]
    ],
    "exc": [
     "sult",
     "tyrel",
     "salot",
     "saldyt",
     "korejiet",
     "marinuot",
     "pyrag",
     "kremas",
     "lazdel",
     "gerim",
     "sriub",
     "sausain"
    ]
   },
   "kcal": 41,
   "prot": 0.9
  },
  {
   "id": "onions",
   "name": "Onions",
   "lt": "Svogūnai",
   "unit": "g",
   "pack": 1000,
   "est": 0.89,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "svogūnai",
    "inc": [
     [
      "svogun"
     ]
    ],
    "exc": [
     "laiskin",
     "zali",
     "marinuot",
     "dziovint",
     "traskuc",
     "pyrag",
     "granul",
     "milteli",
     "kept",
     "padaz",
     "uzkand",
     "ziedai",
     "sriub",
     "prieskon",
     "kruop"
    ]
   },
   "kcal": 40,
   "prot": 1.1
  },
  {
   "id": "garlic",
   "name": "Garlic",
   "lt": "Česnakai",
   "unit": "g",
   "pack": 100,
   "est": 0.79,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "česnakai",
    "inc": [
     [
      "cesnak"
     ]
    ],
    "exc": [
     "granul",
     "milteli",
     "dziovint",
     "marinuot",
     "padaz",
     "pasta",
     "duon",
     "skrebuc",
     "traskuc",
     "laiskin",
     "sviest",
     "majonez",
     "aliej",
     "prieskon",
     "sur",
     "desr",
     "dresing",
     "lasin",
     "kremas",
     "salot",
     "mork",
     "uztepel",
     "varsk",
     "sriub",
     "kiaul",
     "sasly",
     "marinat",
     "visc",
     "vist",
     "baton",
     "brusket",
     "drusk",
     "ausys",
     "sausain",
     "profitrol",
     "troskin",
     "ruosin",
     "sprandin",
     "nugarin",
     "misin",
     "zolel",
     "saliam",
     "makaron",
     "krevet",
     "spaudykl",
     "trask",
     "raugint",
     "laisk",
     "kepint"
    ]
   },
   "kcal": 149,
   "prot": 6.4,
   "piece_kg": 0.05
  },
  {
   "id": "cabbage",
   "name": "White cabbage",
   "lt": "Baltagūžis kopūstas",
   "unit": "g",
   "pack": 1000,
   "est": 0.69,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "baltagūžiai kopūstai",
    "inc": [
     [
      "kopust"
     ]
    ],
    "exc": [
     "raugint",
     "ziedin",
     "salot",
     "troskint",
     "baland",
     "marinuot",
     "sriub",
     "pyrag",
     "kinin",
     "raudon",
     "briusel",
     "kaliarop",
     "pekin",
     "savoj",
     "brokol",
     "kimchi",
     "korejiet",
     "garbanot",
     "lapin",
     "jaun",
     "ropin"
    ]
   },
   "piece_kg": 1.5,
   "kcal": 25,
   "prot": 1.3
  },
  {
   "id": "beets",
   "name": "Beetroot",
   "lt": "Burokėliai",
   "unit": "g",
   "pack": 1000,
   "est": 0.79,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "burokėliai",
    "inc": [
     [
      "burok"
     ]
    ],
    "exc": [
     "sult",
     "virt",
     "marinuot",
     "salot",
     "tyrel",
     "traskuc",
     "bars",
     "konserv",
     "raugint",
     "sriub",
     "lap",
     "gerim",
     "kremas",
     "dziovint",
     "siaudel",
     "tarkuot",
     "traskuc"
    ]
   },
   "kcal": 43,
   "prot": 1.6
  },
  {
   "id": "cucumbers",
   "name": "Cucumbers",
   "lt": "Agurkai",
   "unit": "g",
   "pack": 500,
   "est": 1.49,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "agurkai",
    "inc": [
     [
      "agurk"
     ]
    ],
    "exc": [
     "marinuot",
     "raugint",
     "konserv",
     "sudyt",
     "salot",
     "pasta",
     "kremas",
     "kauk",
     "gerim",
     "sult",
     "padaz",
     "limonad",
     "sampun",
     "muil",
     "skonio",
     "sriub",
     "kose",
     "marinat",
     "agurkel",
     "marin",
     "majonez",
     "agurkin"
    ]
   },
   "piece_kg": 0.35,
   "kcal": 15,
   "prot": 0.7
  },
  {
   "id": "tomatoes",
   "name": "Tomatoes",
   "lt": "Pomidorai",
   "unit": "g",
   "pack": 500,
   "est": 1.79,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "pomidorai",
    "inc": [
     [
      "pomidor"
     ]
    ],
    "exc": [
     "vysnin",
     "cherry",
     "padaz",
     "tyre",
     "pasta",
     "konserv",
     "dziovint",
     "sult",
     "kecup",
     "marinuot",
     "traskuc",
     "sriub",
     "trint",
     "smulkint",
     "gabal",
     "kokteil",
     "slyvin",
     "mazieji",
     "tomberr",
     "sauce",
     "pasat",
     "passata",
     "skonio",
     "lupt",
     "kon.",
     "uzkand",
     "kremas",
     "sumust",
     "gerim",
     "pica",
     "pesto",
     "nulupt"
    ]
   },
   "kcal": 18,
   "prot": 0.9
  },
  {
   "id": "zucchini",
   "name": "Zucchini",
   "lt": "Cukinijos",
   "unit": "g",
   "pack": 1000,
   "est": 2.49,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "cukinijos",
    "inc": [
     [
      "cukinij"
     ]
    ],
    "exc": [
     "blyn",
     "traskuc",
     "marinuot",
     "kremas",
     "sriub",
     "dziovint",
     "salot",
     "pyrag",
     "saldyt",
     "kepint",
     "grilin",
     "misin"
    ]
   },
   "piece_kg": 0.3,
   "kcal": 17,
   "prot": 1.2
  },
  {
   "id": "pepper",
   "name": "Bell peppers",
   "lt": "Paprikos",
   "unit": "g",
   "pack": 500,
   "est": 2.29,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "paprikos",
    "inc": [
     [
      "paprik"
     ]
    ],
    "exc": [
     "milteli",
     "prieskon",
     "malt",
     "rukyt",
     "traskuc",
     "padaz",
     "marinuot",
     "konserv",
     "dziovint",
     "skon",
     "pasta",
     "desr",
     "sur",
     "kecup",
     "ajvar",
     "cili",
     "uzkand",
     "kremas",
     "sriub",
     "salot",
     "kepint",
     "grilin",
     "idar",
     "saldyt",
     "aitri",
     "jalapen",
     "pipir"
    ]
   },
   "piece_kg": 0.2,
   "kcal": 26,
   "prot": 1
  },
  {
   "id": "mushrooms",
   "name": "Mushrooms",
   "lt": "Pievagrybiai",
   "unit": "g",
   "pack": 400,
   "est": 1.99,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "pievagrybiai",
    "inc": [
     [
      "pievagryb"
     ]
    ],
    "exc": [
     "marinuot",
     "konserv",
     "sriub",
     "padaz",
     "dziovint",
     "saldyt",
     "pyrag",
     "koldun",
     "kremas",
     "sultin",
     "traskuc",
     "uzkand",
     "salot",
     "pastet",
     "rizot",
     "kepint",
     "prieskon",
     "skon",
     "virtin",
     "pjaustyt kept"
    ]
   },
   "kcal": 22,
   "prot": 3.1
  },
  {
   "id": "dill",
   "name": "Dill (bunch)",
   "lt": "Krapai",
   "unit": "pcs",
   "pack": 1,
   "est": 0.79,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "krapai",
    "inc": [
     [
      "krap"
     ]
    ],
    "exc": [
     "sekl",
     "dziovint",
     "saldyt",
     "aliej",
     "prieskon",
     "marinuot",
     "agurk",
     "sur",
     "padaz",
     "sviest",
     "traskuc",
     "dresing",
     "bulv",
     "sriub",
     "pasta",
     "krapst",
     "dant",
     "sultin"
    ]
   },
   "piece_max_kg": 0.15,
   "kcal": 11,
   "prot": 0.9
  },
  {
   "id": "apples",
   "name": "Apples",
   "lt": "Obuoliai",
   "unit": "g",
   "pack": 1000,
   "est": 1.29,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "obuoliai",
    "inc": [
     [
      "obuol"
     ]
    ],
    "exc": [
     "sult",
     "tyrel",
     "traskuc",
     "dziovint",
     "pyrag",
     "act",
     "sidr",
     "uogien",
     "gerim",
     "kompot",
     "vafl",
     "batonel",
     "jogurt",
     "skon",
     "desert",
     "sausain",
     "zeliu",
     "dribsn",
     "kose",
     "pastil",
     "muil",
     "sampun",
     "drebuc"
    ]
   },
   "kcal": 52,
   "prot": 0.3
  },
  {
   "id": "bananas",
   "name": "Bananas",
   "lt": "Bananai",
   "unit": "g",
   "pack": 1000,
   "est": 1.39,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "bananai",
    "inc": [
     [
      "banan"
     ]
    ],
    "exc": [
     "traskuc",
     "dziovint",
     "sult",
     "tyrel",
     "jogurt",
     "skon",
     "gerim",
     "batonel",
     "pien",
     "saldain",
     "sokolad",
     "duon",
     "kose",
     "desert",
     "ledai",
     "pyrag",
     "sausain",
     "dribsn",
     "kokteil",
     "zeliu"
    ]
   },
   "kcal": 89,
   "prot": 1.1
  },
  {
   "id": "oranges",
   "name": "Oranges",
   "lt": "Apelsinai",
   "unit": "g",
   "pack": 1000,
   "est": 1.49,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "apelsinai",
    "inc": [
     [
      "apelsin"
     ]
    ],
    "exc": [
     "sult",
     "gerim",
     "dziovint",
     "tyrel",
     "skon",
     "sokolad",
     "uogien",
     "dzem",
     "marmelad",
     "zievel",
     "glaist",
     "saldain",
     "jogurt",
     "ledai",
     "pyrag",
     "arbat",
     "limonad",
     "nektar",
     "kokteil",
     "sirup",
     "sausain",
     "desert",
     "kraujin"
    ]
   },
   "kcal": 47,
   "prot": 0.9
  },
  {
   "id": "frozenveg",
   "name": "Frozen vegetable mix",
   "lt": "Šaldytų daržovių mišinys",
   "unit": "g",
   "pack": 400,
   "est": 1.29,
   "cat": "Frozen",
   "al": [],
   "kind": [],
   "search": {
    "q": "šaldytas daržovių mišinys",
    "inc": [
     [
      "darzov"
     ],
     [
      "misin"
     ],
     [
      "saldyt"
     ]
    ],
    "exc": [
     "sriub",
     "prieskon",
     "sultin",
     "traskuc",
     "padaz",
     "patiekal",
     "ryzi",
     "makaron",
     "bulv",
     "vist"
    ]
   },
   "kcal": 50,
   "prot": 2.5,
   "may": [
    "celery"
   ]
  },
  {
   "id": "frozenberries",
   "name": "Frozen berries",
   "lt": "Šaldytos uogos",
   "unit": "g",
   "pack": 400,
   "est": 2.49,
   "cat": "Frozen",
   "al": [],
   "kind": [],
   "search": {
    "q": "šaldytos uogos",
    "inc": [
     [
      "uog",
      "melyn",
      "aviet",
      "bras",
      "serbent",
      "spanguol"
     ],
     [
      "saldyt"
     ]
    ],
    "exc": [
     "ledai",
     "jogurt",
     "desert",
     "pyrag",
     "koldun",
     "virtin",
     "kose",
     "dribsn",
     "sirup",
     "uogien",
     "dzem",
     "gerim",
     "sult",
     "tyrel",
     "blyn",
     "sokolad",
     "glaist",
     "surel",
     "arbat",
     "kokteil",
     "kremas",
     "vafl",
     "kekses"
    ]
   },
   "kcal": 45,
   "prot": 0.8
  },
  {
   "id": "dumplings",
   "name": "Meat dumplings (frozen)",
   "lt": "Koldūnai su mėsa",
   "unit": "g",
   "pack": 500,
   "est": 2.49,
   "cat": "Frozen",
   "al": [
    "gluten",
    "egg"
   ],
   "kind": [
    "pork",
    "beef"
   ],
   "search": {
    "q": "koldūnai su mėsa",
    "inc": [
     [
      "koldun"
     ]
    ],
    "exc": [
     "varsk",
     "grybais",
     "grybu",
     "bulv",
     "vegan",
     "sur",
     "kopust",
     "bras",
     "vysn",
     "uog",
     "desert",
     "sald",
     "sriub",
     "augal",
     "soj",
     "vist"
    ]
   },
   "kcal": 230,
   "prot": 9,
   "may": [
    "milk",
    "soy",
    "celery"
   ]
  },
  {
   "id": "fishfillet",
   "name": "Frozen white fish fillet",
   "lt": "Šaldyta žuvies filė",
   "unit": "g",
   "pack": 500,
   "est": 3.49,
   "cat": "Frozen",
   "al": [
    "fish"
   ],
   "kind": [
    "fish"
   ],
   "search": {
    "q": "šaldyta žuvies filė",
    "inc": [
     [
      "file"
     ],
     [
      "polak",
      "menk",
      "lydek",
      "said",
      "tilap",
      "pangas",
      "hek",
      "jurin"
     ]
    ],
    "exc": [
     "dziuves",
     "kept",
     "rukyt",
     "sudyt",
     "marinuot",
     "konserv",
     "kroket",
     "lazdel",
     "salot",
     "uzkand",
     "padaz",
     "lasis",
     "lasisos",
     "upetak",
     "tun",
     "silk",
     "skumbr",
     "krevet",
     "susi",
     "tesl",
     "burger",
     "kotlet"
    ]
   },
   "kcal": 80,
   "prot": 18
  },
  {
   "id": "eggs",
   "name": "Eggs",
   "lt": "Kiaušiniai",
   "unit": "pcs",
   "pack": 10,
   "est": 2.49,
   "cat": "Dairy & eggs",
   "al": [
    "egg"
   ],
   "kind": [
    "egg"
   ],
   "search": {
    "q": "kiaušiniai",
    "inc": [
     [
      "kiaus"
     ]
    ],
    "exc": [
     "sokolad",
     "makaron",
     "saldain",
     "majonez",
     "salot",
     "daz",
     "virt",
     "putpel",
     "plakt",
     "kinder",
     "lipduk",
     "milteli",
     "pyrag",
     "sumust",
     "laikikl",
     "skystas",
     "baltym",
     "tryn",
     "forma",
     "stand",
     "staiga"
    ]
   },
   "kcal": 78,
   "prot": 6.5
  },
  {
   "id": "milk",
   "name": "Milk 2.5%",
   "lt": "Pienas",
   "unit": "ml",
   "pack": 1000,
   "est": 1.09,
   "cat": "Dairy & eggs",
   "al": [
    "milk"
   ],
   "kind": [
    "dairy"
   ],
   "search": {
    "q": "pienas",
    "inc": [
     [
      "pienas"
     ]
    ],
    "exc": [
     "kokos",
     "soj",
     "aviz",
     "migdol",
     "ryziu",
     "sokolad",
     "kakav",
     "kondens",
     "sutirst",
     "saldint",
     "milteli",
     "be laktoz",
     "brask",
     "banan",
     "gerim",
     "rugpien",
     "kefyr",
     "jogurt",
     "ozk",
     "vaik",
     "sausain",
     "skon",
     "kokteil",
     "pienelis",
     "kremas",
     "kava",
     "latte",
     "karamel",
     "lazdyn",
     "uat",
     "barista",
     "vanil",
     "desert",
     "katem",
     "sunim",
     "gyvun"
    ]
   },
   "kcal": 50,
   "prot": 3.3
  },
  {
   "id": "kefir",
   "name": "Kefir",
   "lt": "Kefyras",
   "unit": "ml",
   "pack": 1000,
   "est": 1.19,
   "cat": "Dairy & eggs",
   "al": [
    "milk"
   ],
   "kind": [
    "dairy"
   ],
   "search": {
    "q": "kefyras",
    "inc": [
     [
      "kefyr"
     ]
    ],
    "exc": [
     "skon",
     "vaisi",
     "bras",
     "uog",
     "gerim",
     "surel",
     "vanil",
     "banan",
     "melyn",
     "aviet",
     "persik",
     "grudel",
     "javu",
     "dribsn",
     "be laktoz",
     "ozk"
    ]
   },
   "kcal": 50,
   "prot": 3.2
  },
  {
   "id": "yogurt",
   "name": "Natural yogurt",
   "lt": "Natūralus jogurtas",
   "unit": "g",
   "pack": 400,
   "est": 1.19,
   "cat": "Dairy & eggs",
   "al": [
    "milk"
   ],
   "kind": [
    "dairy"
   ],
   "search": {
    "q": "natūralus jogurtas",
    "inc": [
     [
      "jogurt"
     ],
     [
      "natural",
      "graik",
      "nesaldint"
     ]
    ],
    "exc": [
     "skon",
     "vaisi",
     "uog",
     "bras",
     "vanil",
     "gerim",
     "dribsn",
     "desert",
     "be laktoz",
     "augal",
     "kokos",
     "soj",
     "aviz",
     "kremas",
     "glaist",
     "geriam",
     "dresing",
     "padaz",
     "medaus",
     "mang",
     "persik",
     "vysn",
     "melyn"
    ]
   },
   "kcal": 65,
   "prot": 4
  },
  {
   "id": "curd",
   "name": "Curd cheese",
   "lt": "Varškė",
   "unit": "g",
   "pack": 500,
   "est": 2.49,
   "cat": "Dairy & eggs",
   "al": [
    "milk"
   ],
   "kind": [
    "dairy"
   ],
   "search": {
    "q": "varškė",
    "inc": [
     [
      "varsk"
     ]
    ],
    "exc": [
     "surel",
     "desert",
     "pyrag",
     "apkep",
     "varskec",
     "spurg",
     "kremas",
     "sur",
     "skon",
     "uog",
     "vanil",
     "glaist",
     "tort",
     "bandel",
     "koldun",
     "blyn",
     "kepin",
     "uztepel",
     "pasta",
     "sausain",
     "vafl",
     "kose",
     "ledai",
     "tinginys",
     "sluoksn",
     "rageli",
     "banan",
     "mak",
     "obuol",
     "rozin",
     "be laktoz"
    ]
   },
   "kcal": 120,
   "prot": 17
  },
  {
   "id": "surelis",
   "name": "Glazed curd bar",
   "lt": "Glaistytas varškės sūrelis",
   "unit": "pcs",
   "pack": 1,
   "est": 0.45,
   "cat": "Dairy & eggs",
   "al": [
    "milk"
   ],
   "kind": [
    "dairy"
   ],
   "search": {
    "q": "glaistytas varškės sūrelis",
    "inc": [
     [
      "surel"
     ]
    ],
    "exc": [
     "ledai",
     "desert",
     "tort",
     "pyrag",
     "rinkin",
     "augal",
     "vegan",
     "lyd",
     "tep",
     "rambyno",
     "mozarel",
     "priesk",
     "kump",
     "grybais",
     "voverait",
     "baravyk",
     "pelesin"
    ]
   },
   "piece_max_kg": 0.08,
   "kcal": 180,
   "prot": 4,
   "may": [
    "soy",
    "nuts"
   ]
  },
  {
   "id": "sourcream",
   "name": "Sour cream",
   "lt": "Grietinė",
   "unit": "g",
   "pack": 400,
   "est": 1.59,
   "cat": "Dairy & eggs",
   "al": [
    "milk"
   ],
   "kind": [
    "dairy"
   ],
   "search": {
    "q": "grietinė",
    "inc": [
     [
      "grietin"
     ]
    ],
    "exc": [
     "padaz",
     "majonez",
     "skon",
     "darzov",
     "cesnak",
     "krap",
     "augal",
     "grietinel",
     "desert",
     "traskuc",
     "uztepel",
     "dresing",
     "bulv",
     "sausain",
     "glaist",
     "kremas",
     "be laktoz"
    ]
   },
   "kcal": 250,
   "prot": 2.6
  },
  {
   "id": "cheese",
   "name": "Hard cheese",
   "lt": "Fermentinis sūris",
   "unit": "g",
   "pack": 300,
   "est": 2.99,
   "cat": "Dairy & eggs",
   "al": [
    "milk"
   ],
   "kind": [
    "dairy"
   ],
   "search": {
    "q": "fermentinis sūris",
    "inc": [
     [
      "sur"
     ],
     [
      "ferment",
      "gouda",
      "edam",
      "tilz",
      "fermentin"
     ]
    ],
    "exc": [
     "varsk",
     "lydyt",
     "tepam",
     "kremin",
     "surel",
     "mocarel",
     "maskarp",
     "rikot",
     "feta",
     "brie",
     "camembert",
     "ozk",
     "pelesin",
     "traskuc",
     "uzkand",
     "padaz",
     "lazdel",
     "parmez",
     "grana",
     "halloumi",
     "pica",
     "kepam",
     "sokolad",
     "glaist",
     "sumust",
     "dresing",
     "be laktoz",
     "augal",
     "vegan",
     "rukyt",
     "su "
    ]
   },
   "kcal": 350,
   "prot": 25
  },
  {
   "id": "butter",
   "name": "Butter",
   "lt": "Sviestas",
   "unit": "g",
   "pack": 200,
   "est": 2.49,
   "cat": "Dairy & eggs",
   "al": [
    "milk"
   ],
   "kind": [
    "dairy"
   ],
   "search": {
    "q": "sviestas",
    "inc": [
     [
      "sviest"
     ]
    ],
    "exc": [
     "riesut",
     "kakav",
     "sokolad",
     "sausain",
     "cesnak",
     "zolel",
     "misin",
     "augal",
     "margarin",
     "lydyt",
     "ghi",
     "kruasan",
     "duon",
     "bandel",
     "batonel",
     "pyrag",
     "tesl",
     "skrebuc",
     "tepi",
     "kremas",
     "kepim",
     "sviestin",
     "karamel",
     "padaz",
     "traskuc",
     "krekeri",
     "kose",
     "vafl",
     "surel",
     "ozk"
    ]
   },
   "kcal": 740,
   "prot": 0.7
  },
  {
   "id": "thighs",
   "name": "Chicken thighs",
   "lt": "Vištienos šlaunelės",
   "unit": "g",
   "pack": 1000,
   "est": 4.49,
   "cat": "Meat & fish",
   "al": [],
   "kind": [
    "poultry"
   ],
   "search": {
    "q": "vištienos šlaunelės",
    "inc": [
     [
      "vistien",
      "visciuk",
      "broiler"
     ],
     [
      "slaunel",
      "slaunu",
      "slauneli"
     ]
    ],
    "exc": [
     "kept",
     "rukyt",
     "marinuot",
     "file",
     "troskint",
     "kotlet",
     "kebab",
     "grilin",
     "virt",
     "sriub",
     "padaz",
     "be kaulo",
     "be odos",
     "kepsn",
     "iesm",
     "sasl",
     "prieskon",
     "pjausn",
     "kepam",
     "garnyr",
     "marinat",
     "mesa su"
    ]
   },
   "kcal": 210,
   "prot": 17
  },
  {
   "id": "breast",
   "name": "Chicken breast",
   "lt": "Vištienos krūtinėlė",
   "unit": "g",
   "pack": 1000,
   "est": 6.99,
   "cat": "Meat & fish",
   "al": [],
   "kind": [
    "poultry"
   ],
   "search": {
    "q": "vištienos krūtinėlės filė",
    "inc": [
     [
      "vistien",
      "visciuk",
      "broiler"
     ],
     [
      "krutinel",
      "file"
     ]
    ],
    "exc": [
     "kept",
     "rukyt",
     "marinuot",
     "virt",
     "desr",
     "kump",
     "kotlet",
     "kebab",
     "traskuc",
     "nugget",
     "sumust",
     "grilin",
     "sous",
     "salot",
     "konserv",
     "sasl",
     "iesm",
     "prieskon",
     "sriub",
     "padaz",
     "troskint",
     "kepsn",
     "kepam",
     "juostel",
     "gabal",
     "pjausn",
     "vytint",
     "sultin",
     "slaunel",
     "sparnel",
     "kroket",
     "dziuves",
     "saldyt"
    ]
   },
   "kcal": 110,
   "prot": 23
  },
  {
   "id": "mince",
   "name": "Minced pork & beef",
   "lt": "Kiaulienos ir jautienos faršas",
   "unit": "g",
   "pack": 500,
   "est": 3.49,
   "cat": "Meat & fish",
   "al": [],
   "kind": [
    "pork",
    "beef"
   ],
   "search": {
    "q": "faršas kiauliena jautiena",
    "inc": [
     [
      "smulk",
      "fars",
      "malt"
     ],
     [
      "kiaul",
      "jaut"
     ]
    ],
    "exc": [
     "vist",
     "kalakut",
     "soj",
     "kukul",
     "maltin",
     "kotlet",
     "kepsn",
     "koldun",
     "baland",
     "antrekot",
     "sprandin",
     "nugarin",
     "sonin",
     "sonkaul",
     "pjaust",
     "mesain",
     "burger",
     "desr",
     "kepta",
     "pyrag",
     "lazanij",
     "cebur",
     "virtin",
     "prieskon",
     "padaz",
     "troskin",
     "gulias"
    ]
   },
   "kcal": 260,
   "prot": 17
  },
  {
   "id": "porkneck",
   "name": "Pork neck",
   "lt": "Kiaulienos sprandinė",
   "unit": "g",
   "pack": 1000,
   "est": 5.99,
   "cat": "Meat & fish",
   "al": [],
   "kind": [
    "pork"
   ],
   "search": {
    "q": "kiaulienos sprandinė",
    "inc": [
     [
      "sprandin"
     ],
     [
      "kiaul"
     ]
    ],
    "exc": [
     "rukyt",
     "vytint",
     "kept",
     "marinuot",
     "marinat",
     "pjausn",
     "sasl",
     "iesm",
     "virt",
     "sous",
     "kepsn",
     "troskin",
     "malt",
     "smulk",
     "desr",
     "dziovint",
     "kumpi",
     "grilin",
     "prieskon",
     "padaz"
    ]
   },
   "kcal": 250,
   "prot": 16
  },
  {
   "id": "sausages",
   "name": "Sausages",
   "lt": "Dešrelės",
   "unit": "g",
   "pack": 400,
   "est": 2.29,
   "cat": "Meat & fish",
   "al": [],
   "kind": [
    "pork"
   ],
   "search": {
    "q": "dešrelės",
    "inc": [
     [
      "desrel"
     ]
    ],
    "exc": [
     "vegan",
     "augal",
     "soj",
     "konserv",
     "sun",
     "kaciu",
     "pasar",
     "kokteil",
     "tesl",
     "vyniot",
     "pyrag",
     "bandel",
     "traskuc",
     "uzkand",
     "sumust",
     "hot dog",
     "vytint",
     "rukyt",
     "kept",
     "grilin"
    ]
   },
   "kcal": 260,
   "prot": 11,
   "may": [
    "gluten",
    "milk",
    "soy",
    "mustard",
    "celery"
   ]
  },
  {
   "id": "ham",
   "name": "Sliced ham",
   "lt": "Kumpis",
   "unit": "g",
   "pack": 200,
   "est": 1.99,
   "cat": "Meat & fish",
   "al": [],
   "kind": [
    "pork"
   ],
   "search": {
    "q": "virtas kumpis griežinėliais",
    "inc": [
     [
      "kump"
     ]
    ],
    "exc": [
     "vytint",
     "seran",
     "prosciut",
     "parma",
     "kepsn",
     "kaul",
     "koj",
     "kumpel",
     "konserv",
     "pica",
     "sur",
     "desr",
     "mesain",
     "sonin",
     "nugarin",
     "sumust",
     "salot",
     "traskuc",
     "uzkand",
     "rukyt",
     "kalakut",
     "vistien",
     "jamon",
     "jambon",
     "iberic",
     "jautien",
     "sasl",
     "pjausn",
     "sultin",
     "kepam",
     "pastet",
     "sausain",
     "skonio",
     "krekeri",
     "kumpin",
     "versien",
     "atsaldyt",
     "atvesint",
     "su oda",
     "smulkint",
     "atsald",
     "sviez",
     "alyvuog",
     "idaryt",
     "serran",
     "deluxe",
     "reserva",
     "gourmet"
    ]
   },
   "kcal": 120,
   "prot": 17,
   "may": [
    "milk",
    "soy",
    "celery"
   ]
  },
  {
   "id": "bacon",
   "name": "Smoked bacon",
   "lt": "Rūkyta šoninė",
   "unit": "g",
   "pack": 200,
   "est": 2.29,
   "cat": "Meat & fish",
   "al": [],
   "kind": [
    "pork"
   ],
   "search": {
    "q": "rūkyta šoninė",
    "inc": [
     [
      "sonin"
     ],
     [
      "rukyt"
     ]
    ],
    "exc": [
     "traskuc",
     "skonio",
     "kepim",
     "lasin",
     "konserv",
     "sriub",
     "padaz",
     "pica",
     "sumust",
     "uzkand",
     "bulv",
     "pastet",
     "dzer",
     "makaron",
     "patiekal",
     "kose"
    ]
   },
   "kcal": 400,
   "prot": 14
  },
  {
   "id": "herring",
   "name": "Herring fillet",
   "lt": "Silkės filė",
   "unit": "g",
   "pack": 300,
   "est": 2.49,
   "cat": "Meat & fish",
   "al": [
    "fish"
   ],
   "kind": [
    "fish"
   ],
   "search": {
    "q": "silkės filė",
    "inc": [
     [
      "silke",
      "silkes",
      "silkiu"
     ]
    ],
    "exc": [
     "kailin",
     "salot",
     "pomidor",
     "garstyc",
     "patas",
     "padaz",
     "ikr",
     "uzkand",
     "pyrag",
     "sumust",
     "saldyt",
     "konserv",
     "skardin",
     "pastet",
     "rinkin",
     "morkom",
     "burok",
     "grybais",
     "grietin",
     "sukutin",
     "darzov",
     "troskint",
     "matjes",
     "deluxe"
    ]
   },
   "kcal": 220,
   "prot": 17,
   "may": [
    "mustard"
   ]
  },
  {
   "id": "mackerel",
   "name": "Hot-smoked mackerel",
   "lt": "Karštai rūkyta skumbrė",
   "unit": "g",
   "pack": 300,
   "est": 2.49,
   "cat": "Meat & fish",
   "al": [
    "fish"
   ],
   "kind": [
    "fish"
   ],
   "search": {
    "q": "karštai rūkyta skumbrė",
    "inc": [
     [
      "skumbr"
     ],
     [
      "rukyt"
     ]
    ],
    "exc": [
     "konserv",
     "skardin",
     "pomidor",
     "aliej",
     "pastet",
     "salot",
     "patas",
     "uzkand",
     "saldyt",
     "uztepel",
     "padaz",
     "sumust",
     "sudyt",
     "marinuot",
     "sriub",
     "drebuc",
     "kept"
    ]
   },
   "kcal": 220,
   "prot": 20
  },
  {
   "id": "tuna",
   "name": "Canned tuna",
   "lt": "Tunas konservuotas",
   "unit": "g",
   "pack": 160,
   "est": 1.49,
   "cat": "Meat & fish",
   "al": [
    "fish"
   ],
   "kind": [
    "fish"
   ],
   "search": {
    "q": "tunas konservuotas",
    "inc": [
     [
      "tun"
     ]
    ],
    "exc": [
     "salot",
     "patas",
     "uztepel",
     "pasta",
     "sumust",
     "kaciu",
     "sunu",
     "pasar",
     "pyrag",
     "traskuc",
     "saldyt",
     "kepsn",
     "steik",
     "susi",
     "pica",
     "padaz",
     "makaron",
     "uzkand",
     "ryzi",
     "sriub",
     "tunel",
     "kremas",
     "pastet",
     "kremin",
     "darzov",
     "pupel",
     "kukuruz",
     "rinkin",
     "misrain"
    ]
   },
   "kcal": 150,
   "prot": 25
  },
  {
   "id": "tofu",
   "name": "Tofu",
   "lt": "Tofu",
   "unit": "g",
   "pack": 200,
   "est": 2.29,
   "cat": "Pantry",
   "al": [
    "soy"
   ],
   "kind": [],
   "search": {
    "q": "tofu",
    "inc": [
     [
      "tofu"
     ]
    ],
    "exc": [
     "skon",
     "desert",
     "padaz",
     "marinuot",
     "salot",
     "uzkand",
     "gerim",
     "pudin",
     "ledai",
     "sriub",
     "uztepel",
     "pasta"
    ]
   },
   "kcal": 120,
   "prot": 13
  },
  {
   "id": "passata",
   "name": "Tomato passata",
   "lt": "Pomidorų tyrė",
   "unit": "g",
   "pack": 500,
   "est": 1.19,
   "cat": "Pantry",
   "al": [],
   "kind": [],
   "search": {
    "q": "pomidorų tyrė",
    "inc": [
     [
      "pomidor"
     ],
     [
      "tyr",
      "passata",
      "trint",
      "pasat"
     ]
    ],
    "exc": [
     "sriub",
     "padaz",
     "kecup",
     "pasta",
     "sult",
     "konc",
     "dziovint",
     "prieskon",
     "bazilik",
     "cesnak",
     "paprik",
     "cili",
     "darzov",
     "aitri",
     "vaik",
     "kudik"
    ]
   },
   "kcal": 30,
   "prot": 1.5
  },
  {
   "id": "beans",
   "name": "Canned beans",
   "lt": "Konservuotos pupelės",
   "unit": "g",
   "pack": 400,
   "est": 0.89,
   "cat": "Pantry",
   "al": [],
   "kind": [],
   "search": {
    "q": "konservuotos pupelės",
    "inc": [
     [
      "pupel"
     ]
    ],
    "exc": [
     "saldyt",
     "zali",
     "sparag",
     "kav",
     "kakav",
     "soj",
     "edamam",
     "dziovint",
     "sriub",
     "traskuc",
     "salot",
     "uzkand",
     "padaz",
     "pomidor",
     "kepint",
     "tun",
     "darzov",
     "misin",
     "kukuruz",
     "sokolad",
     "vanil",
     "desr",
     "mes",
     "milt",
     "cili",
     "meksik",
     "pasta",
     "traiskuc"
    ]
   },
   "kcal": 85,
   "prot": 5.5
  },
  {
   "id": "chickpeas",
   "name": "Canned chickpeas",
   "lt": "Konservuoti avinžirniai",
   "unit": "g",
   "pack": 400,
   "est": 0.99,
   "cat": "Pantry",
   "al": [],
   "kind": [],
   "search": {
    "q": "konservuoti avinžirniai",
    "inc": [
     [
      "avinzirn"
     ]
    ],
    "exc": [
     "milt",
     "traskuc",
     "uzkand",
     "humus",
     "sriub",
     "salot",
     "padaz",
     "dziovint",
     "makaron",
     "pasta",
     "kepint",
     "skrudint",
     "sokolad"
    ]
   },
   "kcal": 120,
   "prot": 7
  },
  {
   "id": "corn",
   "name": "Canned sweet corn",
   "lt": "Konservuoti kukurūzai",
   "unit": "g",
   "pack": 340,
   "est": 0.99,
   "cat": "Pantry",
   "al": [],
   "kind": [],
   "search": {
    "q": "konservuoti kukurūzai",
    "inc": [
     [
      "kukuruz"
     ]
    ],
    "exc": [
     "traskuc",
     "milt",
     "kruop",
     "dribsn",
     "lazdel",
     "burbuol",
     "saldyt",
     "sprag",
     "aliej",
     "krakmol",
     "popcorn",
     "sausain",
     "trapuc",
     "javain",
     "duon",
     "kose",
     "sriub",
     "pyrag",
     "misin",
     "tortil",
     "pasar",
     "kremas",
     "makaron",
     "spaghet"
    ]
   },
   "kcal": 80,
   "prot": 2.5
  },
  {
   "id": "pickles",
   "name": "Pickled cucumbers",
   "lt": "Marinuoti agurkai",
   "unit": "g",
   "pack": 680,
   "est": 1.49,
   "cat": "Pantry",
   "al": [],
   "kind": [],
   "search": {
    "q": "marinuoti agurkai",
    "inc": [
     [
      "agurk"
     ],
     [
      "marinuot",
      "raugint",
      "sudyt"
     ]
    ],
    "exc": [
     "salot",
     "cili",
     "aitr",
     "sriub",
     "padaz",
     "kremas",
     "uzkand",
     "gerim",
     "sult"
    ]
   },
   "kcal": 15,
   "prot": 0.5,
   "may": [
    "mustard"
   ]
  },
  {
   "id": "mayo",
   "name": "Mayonnaise",
   "lt": "Majonezas",
   "unit": "g",
   "pack": 400,
   "est": 1.79,
   "cat": "Pantry",
   "al": [
    "egg",
    "mustard"
   ],
   "kind": [
    "egg"
   ],
   "search": {
    "q": "majonezas",
    "inc": [
     [
      "majonez"
     ]
    ],
    "exc": [
     "padaz",
     "cesnak",
     "vegan",
     "augal",
     "skon",
     "salot",
     "trufel",
     "wasabi",
     "sriracha",
     "cili",
     "kecup",
     "dresing",
     "garstyc"
    ]
   },
   "kcal": 500,
   "prot": 1,
   "may": [
    "sulphites"
   ]
  },
  {
   "id": "jam",
   "name": "Jam",
   "lt": "Uogienė",
   "unit": "g",
   "pack": 400,
   "est": 1.79,
   "cat": "Pantry",
   "al": [],
   "kind": [],
   "search": {
    "q": "uogienė",
    "inc": [
     [
      "uogien",
      "dzem",
      "konfitiur"
     ]
    ],
    "exc": [
     "sausain",
     "bandel",
     "kruasan",
     "pyrag",
     "jogurt",
     "spurg",
     "ledai",
     "blyn",
     "vafl",
     "surel",
     "kepim",
     "tort",
     "desert",
     "batonel",
     "be cukraus",
     "varsk",
     "sald",
     "rageli",
     "dribsn",
     "kose",
     "sokolad",
     "cukrus"
    ]
   },
   "kcal": 250,
   "prot": 0.4
  },
  {
   "id": "honey",
   "name": "Honey",
   "lt": "Medus",
   "unit": "g",
   "pack": 250,
   "est": 2.99,
   "cat": "Pantry",
   "al": [],
   "kind": [
    "honey"
   ],
   "search": {
    "q": "medus",
    "inc": [
     [
      "medus"
     ]
    ],
    "exc": [
     "skon",
     "saldain",
     "sausain",
     "garstyc",
     "kremas",
     "muil",
     "sampun",
     "arbat",
     "gerim",
     "dribsn",
     "imbier",
     "citrin",
     "kori",
     "riesut",
     "pyrag",
     "meduol",
     "balzam",
     "lupu"
    ]
   },
   "kcal": 304,
   "prot": 0.3
  },
  {
   "id": "walnuts",
   "name": "Walnuts",
   "lt": "Graikiniai riešutai",
   "unit": "g",
   "pack": 200,
   "est": 2.99,
   "cat": "Snacks & nuts",
   "al": [
    "nuts"
   ],
   "kind": [],
   "search": {
    "q": "graikiniai riešutai",
    "inc": [
     [
      "graikin"
     ],
     [
      "riesut"
     ]
    ],
    "exc": [
     "sokolad",
     "glaist",
     "misin",
     "pyrag",
     "sausain",
     "kremas",
     "aliej",
     "batonel",
     "sald",
     "medaus",
     "karamel",
     "kevale",
     "negliaud"
    ]
   },
   "kcal": 650,
   "prot": 15,
   "may": [
    "peanuts"
   ]
  },
  {
   "id": "sunflower",
   "name": "Sunflower seeds",
   "lt": "Lukštentos saulėgrąžos",
   "unit": "g",
   "pack": 200,
   "est": 0.99,
   "cat": "Snacks & nuts",
   "al": [],
   "kind": [],
   "search": {
    "q": "lukštentos saulėgrąžos",
    "inc": [
     [
      "saulegraz"
     ]
    ],
    "exc": [
     "aliej",
     "halv",
     "duon",
     "sausain",
     "sokolad",
     "batonel",
     "glaist",
     "misin",
     "traskuc",
     "pauks",
     "pasar",
     "sald",
     "kremas",
     "neluk",
     "chalv",
     "dryzuot",
     "sudyt",
     "skrudint"
    ]
   },
   "kcal": 580,
   "prot": 21,
   "may": [
    "peanuts",
    "nuts",
    "sesame"
   ]
  },
  {
   "id": "raisins",
   "name": "Raisins",
   "lt": "Razinos",
   "unit": "g",
   "pack": 200,
   "est": 1.29,
   "cat": "Snacks & nuts",
   "al": [],
   "kind": [],
   "search": {
    "q": "razinos",
    "inc": [
     [
      "razin"
     ]
    ],
    "exc": [
     "sokolad",
     "glaist",
     "misin",
     "sausain",
     "pyrag",
     "batonel",
     "dribsn",
     "kose",
     "jogurt",
     "bandel",
     "duon",
     "musli",
     "granol",
     "riesut",
     "varsk"
    ]
   },
   "kcal": 300,
   "prot": 3,
   "may": [
    "sulphites"
   ]
  },
  {
   "id": "poppy",
   "name": "Poppy seeds",
   "lt": "Aguonos",
   "unit": "g",
   "pack": 200,
   "est": 1.99,
   "cat": "Pantry",
   "al": [],
   "kind": [],
   "search": {
    "q": "aguonos",
    "inc": [
     [
      "aguon"
     ]
    ],
    "exc": [
     "bandel",
     "pyrag",
     "ritin",
     "sald",
     "kepin",
     "pild",
     "sausain",
     "riest",
     "batonel",
     "vyniot",
     "sokolad",
     "ruginiai",
     "duon",
     "trapuc",
     "plutel",
     "aliej",
     "pasta",
     "gerim",
     "jogurt",
     "idar",
     "dziovint",
     "vaisi"
    ]
   },
   "kcal": 525,
   "prot": 18
  },
  {
   "id": "cranberries",
   "name": "Cranberries",
   "lt": "Spanguolės",
   "unit": "g",
   "pack": 300,
   "est": 2.49,
   "cat": "Vegetables & fruit",
   "al": [],
   "kind": [],
   "search": {
    "q": "spanguolės",
    "inc": [
     [
      "spanguol"
     ]
    ],
    "exc": [
     "sult",
     "gerim",
     "dziovint",
     "padaz",
     "jogurt",
     "sald",
     "glaist",
     "sokolad",
     "arbat",
     "uogien",
     "nektar",
     "kisiel",
     "sirup",
     "batonel",
     "mise",
     "tyre",
     "cukat",
     "dzem",
     "granol",
     "musli",
     "mais",
     "sausain",
     "gaidel",
     "pyrag",
     "sokolad",
     "riesut",
     "kaps",
     "mais",
     "trint",
     "cukr"
    ]
   },
   "kcal": 46,
   "prot": 0.4
  },
  {
   "id": "starch",
   "name": "Potato starch",
   "lt": "Bulvių krakmolas",
   "unit": "g",
   "pack": 400,
   "est": 1.19,
   "cat": "Pantry",
   "al": [],
   "kind": [],
   "search": {
    "q": "bulvių krakmolas",
    "inc": [
     [
      "krakmol"
     ]
    ],
    "exc": [
     "kukuruz",
     "ryziu"
    ]
   },
   "kcal": 330,
   "prot": 0.1
  },
  {
   "id": "prunes",
   "name": "Prunes",
   "lt": "Džiovintos slyvos",
   "unit": "g",
   "pack": 200,
   "est": 1.99,
   "cat": "Snacks & nuts",
   "al": [],
   "kind": [],
   "search": {
    "q": "džiovintos slyvos",
    "inc": [
     [
      "slyv"
     ],
     [
      "dziovint",
      "vytint"
     ]
    ],
    "exc": [
     "sokolad",
     "glaist",
     "sald",
     "jogurt",
     "batonel",
     "sult",
     "rukyt",
     "pyrag",
     "uogien",
     "mise",
     "dzem"
    ]
   },
   "kcal": 240,
   "prot": 2.2
  },
  {
   "id": "sauerkraut",
   "name": "Sauerkraut",
   "lt": "Rauginti kopūstai",
   "unit": "g",
   "pack": 500,
   "est": 1.29,
   "cat": "Pantry",
   "al": [],
   "kind": [],
   "search": {
    "q": "rauginti kopūstai",
    "inc": [
     [
      "raugint"
     ],
     [
      "kopust"
     ]
    ],
    "exc": [
     "sriub",
     "troskint",
     "sult",
     "dešr",
     "desr",
     "sonin",
     "kimchi",
     "korejiet",
     "rukyt",
     "mesa",
     "vistien",
     "kiaulien"
    ]
   },
   "kcal": 20,
   "prot": 1
  },
  {
   "id": "sugar",
   "name": "Sugar",
   "lt": "Cukrus",
   "unit": "g",
   "pack": 1000,
   "est": 0.99,
   "cat": "Pantry",
   "al": [],
   "kind": [],
   "search": {
    "q": "cukrus",
    "inc": [
     [
      "cukrus "
     ]
    ],
    "exc": [
     "rud",
     "pudr",
     "vanil",
     "cinamon",
     "nendr",
     "kokos",
     "sirup",
     "gabaliuk",
     "kubel",
     "dzem",
     "be cukr",
     "saldikl",
     "steviz",
     "fruktoz",
     "ksilit",
     "glaist",
     "zelin",
     "karamel",
     "lazdel"
    ]
   },
   "kcal": 400,
   "prot": 0
  },
  {
   "id": "yeast",
   "name": "Dry yeast",
   "lt": "Sausos mielės",
   "unit": "g",
   "pack": 11,
   "est": 0.35,
   "cat": "Pantry",
   "al": [],
   "kind": [],
   "search": {
    "q": "sausos mielės",
    "inc": [
     [
      "miel"
     ],
     [
      "saus",
      "tirp"
     ]
    ],
    "exc": [
     "sampun",
     "ekstrakt",
     "tablet",
     "gerim",
     "maist",
     "kaukes",
     "alaus",
     "dribsn",
     "vitamin",
     "papild",
     "duon",
     "tesl",
     "blyn",
     "be ",
     "bemiel",
     "sultin",
     "lazdel",
     "presuot",
     "sviez",
     "neaktyv",
     "pyrag",
     "mielin"
    ]
   },
   "kcal": 325,
   "prot": 40
  },
  {
   "id": "gelatin",
   "name": "Gelatine",
   "lt": "Želatina",
   "unit": "g",
   "pack": 20,
   "est": 0.79,
   "cat": "Pantry",
   "al": [],
   "kind": [
    "pork",
    "beef"
   ],
   "search": {
    "q": "želatina",
    "inc": [
     [
      "zelatin"
     ]
    ],
    "exc": [
     "saldain",
     "guminuk",
     "kapsul",
     "zele ",
     "desert",
     "pudr",
     "marmelad",
     "papild"
    ]
   },
   "kcal": 335,
   "prot": 86
  },
  {
   "id": "chocolate",
   "name": "Chocolate",
   "lt": "Šokoladas",
   "unit": "g",
   "pack": 100,
   "est": 1.09,
   "cat": "Snacks & nuts",
   "al": [
    "milk",
    "soy"
   ],
   "kind": [
    "dairy"
   ],
   "search": {
    "q": "šokoladas",
    "inc": [
     [
      "sokoladas "
     ]
    ],
    "exc": [
     "sausain",
     "gerim",
     "glaist",
     "sure",
     "desert",
     "ledai",
     "plombyr",
     "batonel",
     "kremas",
     "pasta",
     "sirup",
     "dribsn",
     "meduol",
     "bandel",
     "pyrag",
     "kakav",
     "saldain",
     "vafl",
     "rinkin",
     "figur",
     "kalend",
     "advent",
     "zuik",
     "kiausin",
     "dovan",
     "kokteil",
     "jogurt",
     "tort",
     "pud",
     "skon",
     "lasel",
     "dra",
     "gabaliuk",
     "sviest",
     "aciu"
    ]
   },
   "kcal": 540,
   "prot": 7,
   "may": [
    "nuts",
    "peanuts"
   ]
  },
  {
   "id": "cocoa",
   "name": "Cocoa powder",
   "lt": "Kakava",
   "unit": "g",
   "pack": 150,
   "est": 2.49,
   "cat": "Pantry",
   "al": [],
   "kind": [],
   "search": {
    "q": "kakava",
    "inc": [
     [
      "kakava ",
      "kakavos milt"
     ]
    ],
    "exc": [
     "gerim",
     "sokolad",
     "sausain",
     "pien",
     "dribsn",
     "glaist",
     "sald",
     "desert",
     "sviest",
     "batonel",
     "kremas",
     "su kakav",
     "granol",
     "vafl",
     "ragu",
     "saus",
     "baltym"
    ]
   },
   "kcal": 380,
   "prot": 20
  },
  {
   "id": "biscuits",
   "name": "Plain biscuits",
   "lt": "Sausainiai",
   "unit": "g",
   "pack": 180,
   "est": 0.79,
   "cat": "Snacks & nuts",
   "al": [
    "gluten",
    "milk",
    "egg"
   ],
   "kind": [
    "dairy",
    "egg"
   ],
   "search": {
    "q": "sausainiai",
    "inc": [
     [
      "sausain"
     ]
    ],
    "exc": [
     "sokolad",
     "kremo",
     "kremu",
     "kremas",
     "glaist",
     "vafl",
     "imbier",
     "kaled",
     "dovan",
     "rinkin",
     "sur",
     "trapu",
     "avizin",
     "kakav",
     "riesut",
     "uog",
     "vais",
     "kokos",
     "javu",
     "grud",
     "be cukr",
     "vaik",
     "dribsn",
     "gerim",
     "ledai",
     "jogurt",
     "desert",
     "plombyr",
     "pud",
     "skon",
     "sluoksn",
     "sviest"
    ]
   },
   "kcal": 450,
   "prot": 7,
   "may": [
    "soy",
    "nuts",
    "sesame"
   ]
  },
  {
   "id": "crisps",
   "name": "Potato crisps",
   "lt": "Bulvių traškučiai",
   "unit": "g",
   "pack": 130,
   "est": 1.29,
   "cat": "Snacks & nuts",
   "al": [],
   "kind": [],
   "search": {
    "q": "bulvių traškučiai",
    "inc": [
     [
      "traskuc"
     ],
     [
      "bulv",
      "pringles"
     ]
    ],
    "exc": [
     "saldz",
     "darzov",
     "kukuruz"
    ]
   },
   "kcal": 540,
   "prot": 6,
   "may": [
    "milk",
    "gluten"
   ]
  },
  {
   "id": "icecream",
   "name": "Ice cream",
   "lt": "Ledai",
   "unit": "ml",
   "pack": 500,
   "est": 1.49,
   "cat": "Frozen",
   "al": [
    "milk"
   ],
   "kind": [
    "dairy"
   ],
   "search": {
    "q": "ledai",
    "inc": [
     [
      "ledai "
     ]
    ],
    "exc": [
     "pagaliuk",
     "vafl",
     "rinkin",
     "tort",
     "glaist",
     "lazdel",
     "rag",
     "porc",
     "sausain",
     "kokteil",
     "sorbet",
     "augal",
     "vegan",
     "soj",
     "kokos",
     "be laktoz",
     "be cukr",
     "sure"
    ]
   },
   "kcal": 120,
   "prot": 2,
   "may": [
    "egg",
    "nuts",
    "peanuts"
   ]
  },
  {
   "id": "condmilk",
   "name": "Sweetened condensed milk",
   "lt": "Sutirštintas pienas",
   "unit": "g",
   "pack": 397,
   "est": 1.69,
   "cat": "Dairy & eggs",
   "al": [
    "milk"
   ],
   "kind": [
    "dairy"
   ],
   "search": {
    "q": "sutirštintas pienas",
    "inc": [
     [
      "sutirstint",
      "kondensuot"
     ],
     [
      "pien"
     ]
    ],
    "exc": [
     "sausain",
     "kav",
     "kakav",
     "sokolad",
     "gerim",
     "ledai",
     "sure",
     "lazdel",
     "vafl",
     "plombyr",
     "nesaldint"
    ]
   },
   "kcal": 320,
   "prot": 7.5
  },
  {
   "id": "cream",
   "name": "Cream",
   "lt": "Grietinėlė",
   "unit": "ml",
   "pack": 200,
   "est": 0.99,
   "cat": "Dairy & eggs",
   "al": [
    "milk"
   ],
   "kind": [
    "dairy"
   ],
   "search": {
    "q": "grietinėlė",
    "inc": [
     [
      "grietinel"
     ]
    ],
    "exc": [
     "augal",
     "aerozol",
     "pursk",
     "kav",
     "rugst",
     "desert",
     "ledai",
     "sviest",
     "padaz",
     "sokolad",
     "gerim",
     "kokos",
     "soj",
     "avizu",
     "migdol",
     "sald",
     "miltel",
     "varsk",
     "riesut",
     "vyniot",
     "pyrag",
     "skon",
     "sure",
     "jogurt"
    ]
   },
   "kcal": 200,
   "prot": 2.7
  },
  {
   "id": "popcorn",
   "name": "Popcorn",
   "lt": "Spragėsiai",
   "unit": "g",
   "pack": 90,
   "est": 1.29,
   "cat": "Snacks & nuts",
   "al": [],
   "kind": [],
   "search": {
    "q": "spragėsiai",
    "inc": [
     [
      "spragesi",
      "popcorn"
     ]
    ],
    "exc": [
     "sure",
     "plombyr",
     "ledai",
     "sokol",
     "karamel"
    ]
   },
   "kcal": 480,
   "prot": 9,
   "may": [
    "milk"
   ]
  },
  {
   "id": "halva",
   "name": "Halva",
   "lt": "Chalva",
   "unit": "g",
   "pack": 300,
   "est": 1.39,
   "cat": "Snacks & nuts",
   "al": [],
   "kind": [],
   "search": {
    "q": "chalva",
    "inc": [
     [
      "chalv",
      "halv"
     ]
    ],
    "exc": [
     "glaist",
     "sokolad",
     "batonel",
     "sald",
     "sezam",
     "ekolog"
    ]
   },
   "kcal": 520,
   "prot": 12,
   "may": [
    "nuts",
    "peanuts",
    "sesame"
   ]
  },
  {
   "id": "puffpastry",
   "name": "Puff pastry",
   "lt": "Sluoksniuota tešla",
   "unit": "g",
   "pack": 500,
   "est": 1.89,
   "cat": "Frozen",
   "al": [
    "gluten",
    "milk"
   ],
   "kind": [
    "dairy"
   ],
   "search": {
    "q": "sluoksniuota tešla",
    "inc": [
     [
      "sluoksniuot"
     ],
     [
      "tesl"
     ]
    ],
    "exc": [
     "sausain",
     "bandel",
     "pyrag",
     "sur",
     "sald",
     "ragel",
     "vyniot",
     "kibin",
     "palm"
    ]
   },
   "kcal": 400,
   "prot": 6,
   "may": [
    "egg",
    "soy"
   ]
  },
  {
   "id": "cornsticks",
   "name": "Corn sticks",
   "lt": "Kukurūzų lazdelės",
   "unit": "g",
   "pack": 100,
   "est": 0.79,
   "cat": "Snacks & nuts",
   "al": [],
   "kind": [],
   "search": {
    "q": "kukurūzų lazdelės",
    "inc": [
     [
      "kukuruz"
     ],
     [
      "lazdel"
     ]
    ],
    "exc": [
     "sokolad",
     "glaist"
    ]
   },
   "kcal": 390,
   "prot": 7,
   "may": [
    "milk"
   ]
  },
  {
   "id": "liver",
   "name": "Chicken livers",
   "lt": "Viščiukų kepenėlės",
   "unit": "g",
   "pack": 500,
   "est": 1.59,
   "cat": "Meat & fish",
   "al": [],
   "kind": [
    "poultry"
   ],
   "search": {
    "q": "viščiukų kepenėlės",
    "inc": [
     [
      "kepenel"
     ],
     [
      "visciuk",
      "vistu",
      "vistos",
      "broiler"
     ]
    ],
    "exc": [
     "kapotin",
     "vyniot",
     "virt",
     "kept",
     "pastet",
     "edal",
     "suni",
     "konserv",
     "sald"
    ]
   },
   "kcal": 120,
   "prot": 17
  },
  {
   "id": "sprats",
   "name": "Sprats in oil",
   "lt": "Šprotai aliejuje",
   "unit": "g",
   "pack": 160,
   "est": 1.49,
   "cat": "Meat & fish",
   "al": [
    "fish"
   ],
   "kind": [
    "fish"
   ],
   "search": {
    "q": "šprotai",
    "inc": [
     [
      "sprot"
     ]
    ],
    "exc": [
     "pastet",
     "pomidor",
     "uzkand",
     "pjaust",
     "rinkin",
     "salot",
     "sumustin"
    ]
   },
   "kcal": 360,
   "prot": 17
  },
  {
   "id": "broccoli",
   "name": "Broccoli (frozen)",
   "lt": "Brokoliai",
   "unit": "g",
   "pack": 400,
   "est": 1.69,
   "cat": "Frozen",
   "al": [],
   "kind": [],
   "search": {
    "q": "brokoliai",
    "inc": [
     [
      "brokol"
     ]
    ],
    "exc": [
     "makaron",
     "kepsnel",
     "vaik",
     "men",
     "sriub",
     "misin",
     "sur",
     "padaz",
     "salot",
     "troskin",
     "kremas",
     "traskuc",
     "ryz",
     "vist",
     "lazdel"
    ]
   },
   "kcal": 34,
   "prot": 2.8
  },
  {
   "id": "millet",
   "name": "Millet",
   "lt": "Sorų kruopos",
   "unit": "g",
   "pack": 500,
   "est": 0.99,
   "cat": "Grains & pasta",
   "al": [],
   "kind": [],
   "search": {
    "q": "sorų kruopos",
    "inc": [
     [
      "soru",
      "soros"
     ],
     [
      "kruop"
     ]
    ],
    "exc": [
     "kose",
     "ramen",
     "makaron",
     "trap",
     "sausain",
     "batonel",
     "vaik",
     "dribsn"
    ]
   },
   "kcal": 350,
   "prot": 11
  },
  {
   "id": "couscous",
   "name": "Couscous",
   "lt": "Kuskusas",
   "unit": "g",
   "pack": 500,
   "est": 1.49,
   "cat": "Grains & pasta",
   "al": [
    "gluten"
   ],
   "kind": [],
   "search": {
    "q": "kuskusas",
    "inc": [
     [
      "kuskus"
     ]
    ],
    "exc": [
     "salot",
     "patiek",
     "misin",
     "vist",
     "darzov",
     "pomidor",
     "sur",
     "skon",
     "ekolog"
    ]
   },
   "kcal": 360,
   "prot": 12
  }
 ],
 "recipes": [
  {
   "id": "oatmeal",
   "slots": [
    "b"
   ],
   "lt": "Avižinė košė su obuoliu",
   "en": "Oatmeal with apple",
   "ing": {
    "oats": 60,
    "milk": 200,
    "apples": 100
   },
   "time": 10,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "buckporridge",
   "slots": [
    "b"
   ],
   "lt": "Grikių košė su pienu",
   "en": "Buckwheat porridge with milk",
   "ing": {
    "buckwheat": 70,
    "milk": 150,
    "butter": 10
   },
   "time": 20,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "semolina",
   "slots": [
    "b"
   ],
   "lt": "Manų košė su uogiene",
   "en": "Semolina porridge with jam",
   "ing": {
    "semolina": 50,
    "milk": 250,
    "butter": 10,
    "jam": 20
   },
   "time": 10,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "friedeggs",
   "slots": [
    "b"
   ],
   "lt": "Kiaušinienė su duona",
   "en": "Fried eggs, rye bread & tomato",
   "ing": {
    "eggs": 2,
    "bread": 80,
    "butter": 10,
    "tomatoes": 80
   },
   "time": 10,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "omelette",
   "slots": [
    "b"
   ],
   "lt": "Omletas su pomidorais",
   "en": "Omelette with tomato & cheese",
   "ing": {
    "eggs": 3,
    "milk": 50,
    "tomatoes": 80,
    "cheese": 25,
    "bread": 50
   },
   "time": 12,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ],
   "keeps": false
  },
  {
   "id": "curdbowl",
   "slots": [
    "b"
   ],
   "lt": "Varškė su grietine ir uogiene",
   "en": "Curd with sour cream & jam",
   "ing": {
    "curd": 150,
    "sourcream": 40,
    "jam": 30
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "sandwich",
   "slots": [
    "b"
   ],
   "lt": "Sumuštiniai su sūriu ir kumpiu",
   "en": "Cheese & ham sandwiches",
   "ing": {
    "bread": 100,
    "cheese": 40,
    "ham": 40,
    "cucumbers": 60,
    "butter": 10
   },
   "time": 5,
   "diff": 1,
   "weight": "medium",
   "eq": [],
   "keeps": false
  },
  {
   "id": "crispcurd",
   "slots": [
    "b"
   ],
   "lt": "Trapučiai su varške ir agurku",
   "en": "Crispbread with curd & cucumber",
   "ing": {
    "crispbread": 40,
    "curd": 100,
    "cucumbers": 60,
    "dill": 0.1
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "pancakes",
   "slots": [
    "b"
   ],
   "lt": "Lietiniai blynai su uogiene",
   "en": "Thin pancakes with jam",
   "ing": {
    "flour": 70,
    "milk": 150,
    "eggs": 1,
    "jam": 30
   },
   "time": 25,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "varsketukai",
   "slots": [
    "b"
   ],
   "lt": "Varškėtukai su grietine",
   "en": "Curd pancakes with sour cream",
   "ing": {
    "curd": 150,
    "eggs": 1,
    "flour": 30,
    "sourcream": 40
   },
   "time": 25,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "airfryer"
    ]
   ],
   "keeps": false
  },
  {
   "id": "frenchtoast",
   "slots": [
    "b"
   ],
   "lt": "Kiaušinyje mirkyta kepta duona",
   "en": "Eggy bread with jam",
   "ing": {
    "bread": 100,
    "eggs": 1,
    "milk": 60,
    "butter": 10,
    "jam": 20
   },
   "time": 15,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "airfryer"
    ]
   ],
   "keeps": false
  },
  {
   "id": "kefirbowl",
   "slots": [
    "b"
   ],
   "lt": "Kefyras su bananu ir dribsniais",
   "en": "Kefir with banana & oats",
   "ing": {
    "kefir": 250,
    "bananas": 120,
    "oats": 40
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "yogurtbowl",
   "slots": [
    "b"
   ],
   "lt": "Jogurtas su uogomis, medumi ir riešutais",
   "en": "Yogurt with berries, honey & walnuts",
   "ing": {
    "yogurt": 200,
    "frozenberries": 80,
    "honey": 15,
    "walnuts": 15
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "smoothiebreak",
   "slots": [
    "b"
   ],
   "lt": "Kefyro ir uogų kokteilis",
   "en": "Berry & kefir smoothie",
   "ing": {
    "kefir": 250,
    "frozenberries": 100,
    "bananas": 100,
    "oats": 20
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "blender"
    ]
   ]
  },
  {
   "id": "breakfastwrap",
   "slots": [
    "b"
   ],
   "lt": "Tortilija su kiaušiniene ir paprika",
   "en": "Egg & pepper breakfast wrap",
   "ing": {
    "tortillas": 62,
    "eggs": 2,
    "cheese": 25,
    "pepper": 50
   },
   "time": 12,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ],
   "keeps": false
  },
  {
   "id": "saltibarsciai",
   "slots": [
    "l"
   ],
   "lt": "Šaltibarščiai su bulvėmis",
   "en": "Cold beet soup with potatoes",
   "ing": {
    "kefir": 300,
    "beets": 120,
    "cucumbers": 80,
    "eggs": 1,
    "dill": 0.2,
    "potatoes": 250
   },
   "time": 30,
   "diff": 2,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "peasoup",
   "slots": [
    "l"
   ],
   "lt": "Žirnių sriuba su dešrelėmis",
   "en": "Split pea soup with sausages",
   "ing": {
    "peas": 80,
    "potatoes": 150,
    "carrots": 60,
    "onions": 40,
    "sausages": 100,
    "bread": 60
   },
   "time": 60,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "chickensoup",
   "slots": [
    "l"
   ],
   "lt": "Vištienos sriuba su makaronais",
   "en": "Chicken noodle soup",
   "ing": {
    "thighs": 150,
    "carrots": 60,
    "onions": 40,
    "pasta": 40,
    "potatoes": 100,
    "dill": 0.2
   },
   "time": 45,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "borscht",
   "slots": [
    "l"
   ],
   "lt": "Barščiai",
   "en": "Hot beetroot soup",
   "ing": {
    "beets": 150,
    "cabbage": 100,
    "potatoes": 120,
    "carrots": 50,
    "onions": 40,
    "sourcream": 30,
    "bread": 60
   },
   "time": 45,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "cabbagesoup",
   "slots": [
    "l"
   ],
   "lt": "Kopūstų sriuba",
   "en": "Cabbage soup",
   "ing": {
    "cabbage": 150,
    "potatoes": 120,
    "carrots": 50,
    "onions": 40,
    "passata": 60,
    "sourcream": 25,
    "bread": 60
   },
   "time": 40,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "mushroomsoup",
   "slots": [
    "l"
   ],
   "lt": "Grybų sriuba su perlinėmis kruopomis",
   "en": "Mushroom & barley soup",
   "ing": {
    "mushrooms": 150,
    "potatoes": 150,
    "onions": 40,
    "carrots": 40,
    "barley": 20,
    "sourcream": 30,
    "dill": 0.2
   },
   "time": 40,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "vegsoup",
   "slots": [
    "l"
   ],
   "lt": "Daržovių sriuba",
   "en": "Vegetable soup",
   "ing": {
    "frozenveg": 200,
    "potatoes": 150,
    "onions": 30,
    "pasta": 20,
    "dill": 0.2
   },
   "time": 30,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "lentilstew",
   "slots": [
    "l"
   ],
   "lt": "Lęšių troškinys",
   "en": "Red lentil stew",
   "ing": {
    "lentils": 90,
    "carrots": 70,
    "onions": 50,
    "passata": 120,
    "garlic": 5,
    "bread": 60
   },
   "time": 30,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "herringpot",
   "slots": [
    "l"
   ],
   "lt": "Silkė su bulvėmis",
   "en": "Herring with boiled potatoes",
   "ing": {
    "herring": 80,
    "potatoes": 250,
    "onions": 30,
    "sourcream": 30,
    "bread": 40
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "mackerelpot",
   "slots": [
    "l"
   ],
   "lt": "Rūkyta skumbrė su bulvėmis ir salotomis",
   "en": "Smoked mackerel, potatoes & salad",
   "ing": {
    "mackerel": 100,
    "potatoes": 250,
    "cucumbers": 60,
    "tomatoes": 60
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "tunapasta",
   "slots": [
    "l"
   ],
   "lt": "Makaronai su tunu",
   "en": "Tuna tomato pasta",
   "ing": {
    "pasta": 110,
    "tuna": 80,
    "passata": 100,
    "onions": 40,
    "cheese": 20
   },
   "time": 20,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "tunasandwich",
   "slots": [
    "l"
   ],
   "lt": "Sumuštiniai su tunu ir kukurūzais",
   "en": "Tuna & corn sandwiches",
   "ing": {
    "bread": 100,
    "tuna": 80,
    "corn": 40,
    "mayo": 20,
    "cucumbers": 50
   },
   "time": 10,
   "diff": 1,
   "weight": "medium",
   "eq": [],
   "keeps": false
  },
  {
   "id": "beansalad",
   "slots": [
    "l"
   ],
   "lt": "Pupelių ir daržovių salotos",
   "en": "Bean & vegetable salad",
   "ing": {
    "beans": 200,
    "cucumbers": 80,
    "tomatoes": 80,
    "corn": 60,
    "sourcream": 30,
    "bread": 60
   },
   "time": 10,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "olivje",
   "slots": [
    "l"
   ],
   "lt": "Balta mišrainė",
   "en": "Potato salad with ham (Olivier)",
   "ing": {
    "potatoes": 150,
    "carrots": 50,
    "eggs": 1,
    "pickles": 60,
    "corn": 40,
    "ham": 40,
    "mayo": 40
   },
   "time": 30,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ],
   "ahead": true
  },
  {
   "id": "chickenwrap",
   "slots": [
    "l"
   ],
   "lt": "Tortilijos su vištiena",
   "en": "Chicken wraps",
   "ing": {
    "tortillas": 124,
    "breast": 100,
    "cucumbers": 50,
    "tomatoes": 50,
    "sourcream": 30
   },
   "time": 20,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "airfryer"
    ]
   ],
   "keeps": false
  },
  {
   "id": "hummusplate",
   "slots": [
    "l"
   ],
   "lt": "Humusas su daržovėmis ir duona",
   "en": "Hummus with vegetables & bread",
   "ing": {
    "chickpeas": 200,
    "garlic": 5,
    "carrots": 80,
    "cucumbers": 80,
    "bread": 60
   },
   "time": 10,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "blender"
    ]
   ]
  },
  {
   "id": "koldunai",
   "slots": [
    "l"
   ],
   "lt": "Koldūnai su grietine",
   "en": "Meat dumplings with sour cream",
   "ing": {
    "dumplings": 250,
    "sourcream": 40,
    "dill": 0.1
   },
   "time": 15,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ],
   "keeps": false
  },
  {
   "id": "bakedpotato",
   "slots": [
    "l"
   ],
   "lt": "Kepta bulvė su varške ir krapais",
   "en": "Baked potato with herby curd",
   "ing": {
    "potatoes": 350,
    "curd": 100,
    "sourcream": 30,
    "dill": 0.2,
    "garlic": 3
   },
   "time": 40,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "oven",
     "airfryer",
     "microwave"
    ]
   ]
  },
  {
   "id": "beetsalad",
   "slots": [
    "l"
   ],
   "lt": "Burokėlių salotos su pupelėmis",
   "en": "Beetroot, bean & pickle salad",
   "ing": {
    "beets": 150,
    "beans": 100,
    "pickles": 50,
    "onions": 20,
    "bread": 60
   },
   "time": 40,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "zucchinipancakes",
   "slots": [
    "l"
   ],
   "lt": "Cukinijų blynai",
   "en": "Zucchini fritters",
   "ing": {
    "zucchini": 250,
    "eggs": 1,
    "flour": 40,
    "garlic": 3,
    "sourcream": 40
   },
   "time": 30,
   "diff": 2,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "kotletai",
   "slots": [
    "d"
   ],
   "lt": "Kotletai su bulvių koše",
   "en": "Meat patties with mashed potatoes",
   "ing": {
    "mince": 150,
    "eggs": 0.3,
    "onions": 30,
    "potatoes": 300,
    "milk": 50,
    "butter": 10,
    "cucumbers": 80
   },
   "time": 40,
   "diff": 2,
   "weight": "heavy",
   "eq": [
    [
     "stove",
     "airfryer"
    ],
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "potpancakes",
   "slots": [
    "d"
   ],
   "lt": "Bulviniai blynai su grietine",
   "en": "Potato pancakes with sour cream",
   "ing": {
    "potatoes": 350,
    "eggs": 1,
    "flour": 20,
    "onions": 40,
    "sourcream": 50
   },
   "time": 40,
   "diff": 2,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "chickenrice",
   "slots": [
    "d"
   ],
   "lt": "Vištienos šlaunelės su ryžiais",
   "en": "Roast chicken thighs with rice & veg",
   "ing": {
    "thighs": 250,
    "rice": 80,
    "frozenveg": 150
   },
   "time": 50,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "oven",
     "airfryer"
    ],
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "chickenpotatoes",
   "slots": [
    "d"
   ],
   "lt": "Vištiena su bulvėmis orkaitėje",
   "en": "Chicken & potato tray bake",
   "ing": {
    "thighs": 250,
    "potatoes": 300,
    "carrots": 60,
    "garlic": 5
   },
   "time": 60,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "troskinti",
   "slots": [
    "d"
   ],
   "lt": "Troškinti kopūstai su dešrelėmis",
   "en": "Braised cabbage with sausages",
   "ing": {
    "cabbage": 300,
    "sausages": 120,
    "carrots": 50,
    "onions": 40,
    "passata": 60,
    "bread": 60
   },
   "time": 45,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "sausagemash",
   "slots": [
    "d"
   ],
   "lt": "Dešrelės su bulvių koše ir agurkais",
   "en": "Sausages with mash & pickles",
   "ing": {
    "sausages": 150,
    "potatoes": 300,
    "milk": 50,
    "butter": 10,
    "pickles": 60
   },
   "time": 25,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "bolognese",
   "slots": [
    "d"
   ],
   "lt": "Makaronai su malta mėsa",
   "en": "Pasta with meat sauce",
   "ing": {
    "pasta": 110,
    "mince": 120,
    "passata": 150,
    "onions": 40,
    "garlic": 5,
    "cheese": 20
   },
   "time": 30,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "kugelis",
   "slots": [
    "d"
   ],
   "lt": "Kugelis",
   "en": "Potato bake with bacon",
   "ing": {
    "potatoes": 400,
    "bacon": 60,
    "onions": 40,
    "eggs": 0.5,
    "milk": 50,
    "sourcream": 50
   },
   "time": 90,
   "diff": 2,
   "weight": "heavy",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "breastbuck",
   "slots": [
    "d"
   ],
   "lt": "Vištienos krūtinėlė su grikiais",
   "en": "Chicken breast with buckwheat",
   "ing": {
    "breast": 180,
    "buckwheat": 80,
    "carrots": 60,
    "onions": 30,
    "cucumbers": 80,
    "sourcream": 30
   },
   "time": 30,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "stirfry",
   "slots": [
    "d"
   ],
   "lt": "Vištiena su daržovėmis ir ryžiais",
   "en": "Chicken & vegetable stir-fry",
   "ing": {
    "breast": 150,
    "frozenveg": 150,
    "rice": 80,
    "garlic": 5
   },
   "time": 25,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "balandeliai",
   "slots": [
    "d"
   ],
   "lt": "Tinginiai balandėliai",
   "en": "\"Lazy\" cabbage rolls",
   "ing": {
    "mince": 120,
    "cabbage": 200,
    "rice": 40,
    "onions": 30,
    "carrots": 40,
    "passata": 80,
    "sourcream": 30
   },
   "time": 50,
   "diff": 2,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "stuffedpeppers",
   "slots": [
    "d"
   ],
   "lt": "Įdarytos paprikos",
   "en": "Stuffed peppers",
   "ing": {
    "pepper": 200,
    "mince": 100,
    "rice": 40,
    "passata": 80,
    "cheese": 20
   },
   "time": 60,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "porkroast",
   "slots": [
    "d"
   ],
   "lt": "Kepta kiaulienos sprandinė su daržovėmis",
   "en": "Roast pork neck with vegetables",
   "ing": {
    "porkneck": 180,
    "potatoes": 250,
    "carrots": 80,
    "onions": 40
   },
   "time": 70,
   "diff": 2,
   "weight": "heavy",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "fishpotatoes",
   "slots": [
    "d"
   ],
   "lt": "Kepta žuvis su bulvėmis",
   "en": "Pan-fried fish with potatoes",
   "ing": {
    "fishfillet": 150,
    "flour": 10,
    "potatoes": 250,
    "cucumbers": 60,
    "sourcream": 20
   },
   "time": 30,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove",
     "oven",
     "airfryer"
    ],
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "vegstew",
   "slots": [
    "d"
   ],
   "lt": "Daržovių troškinys su pupelėmis",
   "en": "Vegetable & bean stew",
   "ing": {
    "beans": 200,
    "frozenveg": 200,
    "potatoes": 200,
    "passata": 100,
    "onions": 40
   },
   "time": 35,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "chickpeacurry",
   "slots": [
    "d"
   ],
   "lt": "Avinžirnių troškinys su ryžiais",
   "en": "Chickpea & tomato stew with rice",
   "ing": {
    "chickpeas": 200,
    "passata": 150,
    "onions": 50,
    "garlic": 5,
    "frozenveg": 80,
    "rice": 70
   },
   "time": 30,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "tofurice",
   "slots": [
    "d"
   ],
   "lt": "Tofu su daržovėmis ir ryžiais",
   "en": "Tofu & vegetables with rice",
   "ing": {
    "tofu": 120,
    "frozenveg": 200,
    "rice": 80,
    "garlic": 5
   },
   "time": 25,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "mushroombean",
   "slots": [
    "d"
   ],
   "lt": "Grikiai su grybais ir pupelėmis",
   "en": "Buckwheat with mushrooms & beans",
   "ing": {
    "buckwheat": 80,
    "mushrooms": 150,
    "beans": 120,
    "onions": 40,
    "carrots": 40
   },
   "time": 35,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "barleyotto",
   "slots": [
    "d"
   ],
   "lt": "Perlinių kruopų troškinys su grybais",
   "en": "Barley & mushroom \"risotto\"",
   "ing": {
    "barley": 80,
    "mushrooms": 150,
    "onions": 40,
    "carrots": 40,
    "cheese": 20
   },
   "time": 50,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "zucchinipasta",
   "slots": [
    "d"
   ],
   "lt": "Makaronai su cukinija ir sūriu",
   "en": "Pasta with zucchini & cheese",
   "ing": {
    "pasta": 110,
    "zucchini": 150,
    "garlic": 5,
    "cheese": 30,
    "sourcream": 30
   },
   "time": 20,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "quesadilla",
   "slots": [
    "d"
   ],
   "lt": "Tortilijos su pupelėmis ir sūriu",
   "en": "Bean & cheese quesadillas",
   "ing": {
    "tortillas": 124,
    "cheese": 50,
    "beans": 80,
    "corn": 40,
    "pepper": 60
   },
   "time": 20,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "airfryer",
     "oven"
    ]
   ],
   "keeps": false
  },
  {
   "id": "eggspotatoes",
   "slots": [
    "d"
   ],
   "lt": "Kiaušinienė su keptomis bulvėmis",
   "en": "Eggs with fried potatoes & salad",
   "ing": {
    "eggs": 2,
    "potatoes": 250,
    "onions": 30,
    "tomatoes": 80,
    "cucumbers": 80
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "lentilrice",
   "slots": [
    "d"
   ],
   "lt": "Ryžiai su lęšiais ir svogūnais",
   "en": "Rice & lentils with fried onions",
   "ing": {
    "rice": 70,
    "lentils": 60,
    "onions": 80,
    "carrots": 50,
    "sourcream": 30
   },
   "time": 35,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "s_apple",
   "slots": [
    "s"
   ],
   "lt": "Obuolys",
   "en": "An apple",
   "ing": {
    "apples": 150
   },
   "time": 1,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "s_banana",
   "slots": [
    "s"
   ],
   "lt": "Bananas",
   "en": "A banana",
   "ing": {
    "bananas": 130
   },
   "time": 1,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "s_orange",
   "slots": [
    "s"
   ],
   "lt": "Apelsinas",
   "en": "An orange",
   "ing": {
    "oranges": 180
   },
   "time": 2,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "s_surelis",
   "slots": [
    "s"
   ],
   "lt": "Glaistytas varškės sūrelis",
   "en": "Glazed curd bar",
   "ing": {
    "surelis": 1
   },
   "time": 1,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "s_yogurthoney",
   "slots": [
    "s"
   ],
   "lt": "Jogurtas su medumi",
   "en": "Yogurt with honey",
   "ing": {
    "yogurt": 150,
    "honey": 10
   },
   "time": 2,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "s_curdjam",
   "slots": [
    "s"
   ],
   "lt": "Varškė su uogiene",
   "en": "Curd with jam",
   "ing": {
    "curd": 100,
    "jam": 20
   },
   "time": 2,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "s_kefir",
   "slots": [
    "s"
   ],
   "lt": "Stiklinė kefyro",
   "en": "A glass of kefir",
   "ing": {
    "kefir": 250
   },
   "time": 1,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "s_carrots",
   "slots": [
    "s"
   ],
   "lt": "Morkų lazdelės",
   "en": "Carrot sticks",
   "ing": {
    "carrots": 120
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "s_veg",
   "slots": [
    "s"
   ],
   "lt": "Agurkai ir pomidorai su krapais",
   "en": "Cucumber & tomato with dill",
   "ing": {
    "cucumbers": 100,
    "tomatoes": 80,
    "dill": 0.1
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "s_nuts",
   "slots": [
    "s"
   ],
   "lt": "Riešutai su razinomis",
   "en": "Walnuts & raisins",
   "ing": {
    "walnuts": 25,
    "raisins": 25
   },
   "time": 1,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "s_seeds",
   "slots": [
    "s"
   ],
   "lt": "Saulėgrąžos",
   "en": "Sunflower seeds",
   "ing": {
    "sunflower": 30
   },
   "time": 1,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "s_egg",
   "slots": [
    "s"
   ],
   "lt": "Virtas kiaušinis",
   "en": "Boiled egg",
   "ing": {
    "eggs": 1
   },
   "time": 10,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "s_crispcheese",
   "slots": [
    "s"
   ],
   "lt": "Trapučiai su sūriu",
   "en": "Crispbread with cheese",
   "ing": {
    "crispbread": 25,
    "cheese": 25
   },
   "time": 2,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "s_smoothie",
   "slots": [
    "s"
   ],
   "lt": "Uogų kokteilis",
   "en": "Berry smoothie",
   "ing": {
    "kefir": 200,
    "frozenberries": 80,
    "bananas": 60
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "blender"
    ]
   ]
  },
  {
   "id": "s_bakedapple",
   "slots": [
    "s"
   ],
   "lt": "Keptas obuolys su medumi ir riešutais",
   "en": "Baked apple with honey & walnuts",
   "ing": {
    "apples": 180,
    "honey": 10,
    "walnuts": 10
   },
   "time": 20,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "oven",
     "microwave",
     "airfryer"
    ]
   ]
  },
  {
   "id": "s_hummus",
   "slots": [
    "s"
   ],
   "lt": "Humusas su morkomis",
   "en": "Hummus with carrot sticks",
   "ing": {
    "chickpeas": 100,
    "carrots": 100,
    "garlic": 3
   },
   "time": 10,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "blender"
    ]
   ]
  },
  {
   "id": "wateroats",
   "slots": [
    "b"
   ],
   "lt": "Avižinė košė su bananu ir riešutais",
   "en": "Oat porridge with banana & walnuts (made with water)",
   "ing": {
    "oats": 60,
    "bananas": 100,
    "walnuts": 15
   },
   "time": 10,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "buckapple",
   "slots": [
    "b"
   ],
   "lt": "Grikių košė su obuoliu ir razinomis",
   "en": "Buckwheat with apple & raisins",
   "ing": {
    "buckwheat": 70,
    "apples": 100,
    "raisins": 15
   },
   "time": 20,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "ricepudding",
   "slots": [
    "b"
   ],
   "lt": "Ryžių košė su uogomis",
   "en": "Rice porridge with berries",
   "ing": {
    "rice": 60,
    "frozenberries": 80,
    "jam": 15
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "tofuscramble",
   "slots": [
    "b"
   ],
   "lt": "Tofu plakinys su pomidorais",
   "en": "Tofu scramble with tomatoes on toast",
   "ing": {
    "tofu": 100,
    "tomatoes": 80,
    "onions": 30,
    "bread": 60
   },
   "time": 15,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "potatohash",
   "slots": [
    "b",
    "d"
   ],
   "lt": "Keptos bulvės su kiaušiniu",
   "en": "Potato hash with a fried egg",
   "ing": {
    "potatoes": 200,
    "onions": 40,
    "eggs": 1
   },
   "time": 25,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove",
     "airfryer"
    ]
   ],
   "keeps": false
  },
  {
   "id": "fruitsalad",
   "slots": [
    "b",
    "s"
   ],
   "lt": "Vaisių salotos su saulėgrąžomis",
   "en": "Fruit salad with sunflower seeds",
   "ing": {
    "apples": 80,
    "bananas": 80,
    "oranges": 100,
    "sunflower": 15
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "boiledeggs",
   "slots": [
    "b"
   ],
   "lt": "Virti kiaušiniai su daržovėmis",
   "en": "Boiled eggs with fresh vegetables",
   "ing": {
    "eggs": 2,
    "cucumbers": 80,
    "tomatoes": 80
   },
   "time": 12,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "ricebeanbowl",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Ryžiai su pupelėmis ir kukurūzais",
   "en": "Rice, bean & corn bowl",
   "ing": {
    "rice": 70,
    "beans": 100,
    "corn": 50,
    "pepper": 60,
    "onions": 30
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "potatosalad",
   "slots": [
    "l"
   ],
   "lt": "Bulvių salotos su raugintais agurkais",
   "en": "Potato salad with pickles & dill",
   "ing": {
    "potatoes": 200,
    "pickles": 50,
    "onions": 20,
    "dill": 0.2
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "chickpeasalad",
   "slots": [
    "l"
   ],
   "lt": "Avinžirnių salotos",
   "en": "Chickpea salad",
   "ing": {
    "chickpeas": 120,
    "tomatoes": 80,
    "cucumbers": 80,
    "onions": 20
   },
   "time": 10,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "chickensalad",
   "slots": [
    "l"
   ],
   "lt": "Vištienos salotos su daržovėmis",
   "en": "Chicken salad with fresh vegetables",
   "ing": {
    "breast": 120,
    "cucumbers": 80,
    "tomatoes": 80,
    "pepper": 50
   },
   "time": 20,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove",
     "airfryer",
     "oven"
    ]
   ]
  },
  {
   "id": "lentilsoup",
   "slots": [
    "l"
   ],
   "lt": "Lęšių ir daržovių sriuba",
   "en": "Lentil & vegetable soup",
   "ing": {
    "lentils": 60,
    "carrots": 60,
    "onions": 40,
    "potatoes": 100,
    "passata": 80
   },
   "time": 35,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "mushpotatoes",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Bulvės su grybais ir svogūnais",
   "en": "Potatoes with fried mushrooms & onions",
   "ing": {
    "potatoes": 250,
    "mushrooms": 120,
    "onions": 50,
    "dill": 0.2
   },
   "time": 30,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove",
     "airfryer",
     "oven"
    ]
   ]
  },
  {
   "id": "tunapotato",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Bulvė su tunu ir kukurūzais",
   "en": "Jacket potato with tuna & corn",
   "ing": {
    "potatoes": 250,
    "tuna": 80,
    "corn": 40,
    "sourcream": 40
   },
   "time": 15,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "microwave",
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "vegfriedrice",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Ryžiai su daržovėmis ir kiaušiniu",
   "en": "Vegetable rice with egg",
   "ing": {
    "rice": 70,
    "frozenveg": 150,
    "eggs": 1
   },
   "time": 20,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "x_kuciukai",
   "slots": [],
   "xmas": "kucios",
   "lt": "Kūčiukai (šližikai)",
   "en": "Kūčiukai – small poppy-seed biscuits",
   "ing": {
    "flour": 45,
    "yeast": 1,
    "poppy": 6,
    "sugar": 6
   },
   "time": 120,
   "diff": 2,
   "weight": "light",
   "eq": [
    [
     "oven"
    ]
   ]
  },
  {
   "id": "x_aguonupienas",
   "slots": [],
   "xmas": "kucios",
   "lt": "Aguonų pienas",
   "en": "Poppy-seed milk",
   "ing": {
    "poppy": 25,
    "honey": 10,
    "sugar": 5
   },
   "time": 30,
   "diff": 2,
   "weight": "light",
   "eq": [
    [
     "blender"
    ]
   ],
   "ahead": true
  },
  {
   "id": "x_silke_svogunai",
   "slots": [],
   "xmas": "kucios",
   "lt": "Silkė su svogūnais",
   "en": "Herring with onions",
   "ing": {
    "herring": 60,
    "onions": 30,
    "bread": 25
   },
   "time": 15,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "x_silke_morkos",
   "slots": [],
   "xmas": "kucios",
   "lt": "Silkė su morkomis",
   "en": "Herring with carrots in tomato sauce",
   "ing": {
    "herring": 60,
    "carrots": 50,
    "onions": 30,
    "passata": 30
   },
   "time": 35,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ],
   "ahead": true
  },
  {
   "id": "x_silke_grybai",
   "slots": [],
   "xmas": "kucios",
   "lt": "Silkė su grybais",
   "en": "Herring with fried mushrooms",
   "ing": {
    "herring": 60,
    "mushrooms": 50,
    "onions": 25
   },
   "time": 25,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "x_kepta_zuvis",
   "slots": [],
   "xmas": "kucios",
   "lt": "Kepta žuvis su daržovėmis",
   "en": "Baked fish with carrots and onions",
   "ing": {
    "fishfillet": 90,
    "carrots": 50,
    "onions": 30,
    "flour": 8
   },
   "time": 40,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "oven"
    ]
   ]
  },
  {
   "id": "x_zuvis_drebuciuose",
   "slots": [],
   "xmas": "kucios",
   "lt": "Žuvis drebučiuose",
   "en": "Fish in aspic",
   "ing": {
    "fishfillet": 70,
    "carrots": 30,
    "onions": 20,
    "gelatin": 2.5,
    "dill": 0.1
   },
   "time": 60,
   "diff": 3,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "x_kepti_grybai",
   "slots": [],
   "xmas": "kucios",
   "lt": "Kepti grybai su svogūnais",
   "en": "Fried mushrooms with onions",
   "ing": {
    "mushrooms": 70,
    "onions": 30,
    "garlic": 2,
    "dill": 0.1
   },
   "time": 20,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "x_vinigretas",
   "slots": [],
   "xmas": "kucios",
   "lt": "Vinegretas",
   "en": "Vinaigrette – beet and vegetable salad",
   "ing": {
    "beets": 60,
    "potatoes": 50,
    "carrots": 30,
    "pickles": 30,
    "sauerkraut": 30,
    "onions": 15,
    "beans": 25
   },
   "time": 70,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove",
     "oven"
    ]
   ]
  },
  {
   "id": "x_kopustu_salotos",
   "slots": [],
   "xmas": "kucios",
   "lt": "Raugintų kopūstų salotos",
   "en": "Sauerkraut salad with carrot and apple",
   "ing": {
    "sauerkraut": 70,
    "carrots": 30,
    "apples": 40,
    "onions": 10,
    "sugar": 3
   },
   "time": 10,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "x_bulves",
   "slots": [],
   "xmas": "kucios",
   "lt": "Virtos bulvės su krapais",
   "en": "Boiled potatoes with dill",
   "ing": {
    "potatoes": 120,
    "dill": 0.1
   },
   "time": 30,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "x_kisielius",
   "slots": [],
   "xmas": "kucios",
   "lt": "Spanguolių kisielius",
   "en": "Cranberry kisielius (thick fruit drink)",
   "ing": {
    "cranberries": 40,
    "starch": 10,
    "sugar": 25
   },
   "time": 25,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "x_kompotas",
   "slots": [],
   "xmas": "kucios",
   "lt": "Džiovintų vaisių kompotas",
   "en": "Dried fruit compote",
   "ing": {
    "prunes": 25,
    "apples": 50,
    "raisins": 10,
    "honey": 8
   },
   "time": 40,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "x_kucia",
   "slots": [],
   "xmas": "kucios",
   "lt": "Kūčia",
   "en": "Kūčia – grains with poppy milk, honey and nuts",
   "ing": {
    "barley": 30,
    "peas": 15,
    "poppy": 10,
    "honey": 10,
    "walnuts": 8
   },
   "time": 90,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ],
    [
     "blender"
    ]
   ]
  },
  {
   "id": "x_barsciai_auseles",
   "slots": [],
   "xmas": "kucios",
   "lt": "Kūčių barščiai su grybų auselėmis",
   "en": "Clear beet soup with mushroom dumplings",
   "ing": {
    "beets": 100,
    "mushrooms": 40,
    "onions": 25,
    "flour": 30,
    "carrots": 20
   },
   "time": 90,
   "diff": 3,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "x_kepta_kiauliena",
   "slots": [],
   "xmas": "kaledos",
   "lt": "Orkaitėje kepta kiauliena su slyvomis",
   "en": "Roast pork with prunes",
   "ing": {
    "porkneck": 180,
    "prunes": 20,
    "garlic": 3,
    "onions": 30
   },
   "time": 150,
   "diff": 2,
   "weight": "heavy",
   "eq": [
    [
     "oven"
    ]
   ]
  },
  {
   "id": "x_vistiena_obuoliais",
   "slots": [],
   "xmas": "kaledos",
   "lt": "Kepta vištiena su obuoliais ir medumi",
   "en": "Roast chicken thighs with apples and honey",
   "ing": {
    "thighs": 200,
    "apples": 80,
    "honey": 8,
    "garlic": 2
   },
   "time": 60,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "x_troskinti_kopustai",
   "slots": [],
   "xmas": "kaledos",
   "lt": "Troškinti rauginti kopūstai",
   "en": "Braised sauerkraut with bacon",
   "ing": {
    "sauerkraut": 100,
    "bacon": 20,
    "onions": 25,
    "carrots": 25,
    "sugar": 3
   },
   "time": 60,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "x_silke_pataluose",
   "slots": [],
   "xmas": "kaledos",
   "lt": "Silkė „pataluose“",
   "en": "Layered herring salad ('herring in a duvet')",
   "ing": {
    "herring": 50,
    "beets": 60,
    "potatoes": 50,
    "carrots": 40,
    "eggs": 0.5,
    "mayo": 30,
    "onions": 10
   },
   "time": 80,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "x_idaryti_kiausiniai",
   "slots": [],
   "xmas": "kaledos",
   "lt": "Įdaryti kiaušiniai",
   "en": "Stuffed eggs",
   "ing": {
    "eggs": 1,
    "mayo": 12,
    "dill": 0.1,
    "cheese": 8
   },
   "time": 25,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "x_keptos_bulves",
   "slots": [],
   "xmas": "kaledos",
   "lt": "Orkaitėje keptos bulvės",
   "en": "Crispy roast potatoes",
   "ing": {
    "potatoes": 150,
    "garlic": 2
   },
   "time": 60,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "x_meduoliai",
   "slots": [],
   "xmas": "kaledos",
   "lt": "Kalėdiniai meduoliai",
   "en": "Christmas honey gingerbread cookies",
   "ing": {
    "flour": 50,
    "honey": 15,
    "butter": 10,
    "sugar": 10,
    "eggs": 0.25
   },
   "time": 90,
   "diff": 2,
   "weight": "light",
   "eq": [
    [
     "stove"
    ],
    [
     "oven"
    ]
   ]
  },
  {
   "id": "x_obuoliu_pyragas",
   "slots": [],
   "xmas": "kaledos",
   "lt": "Obuolių pyragas",
   "en": "Apple cake",
   "ing": {
    "flour": 30,
    "eggs": 0.5,
    "sugar": 25,
    "apples": 70,
    "butter": 8
   },
   "time": 60,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "oven"
    ]
   ]
  },
  {
   "id": "curdbake",
   "slots": [
    "b"
   ],
   "lt": "Varškės apkepas su razinomis",
   "en": "Baked curd pudding with raisins",
   "ing": {
    "curd": 120,
    "eggs": 1,
    "semolina": 15,
    "sugar": 15,
    "raisins": 15,
    "sourcream": 20
   },
   "time": 50,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "applepancakes",
   "slots": [
    "b",
    "s"
   ],
   "lt": "Kefyro blynai su obuoliais",
   "en": "Kefir pancakes with apple",
   "ing": {
    "kefir": 120,
    "flour": 60,
    "eggs": 0.5,
    "apples": 80,
    "sugar": 5
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "shakshuka",
   "slots": [
    "b",
    "d"
   ],
   "lt": "Kiaušiniai pomidorų padaže su paprika",
   "en": "Eggs baked in tomato and pepper sauce",
   "ing": {
    "eggs": 2,
    "tomatoes": 120,
    "pepper": 80,
    "onions": 40,
    "passata": 80,
    "bread": 50
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "oatbananapancakes",
   "slots": [
    "b"
   ],
   "lt": "Avižiniai blynai su bananu",
   "en": "Banana oat pancakes",
   "ing": {
    "oats": 50,
    "bananas": 100,
    "eggs": 1,
    "yogurt": 50
   },
   "time": 20,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "hamcheesetoast",
   "slots": [
    "b"
   ],
   "lt": "Karšti sumuštiniai su kumpiu ir sūriu",
   "en": "Hot ham and cheese toasties",
   "ing": {
    "bread": 80,
    "ham": 40,
    "cheese": 30,
    "tomatoes": 50
   },
   "time": 10,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "oven",
     "airfryer",
     "microwave"
    ]
   ],
   "keeps": false
  },
  {
   "id": "overnightoats",
   "slots": [
    "b"
   ],
   "lt": "Naktinė avižų košė su uogomis",
   "en": "Overnight oats with berries",
   "ing": {
    "oats": 50,
    "yogurt": 100,
    "milk": 80,
    "frozenberries": 60,
    "honey": 8
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "kopustiene",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Raugintų kopūstų sriuba (kopūstienė)",
   "en": "Sauerkraut soup with smoked bacon",
   "ing": {
    "sauerkraut": 120,
    "bacon": 30,
    "potatoes": 120,
    "carrots": 40,
    "onions": 40,
    "sourcream": 20
   },
   "time": 60,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "beetbeansalad",
   "slots": [
    "l"
   ],
   "lt": "Burokėlių ir pupelių salotos",
   "en": "Beet and bean salad",
   "ing": {
    "beets": 120,
    "beans": 100,
    "pickles": 40,
    "onions": 20,
    "bread": 40
   },
   "time": 15,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "buckmushrooms",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Grikiai su grybais ir svogūnais",
   "en": "Buckwheat with mushrooms and onions",
   "ing": {
    "buckwheat": 80,
    "mushrooms": 100,
    "onions": 50,
    "dill": 0.1
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "siupinys",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Šiupinys",
   "en": "Šiupinys – peas, barley and potato stew with bacon",
   "ing": {
    "peas": 50,
    "barley": 40,
    "potatoes": 150,
    "bacon": 30,
    "onions": 40
   },
   "time": 80,
   "diff": 2,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "hampasta",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Makaronai su kumpiu ir sūrio padažu",
   "en": "Pasta with ham in a creamy cheese sauce",
   "ing": {
    "pasta": 90,
    "ham": 50,
    "cheese": 30,
    "sourcream": 50,
    "onions": 30
   },
   "time": 20,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "porkprunes",
   "slots": [
    "d"
   ],
   "lt": "Kiaulienos troškinys su slyvomis",
   "en": "Pork stew with prunes",
   "ing": {
    "porkneck": 150,
    "prunes": 25,
    "onions": 50,
    "carrots": 60,
    "potatoes": 150
   },
   "time": 90,
   "diff": 2,
   "weight": "heavy",
   "eq": [
    [
     "stove",
     "oven"
    ]
   ]
  },
  {
   "id": "chickenschnitzel",
   "slots": [
    "d"
   ],
   "lt": "Vištienos kepsneliai su bulvių koše",
   "en": "Breaded chicken with mashed potatoes",
   "ing": {
    "breast": 140,
    "flour": 15,
    "eggs": 0.5,
    "potatoes": 200,
    "milk": 50,
    "butter": 10,
    "cucumbers": 60
   },
   "time": 40,
   "diff": 2,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "fishcakes",
   "slots": [
    "d"
   ],
   "lt": "Žuvies kotletai",
   "en": "Fish cakes with boiled potatoes",
   "ing": {
    "fishfillet": 130,
    "onions": 30,
    "eggs": 0.5,
    "bread": 25,
    "potatoes": 180,
    "dill": 0.1
   },
   "time": 40,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "oven"
    ]
   ]
  },
  {
   "id": "lentilpatties",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Lęšių kotletai su daržovėmis",
   "en": "Lentil patties with vegetables",
   "ing": {
    "lentils": 70,
    "carrots": 50,
    "onions": 40,
    "flour": 20,
    "cucumbers": 60,
    "tomatoes": 60
   },
   "time": 40,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "oven"
    ]
   ]
  },
  {
   "id": "vegbake",
   "slots": [
    "d"
   ],
   "lt": "Daržovių apkepas su sūriu",
   "en": "Vegetable bake with cheese",
   "ing": {
    "zucchini": 150,
    "tomatoes": 100,
    "pepper": 80,
    "eggs": 1,
    "cheese": 30,
    "sourcream": 40
   },
   "time": 50,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "oven"
    ]
   ]
  },
  {
   "id": "chickencabbage",
   "slots": [
    "d"
   ],
   "lt": "Vištiena su troškintais kopūstais",
   "en": "Chicken thighs braised with cabbage",
   "ing": {
    "thighs": 180,
    "cabbage": 200,
    "carrots": 50,
    "onions": 40,
    "passata": 50
   },
   "time": 50,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "lazybalandeliai",
   "alias": "balandeliai",
   "slots": [],
   "lt": "Tinginiai balandėliai",
   "en": "Lazy cabbage rolls (mince, rice and cabbage stew)",
   "ing": {
    "mince": 100,
    "rice": 40,
    "cabbage": 150,
    "onions": 40,
    "carrots": 40,
    "passata": 80,
    "sourcream": 20
   },
   "time": 50,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "cepelinai",
   "slots": [
    "d"
   ],
   "lt": "Cepelinai su mėsa",
   "en": "Cepelinai – potato dumplings with meat",
   "ing": {
    "potatoes": 350,
    "starch": 10,
    "mince": 70,
    "onions": 40,
    "bacon": 30,
    "sourcream": 50
   },
   "time": 120,
   "diff": 3,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "beanchili",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Pupelių troškinys su kukurūzais ir ryžiais",
   "en": "Bean and corn chilli with rice",
   "ing": {
    "beans": 150,
    "corn": 50,
    "passata": 120,
    "onions": 40,
    "pepper": 60,
    "rice": 60
   },
   "time": 35,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "s_curdcranberry",
   "slots": [
    "s"
   ],
   "lt": "Varškė su spanguolėmis ir medumi",
   "en": "Curd with cranberries and honey",
   "ing": {
    "curd": 80,
    "cranberries": 25,
    "honey": 10
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "s_prunesnuts",
   "slots": [
    "s"
   ],
   "lt": "Džiovintos slyvos su riešutais",
   "en": "Prunes stuffed with walnuts",
   "ing": {
    "prunes": 30,
    "walnuts": 15
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "tinginys",
   "slots": [
    "t"
   ],
   "lt": "Tinginys",
   "en": "Lazy cake (chocolate biscuit log)",
   "ing": {
    "biscuits": 50,
    "condmilk": 35,
    "butter": 12,
    "cocoa": 5
   },
   "time": 20,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "crepechoco",
   "slots": [
    "t"
   ],
   "lt": "Lietiniai su šokoladu ir bananais",
   "en": "Thin pancakes with chocolate and banana",
   "ing": {
    "flour": 40,
    "milk": 100,
    "eggs": 0.5,
    "bananas": 60,
    "chocolate": 15
   },
   "time": 30,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "applecrumble",
   "slots": [
    "t"
   ],
   "lt": "Birus obuolių pyragas",
   "en": "Apple crumble",
   "ing": {
    "apples": 120,
    "flour": 25,
    "butter": 15,
    "sugar": 15,
    "oats": 15
   },
   "time": 45,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "bananabread",
   "slots": [
    "t"
   ],
   "lt": "Bananų duona",
   "en": "Banana bread",
   "ing": {
    "bananas": 60,
    "flour": 35,
    "eggs": 0.25,
    "sugar": 10,
    "butter": 8,
    "walnuts": 6
   },
   "time": 70,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "oven"
    ]
   ]
  },
  {
   "id": "chocomuffins",
   "slots": [
    "t"
   ],
   "lt": "Šokoladiniai keksiukai",
   "en": "Chocolate muffins",
   "ing": {
    "flour": 30,
    "cocoa": 5,
    "sugar": 15,
    "eggs": 0.25,
    "milk": 30,
    "butter": 10,
    "chocolate": 10
   },
   "time": 35,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "curddonuts",
   "slots": [
    "t"
   ],
   "lt": "Varškės spurgytės",
   "en": "Curd doughnut balls",
   "ing": {
    "curd": 70,
    "flour": 35,
    "eggs": 0.3,
    "sugar": 10
   },
   "time": 30,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "ricepuddingjam",
   "slots": [
    "t"
   ],
   "lt": "Ryžių pudingas su uogiene",
   "en": "Rice pudding with jam",
   "ing": {
    "rice": 35,
    "milk": 200,
    "sugar": 10,
    "jam": 20
   },
   "time": 40,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "chocopudding",
   "slots": [
    "t"
   ],
   "lt": "Šokoladinis pudingas",
   "en": "Chocolate pudding",
   "ing": {
    "milk": 200,
    "cocoa": 8,
    "sugar": 15,
    "starch": 12,
    "chocolate": 10
   },
   "time": 15,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "berrytrifle",
   "slots": [
    "t"
   ],
   "lt": "Jogurto ir uogų desertas su sausainiais",
   "en": "Berry and yogurt trifle with biscuits",
   "ing": {
    "yogurt": 120,
    "frozenberries": 60,
    "biscuits": 25,
    "honey": 10
   },
   "time": 10,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "icecreamberries",
   "slots": [
    "t"
   ],
   "lt": "Ledai su šiltomis uogomis",
   "en": "Ice cream with warm berries",
   "ing": {
    "icecream": 120,
    "frozenberries": 60,
    "sugar": 5
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "bananaicecream",
   "slots": [
    "t"
   ],
   "lt": "Bananų ir kakavos ledai",
   "en": "Banana and cocoa ice cream",
   "ing": {
    "bananas": 120,
    "cocoa": 4
   },
   "time": 10,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "blender"
    ]
   ]
  },
  {
   "id": "bakedbananas",
   "slots": [
    "t"
   ],
   "lt": "Orkaitėje kepti bananai su šokoladu",
   "en": "Baked bananas with chocolate",
   "ing": {
    "bananas": 120,
    "chocolate": 15
   },
   "time": 15,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "applepuffs",
   "slots": [
    "t"
   ],
   "lt": "Sluoksniuotos bandelės su obuoliais",
   "en": "Apple puff pastries",
   "ing": {
    "puffpastry": 60,
    "apples": 60,
    "sugar": 6
   },
   "time": 35,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "jamcrescents",
   "slots": [
    "t"
   ],
   "lt": "Sluoksniuoti ragaliai su uogiene",
   "en": "Puff pastry crescents with jam",
   "ing": {
    "puffpastry": 60,
    "jam": 20,
    "eggs": 0.1
   },
   "time": 30,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "curdcheesecake",
   "slots": [
    "t"
   ],
   "lt": "Varškės pyragas",
   "en": "Curd cheesecake",
   "ing": {
    "curd": 80,
    "eggs": 0.4,
    "sugar": 15,
    "sourcream": 20,
    "biscuits": 20,
    "butter": 8,
    "semolina": 5
   },
   "time": 75,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "oven"
    ]
   ]
  },
  {
   "id": "carrotcake",
   "slots": [
    "t"
   ],
   "lt": "Morkų pyragas",
   "en": "Carrot cake",
   "ing": {
    "carrots": 50,
    "flour": 30,
    "eggs": 0.4,
    "sugar": 18,
    "walnuts": 8,
    "curd": 20
   },
   "time": 70,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "oven"
    ]
   ]
  },
  {
   "id": "oatcookies",
   "slots": [
    "t"
   ],
   "lt": "Avižiniai sausainiai su razinomis",
   "en": "Oat and raisin cookies",
   "ing": {
    "oats": 30,
    "flour": 15,
    "butter": 12,
    "sugar": 12,
    "eggs": 0.2,
    "raisins": 10
   },
   "time": 30,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "berrysponge",
   "slots": [
    "t"
   ],
   "lt": "Greitas uogų pyragas",
   "en": "Quick berry sponge cake",
   "ing": {
    "flour": 30,
    "eggs": 0.5,
    "sugar": 25,
    "frozenberries": 50
   },
   "time": 50,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "oven"
    ]
   ]
  },
  {
   "id": "hotcocoa",
   "slots": [
    "t"
   ],
   "lt": "Karšta kakava",
   "en": "Hot cocoa",
   "ing": {
    "milk": 250,
    "cocoa": 8,
    "sugar": 10
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "zagareliai",
   "slots": [
    "t"
   ],
   "lt": "Žagarėliai",
   "en": "Angel wings (crisp fried pastries)",
   "ing": {
    "flour": 40,
    "eggs": 0.3,
    "sourcream": 15,
    "sugar": 5
   },
   "time": 45,
   "diff": 2,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "jamdoughnuts",
   "slots": [
    "t"
   ],
   "lt": "Mielinės spurgos su uogiene",
   "en": "Jam doughnuts",
   "ing": {
    "flour": 50,
    "milk": 30,
    "eggs": 0.25,
    "sugar": 8,
    "butter": 6,
    "yeast": 1.5,
    "jam": 15
   },
   "time": 120,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "pannacotta",
   "slots": [
    "t"
   ],
   "lt": "Grietinėlės desertas su uogomis",
   "en": "Panna cotta with berries",
   "ing": {
    "cream": 80,
    "milk": 40,
    "sugar": 10,
    "gelatin": 1.5,
    "frozenberries": 40
   },
   "time": 20,
   "diff": 2,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "berriescream",
   "slots": [
    "t"
   ],
   "lt": "Uogos su plakta grietinėle",
   "en": "Berries with whipped cream",
   "ing": {
    "cream": 60,
    "frozenberries": 80,
    "sugar": 6
   },
   "time": 10,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "anthill",
   "slots": [
    "t"
   ],
   "lt": "Skruzdėlynas",
   "en": "Anthill cake (honey and poppy seed)",
   "ing": {
    "flour": 40,
    "sourcream": 15,
    "butter": 10,
    "eggs": 0.2,
    "sugar": 5,
    "honey": 25,
    "poppy": 3
   },
   "time": 75,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "caramelapples",
   "slots": [
    "t"
   ],
   "lt": "Karamelizuoti obuoliai su ledais",
   "en": "Caramelised apples with ice cream",
   "ing": {
    "apples": 120,
    "butter": 8,
    "sugar": 10,
    "icecream": 80
   },
   "time": 15,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "brownie",
   "slots": [
    "t"
   ],
   "lt": "Šokoladinis pyragas „Braunis“",
   "en": "Chocolate brownie",
   "ing": {
    "chocolate": 20,
    "butter": 15,
    "sugar": 15,
    "eggs": 0.5,
    "flour": 12,
    "cocoa": 3
   },
   "time": 45,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "oven"
    ]
   ]
  },
  {
   "id": "homesurelis",
   "slots": [
    "t"
   ],
   "lt": "Naminiai glaistyti varškės sūreliai",
   "en": "Homemade chocolate-glazed curd bars",
   "ing": {
    "curd": 60,
    "butter": 8,
    "sugar": 8,
    "chocolate": 15
   },
   "time": 30,
   "diff": 2,
   "weight": "light",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "garlicbread",
   "slots": [
    "t"
   ],
   "lt": "Kepta duona su česnaku ir sūrio padažu",
   "en": "Garlic bread sticks with cheese dip",
   "ing": {
    "bread": 80,
    "garlic": 5,
    "mayo": 15,
    "cheese": 15
   },
   "time": 15,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "chocosquares",
   "slots": [
    "t"
   ],
   "lt": "Šokolado gabalėlis",
   "en": "A few squares of chocolate",
   "ing": {
    "chocolate": 25
   },
   "time": 1,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "crispsbowl",
   "slots": [
    "t"
   ],
   "lt": "Bulvių traškučiai",
   "en": "A bowl of crisps",
   "ing": {
    "crisps": 40
   },
   "time": 1,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "icecreambowl",
   "slots": [
    "t"
   ],
   "lt": "Ledų porcija",
   "en": "A bowl of ice cream",
   "ing": {
    "icecream": 120
   },
   "time": 1,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "biscuitsmilk",
   "slots": [
    "t"
   ],
   "lt": "Sausainiai su pienu",
   "en": "Biscuits with a glass of milk",
   "ing": {
    "biscuits": 40,
    "milk": 200
   },
   "time": 1,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "popcornbowl",
   "slots": [
    "t"
   ],
   "lt": "Spragėsiai",
   "en": "Popcorn",
   "ing": {
    "popcorn": 30
   },
   "time": 1,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "halvatea",
   "slots": [
    "t"
   ],
   "lt": "Chalva su arbata",
   "en": "Halva with tea",
   "ing": {
    "halva": 40
   },
   "time": 1,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "cornsticksbowl",
   "slots": [
    "t"
   ],
   "lt": "Kukurūzų lazdelės",
   "en": "Corn sticks",
   "ing": {
    "cornsticks": 30
   },
   "time": 1,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "milletporridge",
   "slots": [
    "b"
   ],
   "lt": "Sorų košė su obuoliais",
   "en": "Millet porridge with apple",
   "ing": {
    "millet": 50,
    "milk": 150,
    "apples": 60,
    "honey": 8
   },
   "time": 25,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "couscousbowl",
   "slots": [
    "b"
   ],
   "lt": "Saldus kuskusas su jogurtu ir uogomis",
   "en": "Sweet couscous with yogurt and berries",
   "ing": {
    "couscous": 50,
    "yogurt": 100,
    "frozenberries": 60,
    "honey": 8
   },
   "time": 10,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "liverpate",
   "slots": [
    "b",
    "s"
   ],
   "lt": "Kepenėlių paštetas su duona",
   "en": "Chicken liver pâté on bread",
   "ing": {
    "liver": 60,
    "butter": 12,
    "carrots": 20,
    "onions": 20,
    "bread": 60
   },
   "time": 30,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ],
    [
     "blender"
    ]
   ]
  },
  {
   "id": "spratsandwich",
   "slots": [
    "b"
   ],
   "lt": "Šprotų sumuštiniai su kiaušiniu ir agurku",
   "en": "Sprat sandwiches with egg and cucumber",
   "ing": {
    "bread": 60,
    "sprats": 40,
    "eggs": 0.5,
    "cucumbers": 40,
    "mayo": 8
   },
   "time": 15,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "broccoliomelette",
   "slots": [
    "b"
   ],
   "lt": "Omletas su brokoliais ir sūriu",
   "en": "Broccoli and cheese omelette",
   "ing": {
    "eggs": 2,
    "broccoli": 60,
    "cheese": 20,
    "milk": 30
   },
   "time": 15,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "chocooats",
   "slots": [
    "b"
   ],
   "lt": "Šokoladinė avižinė košė su bananu",
   "en": "Chocolate oat porridge with banana",
   "ing": {
    "oats": 50,
    "milk": 200,
    "cocoa": 5,
    "bananas": 60
   },
   "time": 10,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "eggmayo",
   "slots": [
    "b"
   ],
   "lt": "Kiaušinių salotos ant duonos",
   "en": "Egg mayonnaise sandwiches",
   "ing": {
    "eggs": 1.5,
    "mayo": 15,
    "bread": 60,
    "cucumbers": 30,
    "dill": 0.1
   },
   "time": 15,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "baconeggs",
   "slots": [
    "b"
   ],
   "lt": "Kiaušinienė su šonine ir pomidorais",
   "en": "Fried eggs with bacon and tomatoes",
   "ing": {
    "eggs": 2,
    "bacon": 30,
    "tomatoes": 80,
    "bread": 40
   },
   "time": 15,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "beanstoast",
   "slots": [
    "b"
   ],
   "lt": "Pupelės pomidorų padaže ant skrebučio",
   "en": "Beans in tomato sauce on toast",
   "ing": {
    "bread": 60,
    "beans": 120,
    "passata": 60,
    "onions": 20
   },
   "time": 15,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "broccolisoup",
   "slots": [
    "l"
   ],
   "lt": "Brokolių sriuba-trinė",
   "en": "Creamy broccoli soup",
   "ing": {
    "broccoli": 150,
    "potatoes": 80,
    "onions": 30,
    "cream": 40,
    "bread": 60
   },
   "time": 30,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ],
    [
     "blender"
    ]
   ]
  },
  {
   "id": "tomatosoup",
   "slots": [
    "l"
   ],
   "lt": "Pomidorų sriuba su ryžiais",
   "en": "Tomato soup with rice",
   "ing": {
    "passata": 200,
    "rice": 25,
    "onions": 30,
    "carrots": 30,
    "cream": 30,
    "bread": 60
   },
   "time": 30,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "beansoup",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Pupelių sriuba su dešrelėmis",
   "en": "Bean soup with sausages",
   "ing": {
    "beans": 120,
    "potatoes": 80,
    "carrots": 30,
    "onions": 30,
    "sausages": 50,
    "passata": 50
   },
   "time": 30,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "meatballsoup",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Frikadelių sriuba",
   "en": "Meatball soup",
   "ing": {
    "mince": 70,
    "potatoes": 100,
    "carrots": 30,
    "onions": 30,
    "dill": 0.1
   },
   "time": 40,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "fishsoup",
   "slots": [
    "l"
   ],
   "lt": "Žuvienė",
   "en": "Fish soup",
   "ing": {
    "fishfillet": 100,
    "potatoes": 120,
    "carrots": 30,
    "onions": 30,
    "dill": 0.1,
    "bread": 60
   },
   "time": 35,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "chickenmilletsoup",
   "slots": [
    "l"
   ],
   "lt": "Vištienos sriuba su soromis",
   "en": "Chicken soup with millet",
   "ing": {
    "thighs": 80,
    "millet": 20,
    "potatoes": 80,
    "carrots": 30,
    "onions": 20,
    "dill": 0.1
   },
   "time": 45,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "mushroomcreamsoup",
   "slots": [
    "l"
   ],
   "lt": "Grybų sriuba su grietinėle",
   "en": "Creamy mushroom soup",
   "ing": {
    "mushrooms": 80,
    "potatoes": 80,
    "onions": 30,
    "cream": 40,
    "bread": 60
   },
   "time": 35,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "couscoussalad",
   "slots": [
    "l"
   ],
   "lt": "Kuskuso salotos su avinžirniais",
   "en": "Couscous salad with chickpeas",
   "ing": {
    "couscous": 60,
    "chickpeas": 80,
    "cucumbers": 60,
    "tomatoes": 60,
    "onions": 15
   },
   "time": 15,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove",
     "microwave"
    ]
   ]
  },
  {
   "id": "ricesalad",
   "slots": [
    "l"
   ],
   "lt": "Ryžių salotos su kiaušiniu ir kukurūzais",
   "en": "Rice salad with egg and sweetcorn",
   "ing": {
    "rice": 50,
    "eggs": 1,
    "corn": 50,
    "cucumbers": 50,
    "mayo": 15
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "rassolnik",
   "slots": [
    "l"
   ],
   "lt": "Raugintų agurkų sriuba su perlinėmis kruopomis",
   "en": "Pickled cucumber soup with barley",
   "ing": {
    "pickles": 60,
    "barley": 20,
    "potatoes": 100,
    "carrots": 30,
    "onions": 30,
    "sourcream": 20,
    "bread": 60
   },
   "time": 50,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "dumplingsoup",
   "slots": [
    "l"
   ],
   "lt": "Vištienos sriuba su kukuliais",
   "en": "Chicken soup with little dumplings",
   "ing": {
    "thighs": 80,
    "flour": 25,
    "eggs": 0.3,
    "carrots": 30,
    "potatoes": 60,
    "dill": 0.1
   },
   "time": 45,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "porkplov",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Plovas su kiauliena",
   "en": "Pork plov (pilaf)",
   "ing": {
    "porkneck": 100,
    "rice": 70,
    "carrots": 60,
    "onions": 40,
    "garlic": 5
   },
   "time": 60,
   "diff": 2,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "chickenplov",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Vištienos plovas",
   "en": "Chicken plov (pilaf)",
   "ing": {
    "thighs": 120,
    "rice": 70,
    "carrots": 60,
    "onions": 40,
    "garlic": 5
   },
   "time": 45,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "chili",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Čili su mėsa ir pupelėmis",
   "en": "Chili con carne",
   "ing": {
    "mince": 80,
    "beans": 100,
    "passata": 100,
    "onions": 40,
    "pepper": 50,
    "corn": 40,
    "garlic": 3
   },
   "time": 40,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "liverbuckwheat",
   "slots": [
    "d"
   ],
   "lt": "Kepenėlės su svogūnais ir grikiais",
   "en": "Chicken livers with onions and buckwheat",
   "ing": {
    "liver": 120,
    "onions": 60,
    "buckwheat": 70,
    "sourcream": 30
   },
   "time": 30,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "livermash",
   "slots": [
    "d"
   ],
   "lt": "Kepenėlės grietinės padaže su bulvių koše",
   "en": "Chicken livers in sour cream sauce with mash",
   "ing": {
    "liver": 120,
    "onions": 50,
    "sourcream": 40,
    "potatoes": 200,
    "milk": 30,
    "butter": 8
   },
   "time": 40,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "pastabroccoli",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Makaronai su brokoliais ir sūrio padažu",
   "en": "Pasta with broccoli and cheese sauce",
   "ing": {
    "pasta": 90,
    "broccoli": 100,
    "cream": 50,
    "cheese": 30,
    "garlic": 3
   },
   "time": 20,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "creamychicken",
   "slots": [
    "d"
   ],
   "lt": "Vištiena grietinėlės padaže su makaronais",
   "en": "Creamy chicken pasta",
   "ing": {
    "breast": 120,
    "pasta": 90,
    "cream": 60,
    "onions": 30,
    "garlic": 3,
    "cheese": 15
   },
   "time": 30,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "couscouschicken",
   "slots": [
    "d"
   ],
   "lt": "Kuskusas su vištiena ir daržovėmis",
   "en": "Couscous with chicken and vegetables",
   "ing": {
    "thighs": 120,
    "couscous": 70,
    "zucchini": 80,
    "pepper": 50,
    "onions": 30
   },
   "time": 30,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "pizza",
   "slots": [
    "d"
   ],
   "lt": "Naminė pica su kumpiu ir sūriu",
   "en": "Homemade pizza with ham and cheese",
   "ing": {
    "flour": 90,
    "yeast": 1.5,
    "passata": 50,
    "cheese": 50,
    "ham": 40,
    "pepper": 30
   },
   "time": 75,
   "diff": 2,
   "weight": "heavy",
   "eq": [
    [
     "oven"
    ]
   ]
  },
  {
   "id": "zemaiciublynai",
   "slots": [
    "d"
   ],
   "lt": "Žemaičių blynai",
   "en": "Samogitian potato pancakes with meat",
   "ing": {
    "potatoes": 250,
    "mince": 70,
    "onions": 30,
    "sourcream": 30,
    "flour": 10
   },
   "time": 60,
   "diff": 2,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "fishbroccoli",
   "slots": [
    "d"
   ],
   "lt": "Kepta žuvis su brokoliais ir ryžiais",
   "en": "Baked fish with broccoli and rice",
   "ing": {
    "fishfillet": 150,
    "broccoli": 120,
    "rice": 60,
    "butter": 8
   },
   "time": 30,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "oven",
     "airfryer"
    ],
    [
     "stove"
    ]
   ]
  },
  {
   "id": "lazylasagne",
   "slots": [
    "d"
   ],
   "lt": "Tinginė lazanija",
   "en": "Lazy lasagne (pasta bake)",
   "ing": {
    "pasta": 90,
    "mince": 80,
    "passata": 120,
    "cheese": 40,
    "onions": 30,
    "milk": 60,
    "flour": 8,
    "butter": 8
   },
   "time": 60,
   "diff": 2,
   "weight": "heavy",
   "eq": [
    [
     "oven"
    ],
    [
     "stove"
    ]
   ]
  },
  {
   "id": "chickenbroccoli",
   "slots": [
    "d"
   ],
   "lt": "Vištiena su brokoliais ir ryžiais",
   "en": "Chicken with broccoli and rice",
   "ing": {
    "breast": 120,
    "broccoli": 120,
    "rice": 70,
    "garlic": 3
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "milletchicken",
   "slots": [
    "d"
   ],
   "lt": "Sorų kruopos su vištiena ir morkomis",
   "en": "Millet with chicken and carrots",
   "ing": {
    "millet": 70,
    "thighs": 100,
    "carrots": 50,
    "onions": 30
   },
   "time": 40,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "pastabacon",
   "slots": [
    "d"
   ],
   "lt": "Makaronai su šonine grietinėlės padaže",
   "en": "Pasta with bacon in cream sauce",
   "ing": {
    "pasta": 90,
    "bacon": 40,
    "cream": 50,
    "eggs": 0.5,
    "cheese": 15
   },
   "time": 20,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "chickenbeanstew",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Vištienos troškinys su pupelėmis",
   "en": "Chicken and bean stew",
   "ing": {
    "thighs": 120,
    "beans": 80,
    "passata": 100,
    "onions": 30,
    "pepper": 40
   },
   "time": 40,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "pastasausages",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Makaronai su dešrelėmis pomidorų padaže",
   "en": "Pasta with sausages in tomato sauce",
   "ing": {
    "pasta": 90,
    "sausages": 70,
    "passata": 100,
    "onions": 30
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "buckwheatmince",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Grikiai su malta mėsa",
   "en": "Buckwheat with minced meat",
   "ing": {
    "buckwheat": 70,
    "mince": 80,
    "onions": 40,
    "carrots": 30
   },
   "time": 35,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "fishbake",
   "slots": [
    "d"
   ],
   "lt": "Žuvies apkepas su bulvėmis",
   "en": "Fish and potato bake",
   "ing": {
    "fishfillet": 120,
    "potatoes": 200,
    "onions": 30,
    "sourcream": 40,
    "cheese": 20
   },
   "time": 55,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "oven"
    ],
    [
     "stove"
    ]
   ]
  },
  {
   "id": "broccolibake",
   "slots": [
    "d"
   ],
   "lt": "Brokolių apkepas su sūriu",
   "en": "Broccoli and cheese bake",
   "ing": {
    "broccoli": 150,
    "eggs": 1,
    "cheese": 30,
    "cream": 40
   },
   "time": 35,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "oven"
    ],
    [
     "stove"
    ]
   ]
  },
  {
   "id": "couscousmince",
   "slots": [
    "d"
   ],
   "lt": "Kuskusas su malta mėsa ir pomidorais",
   "en": "Couscous with minced meat and tomatoes",
   "ing": {
    "couscous": 70,
    "mince": 80,
    "passata": 100,
    "onions": 30,
    "zucchini": 50
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "carrotapplesalad",
   "slots": [
    "s"
   ],
   "lt": "Morkų ir obuolių salotos",
   "en": "Carrot and apple salad",
   "ing": {
    "carrots": 80,
    "apples": 60,
    "yogurt": 30
   },
   "time": 10,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "bananayogurt",
   "slots": [
    "s"
   ],
   "lt": "Bananas su jogurtu ir riešutais",
   "en": "Banana with yogurt and walnuts",
   "ing": {
    "bananas": 100,
    "yogurt": 80,
    "walnuts": 10
   },
   "time": 3,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "curdcocoa",
   "slots": [
    "s"
   ],
   "lt": "Varškė su kakava ir bananu",
   "en": "Curd with cocoa and banana",
   "ing": {
    "curd": 80,
    "bananas": 60,
    "cocoa": 3,
    "honey": 5
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "roastchickpeas",
   "slots": [
    "s"
   ],
   "lt": "Traškūs kepti avinžirniai",
   "en": "Crunchy roasted chickpeas",
   "ing": {
    "chickpeas": 80
   },
   "time": 35,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  },
  {
   "id": "milletprunes",
   "slots": [
    "b"
   ],
   "lt": "Sorų košė su džiovintomis slyvomis",
   "en": "Millet porridge with prunes",
   "ing": {
    "millet": 60,
    "prunes": 30,
    "sugar": 5
   },
   "time": 25,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "ricecocoabanana",
   "slots": [
    "b"
   ],
   "lt": "Ryžių košė su kakava ir bananu",
   "en": "Rice porridge with cocoa and banana",
   "ing": {
    "rice": 60,
    "bananas": 100,
    "cocoa": 5,
    "sugar": 10
   },
   "time": 25,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "veghash",
   "slots": [
    "b"
   ],
   "lt": "Keptos bulvės su paprika ir svogūnu",
   "en": "Fried potatoes with pepper and onion",
   "ing": {
    "potatoes": 250,
    "pepper": 80,
    "onions": 50
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "beanpotskillet",
   "slots": [
    "b",
    "l"
   ],
   "lt": "Pupelės su bulvėmis pomidorų padaže",
   "en": "Beans and potatoes in tomato sauce",
   "ing": {
    "potatoes": 200,
    "beans": 120,
    "passata": 120,
    "onions": 40,
    "garlic": 3
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "tofupotatoes",
   "slots": [
    "b"
   ],
   "lt": "Tofu plakinys su keptomis bulvėmis",
   "en": "Tofu scramble with fried potatoes",
   "ing": {
    "tofu": 100,
    "potatoes": 200,
    "onions": 40,
    "pepper": 60
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "buckcocoa",
   "slots": [
    "b"
   ],
   "lt": "Grikių košė su bananu ir kakava",
   "en": "Buckwheat porridge with banana and cocoa",
   "ing": {
    "buckwheat": 60,
    "bananas": 100,
    "cocoa": 5,
    "sugar": 8
   },
   "time": 20,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "veganpotpancakes",
   "slots": [
    "b",
    "d"
   ],
   "lt": "Bulviniai blynai be kiaušinių",
   "en": "Egg-free potato pancakes",
   "ing": {
    "potatoes": 300,
    "starch": 15,
    "onions": 30
   },
   "time": 35,
   "diff": 2,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "eggspepper",
   "slots": [
    "b"
   ],
   "lt": "Kiaušinienė su paprika ir svogūnu",
   "en": "Scrambled eggs with pepper and onion",
   "ing": {
    "eggs": 2,
    "pepper": 80,
    "onions": 30,
    "tomatoes": 60
   },
   "time": 10,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "veganpeasoup",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Žirnių sriuba su rūkyta paprika",
   "en": "Split pea soup with smoked paprika",
   "ing": {
    "peas": 70,
    "potatoes": 120,
    "carrots": 60,
    "onions": 40
   },
   "time": 60,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "veganborscht",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Barščiai su pupelėmis",
   "en": "Beetroot soup with beans",
   "ing": {
    "beets": 120,
    "potatoes": 100,
    "cabbage": 60,
    "carrots": 40,
    "onions": 30,
    "beans": 80,
    "passata": 50
   },
   "time": 45,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "cabbagebeanstew",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Troškinti kopūstai su pupelėmis",
   "en": "Braised cabbage with beans",
   "ing": {
    "cabbage": 250,
    "beans": 120,
    "potatoes": 150,
    "carrots": 50,
    "onions": 40,
    "passata": 60
   },
   "time": 45,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "pastabeans",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Makaronai su pupelėmis pomidorų padaže",
   "en": "Pasta with beans in tomato sauce",
   "ing": {
    "pasta": 90,
    "beans": 100,
    "passata": 120,
    "onions": 40,
    "garlic": 4
   },
   "time": 20,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "chickpeapotstew",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Avinžirnių ir bulvių troškinys",
   "en": "Chickpea and potato stew",
   "ing": {
    "chickpeas": 120,
    "potatoes": 180,
    "passata": 100,
    "onions": 40,
    "carrots": 50,
    "garlic": 3
   },
   "time": 35,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "couscousveg",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Kuskusas su keptomis daržovėmis ir avinžirniais",
   "en": "Couscous with fried vegetables and chickpeas",
   "ing": {
    "couscous": 70,
    "zucchini": 120,
    "pepper": 80,
    "onions": 40,
    "chickpeas": 80
   },
   "time": 20,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "lentilbolognese",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Makaronai su lęšių padažu",
   "en": "Pasta with lentil bolognese",
   "ing": {
    "pasta": 90,
    "lentils": 50,
    "passata": 150,
    "carrots": 50,
    "onions": 40,
    "garlic": 4
   },
   "time": 30,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "sauerkrautmush",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Rauginti kopūstai su grybais ir bulvėmis",
   "en": "Sauerkraut with mushrooms and potatoes",
   "ing": {
    "sauerkraut": 200,
    "mushrooms": 120,
    "potatoes": 200,
    "onions": 40
   },
   "time": 45,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "vegplov",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Daržovių plovas su avinžirniais",
   "en": "Vegetable plov with chickpeas",
   "ing": {
    "rice": 80,
    "carrots": 100,
    "onions": 50,
    "chickpeas": 80,
    "garlic": 5
   },
   "time": 40,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "tofubuckwheat",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Keptas tofu su grikiais ir morkomis",
   "en": "Fried tofu with buckwheat and carrots",
   "ing": {
    "tofu": 120,
    "buckwheat": 70,
    "carrots": 80,
    "onions": 40
   },
   "time": 25,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "cornbeansoup",
   "slots": [
    "l"
   ],
   "lt": "Pupelių ir kukurūzų sriuba",
   "en": "Bean and sweetcorn soup",
   "ing": {
    "beans": 100,
    "corn": 80,
    "potatoes": 100,
    "onions": 30,
    "pepper": 60,
    "passata": 60
   },
   "time": 30,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "zucchinirice",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Cukinijų ir pomidorų troškinys su ryžiais",
   "en": "Zucchini and tomato stew with rice",
   "ing": {
    "rice": 70,
    "zucchini": 200,
    "tomatoes": 120,
    "onions": 40,
    "pepper": 60,
    "garlic": 4
   },
   "time": 35,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "hummuswraps",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Tortilijos su avinžirnių užtepu ir daržovėmis",
   "en": "Wraps with chickpea spread and vegetables",
   "ing": {
    "tortillas": 92,
    "chickpeas": 100,
    "cucumbers": 60,
    "tomatoes": 60,
    "garlic": 2
   },
   "time": 10,
   "diff": 1,
   "weight": "medium",
   "eq": [],
   "keeps": false
  },
  {
   "id": "dillpotatosoup",
   "slots": [
    "l"
   ],
   "lt": "Bulvių sriuba su krapais",
   "en": "Potato soup with dill",
   "ing": {
    "potatoes": 200,
    "carrots": 50,
    "onions": 40,
    "frozenveg": 60,
    "dill": 0.3
   },
   "time": 30,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "garlicpasta",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Makaronai su česnaku ir sūriu",
   "en": "Pasta with garlic and cheese",
   "ing": {
    "pasta": 100,
    "garlic": 6,
    "cheese": 30
   },
   "time": 15,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "hamomelette",
   "slots": [
    "d"
   ],
   "lt": "Omletas su kumpiu ir sūriu",
   "en": "Omelette with ham and cheese",
   "ing": {
    "eggs": 3,
    "ham": 50,
    "cheese": 25,
    "milk": 30,
    "bread": 60
   },
   "time": 10,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "tunawraps",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Tortilijos su tunu ir kukurūzais",
   "en": "Tuna and sweetcorn wraps",
   "ing": {
    "tortillas": 92,
    "tuna": 80,
    "corn": 50,
    "cucumbers": 60,
    "yogurt": 40
   },
   "time": 10,
   "diff": 1,
   "weight": "medium",
   "eq": [],
   "keeps": false
  },
  {
   "id": "couscoussausage",
   "slots": [
    "d"
   ],
   "lt": "Kuskusas su dešrelėmis ir daržovėmis",
   "en": "Couscous with sausages and vegetables",
   "ing": {
    "couscous": 70,
    "sausages": 100,
    "pepper": 80,
    "frozenveg": 100,
    "onions": 30
   },
   "time": 15,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "fishcouscous",
   "slots": [
    "d"
   ],
   "lt": "Kepta žuvis su kuskusu ir agurkais",
   "en": "Pan-fried fish with couscous and cucumber",
   "ing": {
    "fishfillet": 150,
    "couscous": 60,
    "cucumbers": 80,
    "dill": 0.2
   },
   "time": 15,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "tortillapizza",
   "slots": [
    "d"
   ],
   "lt": "Greita tortilijų pica",
   "en": "Quick tortilla pizza",
   "ing": {
    "tortillas": 92,
    "passata": 50,
    "cheese": 40,
    "ham": 40,
    "pepper": 40
   },
   "time": 12,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "oven",
     "stove",
     "airfryer"
    ]
   ],
   "keeps": false
  },
  {
   "id": "sausagebeans",
   "slots": [
    "d"
   ],
   "lt": "Dešrelės su pupelėmis pomidorų padaže",
   "en": "Sausages with beans in tomato sauce",
   "ing": {
    "sausages": 100,
    "beans": 120,
    "passata": 120,
    "onions": 40,
    "bread": 60
   },
   "time": 15,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "spratspasta",
   "slots": [
    "d"
   ],
   "lt": "Makaronai su šprotais ir pomidorais",
   "en": "Pasta with sprats and tomatoes",
   "ing": {
    "pasta": 90,
    "sprats": 70,
    "tomatoes": 120,
    "garlic": 3,
    "dill": 0.2
   },
   "time": 15,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ],
   "keeps": false
  },
  {
   "id": "tofucouscous",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Tofu ir daržovių keptuvė su kuskusu",
   "en": "Tofu and vegetable pan with couscous",
   "ing": {
    "tofu": 120,
    "couscous": 60,
    "frozenveg": 150,
    "garlic": 3
   },
   "time": 15,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "chickencornrice",
   "slots": [
    "d"
   ],
   "lt": "Vištiena su ryžiais ir kukurūzais",
   "en": "Chicken with rice and sweetcorn",
   "ing": {
    "breast": 130,
    "rice": 70,
    "corn": 60,
    "pepper": 60,
    "onions": 30
   },
   "time": 20,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "porkpotatostew",
   "slots": [
    "l",
    "d"
   ],
   "lt": "Kiaulienos troškinys su bulvėmis",
   "en": "Pork and potato stew",
   "ing": {
    "porkneck": 120,
    "potatoes": 200,
    "carrots": 60,
    "onions": 40
   },
   "time": 60,
   "diff": 1,
   "weight": "heavy",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "chickenricesoup",
   "slots": [
    "l"
   ],
   "lt": "Vištienos sriuba su ryžiais",
   "en": "Chicken and rice soup",
   "ing": {
    "thighs": 120,
    "rice": 30,
    "carrots": 50,
    "potatoes": 80,
    "onions": 30,
    "dill": 0.2
   },
   "time": 40,
   "diff": 1,
   "weight": "medium",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "berrykisielius",
   "slots": [
    "t"
   ],
   "lt": "Uogų kisielius",
   "en": "Berry kissel",
   "ing": {
    "frozenberries": 80,
    "starch": 12,
    "sugar": 20
   },
   "time": 15,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "bakedapplesraisins",
   "slots": [
    "t"
   ],
   "lt": "Kepti obuoliai su razinomis ir cinamonu",
   "en": "Baked apples with raisins and cinnamon",
   "ing": {
    "apples": 200,
    "raisins": 20,
    "sugar": 10
   },
   "time": 30,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "oven",
     "airfryer",
     "microwave"
    ]
   ]
  },
  {
   "id": "berrysorbet",
   "slots": [
    "t"
   ],
   "lt": "Uogų sorbetas",
   "en": "Berry sorbet",
   "ing": {
    "frozenberries": 100,
    "bananas": 60,
    "sugar": 10
   },
   "time": 5,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "blender"
    ]
   ],
   "keeps": false
  },
  {
   "id": "cocoaballs",
   "slots": [
    "t"
   ],
   "lt": "Avižiniai kakavos rutuliukai",
   "en": "Cocoa oat balls",
   "ing": {
    "oats": 40,
    "bananas": 60,
    "cocoa": 6,
    "raisins": 15,
    "sunflower": 10
   },
   "time": 15,
   "diff": 1,
   "weight": "light",
   "eq": []
  },
  {
   "id": "kozinaki",
   "slots": [
    "t"
   ],
   "lt": "Saulėgrąžų kozinakai",
   "en": "Sunflower seed brittle (kozinaki)",
   "ing": {
    "sunflower": 40,
    "sugar": 25
   },
   "time": 20,
   "diff": 2,
   "weight": "light",
   "eq": [
    [
     "stove"
    ]
   ]
  },
  {
   "id": "bananaoatcookies",
   "slots": [
    "t"
   ],
   "lt": "Bananų ir avižų sausainiai",
   "en": "Banana and oat cookies",
   "ing": {
    "oats": 40,
    "bananas": 80,
    "raisins": 15
   },
   "time": 25,
   "diff": 1,
   "weight": "light",
   "eq": [
    [
     "oven",
     "airfryer"
    ]
   ]
  }
 ],
 "xmas": {
  "kucios": [
   {
    "id": "x_kucia",
    "on": true
   },
   {
    "id": "x_kuciukai",
    "on": true
   },
   {
    "id": "x_aguonupienas",
    "on": true
   },
   {
    "id": "x_silke_svogunai",
    "on": true
   },
   {
    "id": "x_silke_morkos",
    "on": true
   },
   {
    "id": "x_silke_grybai",
    "on": false
   },
   {
    "id": "x_kepta_zuvis",
    "on": true
   },
   {
    "id": "x_zuvis_drebuciuose",
    "on": false
   },
   {
    "id": "x_kepti_grybai",
    "on": true
   },
   {
    "id": "x_vinigretas",
    "on": true
   },
   {
    "id": "x_kopustu_salotos",
    "on": true
   },
   {
    "id": "x_bulves",
    "on": true
   },
   {
    "id": "x_kisielius",
    "on": true
   },
   {
    "id": "x_kompotas",
    "on": true
   },
   {
    "id": "x_barsciai_auseles",
    "on": false
   }
  ],
  "kaledos": [
   {
    "id": "x_kepta_kiauliena",
    "on": true
   },
   {
    "id": "x_troskinti_kopustai",
    "on": true
   },
   {
    "id": "x_keptos_bulves",
    "on": true
   },
   {
    "id": "x_vistiena_obuoliais",
    "on": false
   },
   {
    "id": "x_silke_pataluose",
    "on": true
   },
   {
    "id": "olivje",
    "on": true,
    "f": 0.5
   },
   {
    "id": "beetsalad",
    "on": false,
    "f": 0.5
   },
   {
    "id": "x_idaryti_kiausiniai",
    "on": true
   },
   {
    "id": "x_meduoliai",
    "on": true
   },
   {
    "id": "x_obuoliu_pyragas",
    "on": false
   }
  ],
  "naujieji": [
   {
    "id": "olivje",
    "on": true,
    "f": 0.5
   },
   {
    "id": "x_silke_pataluose",
    "on": true,
    "f": 0.5
   },
   {
    "id": "x_idaryti_kiausiniai",
    "on": true
   },
   {
    "id": "garlicbread",
    "on": true,
    "f": 0.5
   },
   {
    "id": "spratsandwich",
    "on": true,
    "f": 0.5
   },
   {
    "id": "tortillapizza",
    "on": true,
    "f": 0.5
   },
   {
    "id": "porkroast",
    "on": true
   },
   {
    "id": "anthill",
    "on": true,
    "f": 0.5
   },
   {
    "id": "popcornbowl",
    "on": true
   },
   {
    "id": "crispsbowl",
    "on": true
   },
   {
    "id": "liverpate",
    "on": false,
    "f": 0.5
   },
   {
    "id": "hamcheesetoast",
    "on": false,
    "f": 0.5
   },
   {
    "id": "s_crispcheese",
    "on": false
   },
   {
    "id": "roastchickpeas",
    "on": false,
    "f": 0.5
   },
   {
    "id": "chickenpotatoes",
    "on": false
   },
   {
    "id": "x_vistiena_obuoliais",
    "on": false
   },
   {
    "id": "brownie",
    "on": false,
    "f": 0.5
   },
   {
    "id": "curdcheesecake",
    "on": false,
    "f": 0.5
   },
   {
    "id": "homesurelis",
    "on": false
   },
   {
    "id": "pannacotta",
    "on": false
   },
   {
    "id": "cornsticksbowl",
    "on": false
   },
   {
    "id": "kozinaki",
    "on": false
   }
  ]
 }
};
