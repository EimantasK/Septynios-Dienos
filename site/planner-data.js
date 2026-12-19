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
   "prot": 7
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
   "prot": 9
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
   "prot": 8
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
   "prot": 2.5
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
   "prot": 9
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
   "prot": 4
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
   "prot": 11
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
     "idaryt"
    ]
   },
   "kcal": 120,
   "prot": 17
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
     "troskint"
    ]
   },
   "kcal": 220,
   "prot": 17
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
   "prot": 0.5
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
   "prot": 1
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
   "prot": 15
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
   "prot": 21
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
   "prot": 3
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
   "prot": 7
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
   "prot": 7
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
   "prot": 6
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
   "prot": 2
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
   "prot": 9
  },
  {
   "id": "halva",
   "name": "Halva",
   "lt": "Chalva",
   "unit": "g",
   "pack": 300,
   "est": 1.39,
   "cat": "Snacks & nuts",
   "al": [
    "nuts"
   ],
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
   "prot": 12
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
   "prot": 6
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
   "prot": 7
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
   ],
   "steps": [
    "Pour the milk into a small pot (about 200 ml per portion) and add a pinch of salt. Bring it just to a simmer over medium heat, watching that it doesn't boil over.",
    "Stir in the oats, turn the heat to low and cook for 4–5 minutes, stirring every minute so the porridge doesn't catch on the bottom. It's ready when the oats are soft and the porridge is creamy.",
    "Microwave instead: put oats and cold milk in a large bowl (it bubbles up), cook 90 seconds on full power, stir, then another 60–90 seconds until thick.",
    "While it cooks, wash, core and dice the apple into small cubes (no need to peel).",
    "Take the porridge off the heat and let it stand for 1 minute to thicken. Spoon into bowls and top with the apple; add a pinch of cinnamon or a little sugar if you like."
   ],
   "tip": "For a softer apple, stir it into the porridge for the last 2 minutes of cooking.",
   "steps_lt": [
    "Supilkite pieną į nedidelį puodą (apie 200 ml porcijai) ir įberkite žiupsnelį druskos. Kaitinkite ant vidutinės ugnies, kol vos ims virti; žiūrėkite, kad nepabėgtų.",
    "Suberkite dribsnius, sumažinkite ugnį ir virkite 4–5 minutes, kas minutę pamaišydami, kad košė nepriliptų prie dugno. Košė gatava, kai dribsniai suminkštėja ir ji tampa kreminė.",
    "Mikrobangų krosnelėje: dribsnius ir šaltą pieną sudėkite į didelį dubenį (košė kyla), kaitinkite 90 sekundžių visa galia, išmaišykite ir dar 60–90 sekundžių, kol sutirštės.",
    "Kol košė verda, nuplaukite obuolį, išpjaukite sėklalizdį ir supjaustykite mažais kubeliais (lupti nebūtina).",
    "Nukelkite košę nuo ugnies ir palikite 1 minutei sutirštėti. Sudėkite į dubenėlius ir ant viršaus užberkite obuolio; pagal skonį įberkite žiupsnelį cinamono ar truputį cukraus."
   ],
   "tip_lt": "Jei norite minkštesnio obuolio, įmaišykite jį į košę likus 2 minutėms iki pabaigos."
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
   ],
   "steps": [
    "Rinse the buckwheat in a sieve under cold water until the water runs clear, and pick out any dark grains.",
    "Put it in a pot with twice its volume of water (about 140 ml per portion) and a pinch of salt. Bring to the boil.",
    "Cover, turn the heat to the lowest setting and cook for 12–15 minutes without lifting the lid, until all the water is absorbed.",
    "Turn off the heat, add the butter, cover again and leave for 5 minutes so the grains finish steaming and turn fluffy.",
    "Warm the milk (in a pot or 1 minute in the microwave). Spoon the buckwheat into bowls and pour the warm milk over it. Sweeten with a little sugar if you like."
   ],
   "tip": "Cook extra buckwheat: it keeps 3 days in the fridge and reheats in 2 minutes with a splash of milk.",
   "steps_lt": [
    "Grikius nuplaukite sietelyje po šaltu vandeniu, kol vanduo taps skaidrus, ir išrinkite tamsius grūdus.",
    "Suberkite juos į puodą, užpilkite dvigubai didesniu kiekiu vandens (apie 140 ml porcijai), įberkite žiupsnelį druskos ir užvirinkite.",
    "Uždenkite, nustatykite mažiausią ugnį ir virkite 12–15 minučių nekeldami dangčio, kol susigers visas vanduo.",
    "Išjunkite ugnį, įdėkite sviesto, vėl uždenkite ir palikite 5 minutėms, kad grūdai baigtų garuoti ir taptų puresni.",
    "Pašildykite pieną (puode arba 1 minutę mikrobangų krosnelėje). Sudėkite grikius į dubenėlius ir užpilkite šiltu pienu. Pagal skonį pasaldinkite."
   ],
   "tip_lt": "Išvirkite daugiau grikių: šaldytuve jie laikosi 3 dienas, o su trupučiu pieno pašildomi per 2 minutes."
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
   ],
   "steps": [
    "Pour the milk into a pot (about 250 ml per portion), add a pinch of salt and a teaspoon of sugar, and heat until small bubbles appear at the edge.",
    "Whisking all the time, pour the semolina in slowly in a thin stream. Pouring slowly while whisking is what stops lumps forming.",
    "Turn the heat to low and keep stirring for 3–4 minutes until the porridge thickens and the grains swell. It thickens more as it cools, so take it off while it still pours.",
    "Microwave instead: whisk semolina into cold milk in a large bowl, cook 1 minute, whisk, then 30-second bursts with whisking until thick (about 3 minutes total).",
    "Stir in the butter, spoon into bowls and add a spoonful of jam on top."
   ],
   "steps_lt": [
    "Supilkite pieną į puodą (apie 250 ml porcijai), įberkite žiupsnelį druskos ir arbatinį šaukštelį cukraus ir kaitinkite, kol prie kraštų atsiras burbuliukų.",
    "Nuolat plakdami, plona srovele lėtai suberkite manų kruopas. Lėtai berdami ir plakdami išvengsite gumuliukų.",
    "Sumažinkite ugnį ir maišykite 3–4 minutes, kol košė sutirštės ir kruopos išbrinks. Vėstant ji dar tirštėja, todėl nukelkite, kol dar lengvai pilasi.",
    "Mikrobangų krosnelėje: manų kruopas išplakite šaltame piene dideliame dubenyje, kaitinkite 1 minutę, išplakite, tada po 30 sekundžių vis paplakdami, kol sutirštės (iš viso apie 3 minutes).",
    "Įmaišykite sviestą, sudėkite į dubenėlius ir ant viršaus uždėkite šaukštą uogienės."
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
   "steps": [
    "Heat a frying pan over medium heat and add half the butter. When it foams, crack in the eggs, keeping them apart.",
    "Fry for 3–4 minutes, until the whites are set but the yolks are still soft. Season with salt and pepper. For firmer yolks, cover the pan with a lid for the last minute.",
    "Meanwhile toast the rye bread (or warm it in the pan next to the eggs) and spread it with the rest of the butter.",
    "Slice the tomato and season it with salt.",
    "Serve the eggs on or beside the bread with the tomato slices."
   ],
   "tip": "Crack each egg into a cup first; then a broken yolk or bit of shell doesn't ruin the whole pan.",
   "steps_lt": [
    "Įkaitinkite keptuvę ant vidutinės ugnies ir įdėkite pusę sviesto. Kai jis suputos, įmuškite kiaušinius, kad jie nesusiliestų.",
    "Kepkite 3–4 minutes, kol baltymas sustings, o trynys liks minkštas. Pagardinkite druska ir pipirais. Jei norite kietesnio trynio, paskutinę minutę keptuvę uždenkite dangčiu.",
    "Tuo metu paskrudinkite ruginę duoną (arba pašildykite ją keptuvėje šalia kiaušinių) ir patepkite likusiu sviestu.",
    "Supjaustykite pomidorą griežinėliais ir pasūdykite.",
    "Patiekite kiaušinius ant duonos ar šalia jos su pomidorų griežinėliais."
   ],
   "tip_lt": "Kiekvieną kiaušinį pirma įmuškite į puodelį: tada sutrūkęs trynys ar lukštas nesugadins visos keptuvės.",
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
   "steps": [
    "Crack the eggs into a bowl, add the milk, a pinch of salt and pepper, and whisk with a fork until evenly yellow and a little frothy.",
    "Dice the tomato and grate the cheese.",
    "Heat a little oil or butter in a non-stick pan over medium-low heat. Pour in the eggs and let them set for 30 seconds.",
    "Gently pull the set edges into the middle with a spatula so raw egg runs underneath. Keep doing this for 2–3 minutes until the top is just slightly wet.",
    "Scatter the tomato and cheese over one half, fold the other half over, cover and leave 1 minute so the cheese melts.",
    "Microwave instead: whisk everything in a greased microwave-safe dish and cook 1 minute, stir, then 30-second bursts until set (about 2–2½ minutes).",
    "Slide onto a plate and serve with bread."
   ],
   "tip": "Low heat keeps the omelette soft and yellow rather than brown and rubbery.",
   "steps_lt": [
    "Įmuškite kiaušinius į dubenį, įpilkite pieno, įberkite žiupsnelį druskos ir pipirų ir išplakite šakute, kol masė taps vienodai geltona ir šiek tiek putota.",
    "Supjaustykite pomidorą kubeliais ir sutarkuokite sūrį.",
    "Neprideginančioje keptuvėje ant vidutinės–mažos ugnies įkaitinkite truputį aliejaus ar sviesto. Supilkite kiaušinius ir palikite 30 sekundžių stingti.",
    "Mentele švelniai traukite sustingusius kraštus į vidurį, kad žalia masė nutekėtų po apačia. Tęskite 2–3 minutes, kol viršus liks tik šiek tiek drėgnas.",
    "Ant vienos pusės užberkite pomidorų ir sūrio, užlenkite kita puse, uždenkite ir palikite 1 minutei, kad sūris išsilydytų.",
    "Mikrobangų krosnelėje: viską išplakite riebalais pateptame inde, kaitinkite 1 minutę, pamaišykite, tada po 30 sekundžių, kol sustings (apie 2–2½ minutės).",
    "Perkelkite į lėkštę ir patiekite su duona."
   ],
   "tip_lt": "Ant mažos ugnies omletas lieka minkštas ir geltonas, o ne rudas ir gumuotas.",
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
   "eq": [],
   "steps": [
    "Put the curd (varškė) in a bowl and break it up with a fork. For a smoother texture, mash it well or stir in a spoonful of the sour cream first.",
    "Spoon the sour cream on top and stir lightly, or leave it in a layer.",
    "Add the jam on top. A pinch of sugar or vanilla sugar is optional."
   ],
   "tip": "Dry, crumbly curd becomes creamy if you mash it with the sour cream for half a minute.",
   "steps_lt": [
    "Sudėkite varškę į dubenėlį ir sutrupinkite šakute. Jei norite glotnesnės, gerai ją sutrinkite arba pirma įmaišykite šaukštą grietinės.",
    "Ant viršaus uždėkite grietinės ir lengvai išmaišykite arba palikite sluoksniu.",
    "Ant viršaus uždėkite uogienės. Pagal skonį galite įberti žiupsnelį cukraus ar vanilinio cukraus."
   ],
   "tip_lt": "Sausa, birli varškė tampa kreminė, jei pusę minutės ją patrinsite su grietine."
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
   "steps": [
    "Spread each slice of bread thinly with butter (soft butter spreads more easily, so take it out of the fridge a few minutes early).",
    "Wash the cucumber and slice it thinly. Slice the cheese if it isn't pre-sliced.",
    "Layer cheese, ham and cucumber on half of the slices. Season the cucumber with a little salt and pepper.",
    "Top with the remaining slices, or leave open. Cut in half to serve."
   ],
   "tip": "For a warm version, toast the closed sandwiches in a dry frying pan, 2 minutes per side, pressing down.",
   "steps_lt": [
    "Kiekvieną duonos riekę plonai patepkite sviestu (minkštas sviestas tepasi lengviau, todėl išimkite jį iš šaldytuvo kelias minutes anksčiau).",
    "Nuplaukite agurką ir supjaustykite plonais griežinėliais. Supjaustykite sūrį, jei jis ne riekelėmis.",
    "Ant pusės riekių sudėkite sūrį, kumpį ir agurką. Agurką truputį pasūdykite ir papipirinkite.",
    "Uždenkite likusiomis riekėmis arba palikite atvirus. Prieš patiekdami perpjaukite pusiau."
   ],
   "tip_lt": "Šiltiems sumuštiniams: uždarytus paskrudinkite sausoje keptuvėje po 2 minutes iš kiekvienos pusės, prispausdami.",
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
   "eq": [],
   "steps": [
    "Mash the curd with a fork, add a pinch of salt and pepper. Add a spoon of milk or sour cream if it is dry.",
    "Wash and finely chop the dill and stir most of it into the curd.",
    "Slice the cucumber thinly.",
    "Spread the curd over the crispbread just before eating so it stays crunchy, top with cucumber slices and the rest of the dill."
   ],
   "tip": "A small grated garlic clove in the curd makes a quick herb spread.",
   "steps_lt": [
    "Varškę sutrinkite šakute, įberkite žiupsnelį druskos ir pipirų. Jei ji sausa, įmaišykite šaukštą pieno ar grietinės.",
    "Nuplaukite ir smulkiai supjaustykite krapus; didžiąją dalį įmaišykite į varškę.",
    "Agurką supjaustykite plonais griežinėliais.",
    "Varške trapučius užtepkite tik prieš valgydami, kad liktų traškūs; ant viršaus sudėkite agurkų griežinėlius ir likusius krapus."
   ],
   "tip_lt": "Įtarkavus mažą česnako skiltelę į varškę, gausite greitą žolelių užtepėlę."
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
   "steps": [
    "Whisk the egg with a pinch of salt and a teaspoon of sugar in a bowl. Add the flour and about half the milk and whisk to a smooth, thick paste (no lumps).",
    "Gradually whisk in the remaining milk until the batter is as thin as cream. Stir in a teaspoon of oil. Let it rest 10 minutes if you have time; the pancakes tear less.",
    "Heat a non-stick or well-oiled frying pan over medium-high heat. Wipe it with a little oil on kitchen paper.",
    "Pour in a small ladle of batter and immediately tilt and swirl the pan so it covers the bottom in a thin layer.",
    "Cook about 1 minute until the edges look dry and lift easily, then flip with a spatula and cook 30 seconds more. Stack the pancakes on a plate.",
    "Spread with jam, then roll or fold into quarters."
   ],
   "tip": "The first pancake is often a test: adjust the heat and the batter (add milk if too thick) after it.",
   "steps_lt": [
    "Dubenyje išplakite kiaušinį su žiupsneliu druskos ir arbatiniu šaukšteliu cukraus. Suberkite miltus, įpilkite maždaug pusę pieno ir išplakite iki vientisos, tirštos masės be gumuliukų.",
    "Palaipsniui įplakite likusį pieną, kol tešla taps skysta kaip grietinėlė. Įmaišykite arbatinį šaukštelį aliejaus. Jei turite laiko, palikite tešlą 10 minučių: blynai mažiau plyš.",
    "Ant vidutinės–stiprios ugnies įkaitinkite neprideginančią ar gerai aliejumi pateptą keptuvę. Patepkite ją popieriniu rankšluosčiu su trupučiu aliejaus.",
    "Įpilkite nedidelį samtelį tešlos ir iškart pakreipkite bei pasukite keptuvę, kad tešla plonu sluoksniu pasklistų po visą dugną.",
    "Kepkite apie 1 minutę, kol kraštai atrodys sausi ir lengvai atsikels, tada mentele apverskite ir kepkite dar 30 sekundžių. Blynus dėkite krūvele į lėkštę.",
    "Patepkite uogiene ir susukite arba sulenkite ketvirčiais."
   ],
   "tip_lt": "Pirmasis blynas dažnai bandomasis: po jo sureguliuokite ugnį ir tešlą (jei per tiršta, įpilkite pieno).",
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
   "steps": [
    "Mash the curd in a bowl with a fork until there are no big lumps.",
    "Add the egg, a pinch of salt and 1–2 teaspoons of sugar and mix well. Stir in the flour until you have a soft dough that holds its shape. Add a little more flour if it's too sticky to shape.",
    "With floured hands, shape the dough into small flat cakes about 1.5 cm thick and roll them in a little flour.",
    "Heat oil in a frying pan over medium heat. Fry the cakes 3–4 minutes per side until golden brown. Medium heat lets the middle cook before the outside burns.",
    "Air fryer instead: brush the cakes with oil and cook at 180 °C for 10–12 minutes, turning halfway.",
    "Serve warm with sour cream (and jam if you like)."
   ],
   "tip": "Drier curd works best. If yours is wet, drain it in a sieve for 10 minutes first.",
   "steps_lt": [
    "Dubenyje varškę sutrinkite šakute, kad neliktų didelių gumulų.",
    "Įmuškite kiaušinį, įberkite žiupsnelį druskos ir 1–2 arbatinius šaukštelius cukraus ir gerai išmaišykite. Įmaišykite miltus, kol gausite minkštą, formą išlaikančią tešlą. Jei ji per lipni formuoti, įberkite daugiau miltų.",
    "Miltuotomis rankomis suformuokite nedidelius, apie 1,5 cm storio paplotėlius ir apvoliokite juos miltuose.",
    "Keptuvėje ant vidutinės ugnies įkaitinkite aliejų. Kepkite varškėčius po 3–4 minutes iš kiekvienos pusės, kol taps auksiniai. Ant vidutinės ugnies vidus spėja iškepti, kol išorė nesudega.",
    "Karšto oro gruzdintuvėje: varškėčius patepkite aliejumi ir kepkite 180 °C temperatūroje 10–12 minučių, įpusėjus apverskite.",
    "Patiekite šiltus su grietine (ir uogiene, jei norite)."
   ],
   "tip_lt": "Geriausiai tinka sausesnė varškė. Jei jūsų drėgna, pirma 10 minučių palaikykite ją sietelyje.",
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
   "steps": [
    "Whisk the egg, milk, a pinch of salt and a teaspoon of sugar in a wide, shallow dish.",
    "Dip each slice of bread in the mixture for a few seconds per side, so it soaks up the egg but doesn't fall apart. Slightly stale bread works best.",
    "Melt the butter in a frying pan over medium heat. Fry the slices 2–3 minutes per side until golden and set.",
    "Air fryer instead: place the soaked slices on baking paper and cook at 180 °C for 8–10 minutes, turning halfway.",
    "Serve hot with jam."
   ],
   "steps_lt": [
    "Plačiame, negiliame inde išplakite kiaušinį, pieną, žiupsnelį druskos ir arbatinį šaukštelį cukraus.",
    "Kiekvieną duonos riekę kelioms sekundėms iš abiejų pusių pamerkite į masę, kad įsigertų kiaušinio, bet nesubyrėtų. Geriausiai tinka šiek tiek pasenusi duona.",
    "Keptuvėje ant vidutinės ugnies ištirpinkite sviestą. Kepkite rieketes po 2–3 minutes iš kiekvienos pusės, kol taps auksinės ir sustings.",
    "Karšto oro gruzdintuvėje: pamirkytas rieketes dėkite ant kepimo popieriaus ir kepkite 180 °C temperatūroje 8–10 minučių, įpusėjus apverskite.",
    "Patiekite karštas su uogiene."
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
   "eq": [],
   "steps": [
    "Peel and slice the banana.",
    "Pour the kefir into a bowl and stir in the oats. If you have time, leave it for 5–10 minutes so the oats soften (or prepare it in the evening and keep in the fridge overnight).",
    "Top with the banana slices. Add a little honey or sugar if you like it sweeter."
   ],
   "tip": "Made the night before, this becomes creamy 'overnight oats'.",
   "steps_lt": [
    "Nulupkite ir supjaustykite bananą griežinėliais.",
    "Supilkite kefyrą į dubenėlį ir įmaišykite dribsnius. Jei turite laiko, palikite 5–10 minučių, kad dribsniai suminkštėtų (arba paruoškite vakare ir laikykite šaldytuve per naktį).",
    "Ant viršaus sudėkite banano griežinėlius. Jei norite saldesnio, įdėkite truputį medaus ar cukraus."
   ],
   "tip_lt": "Paruošti iš vakaro, dribsniai tampa kreminiai (vadinamoji „naktinė avižinė košė“)."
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
   "eq": [],
   "steps": [
    "Take the frozen berries out to thaw: 10 minutes at room temperature or 30–40 seconds in the microwave.",
    "Roughly chop the walnuts. For extra flavour, toast them 2–3 minutes in a dry pan.",
    "Spoon the yogurt into a bowl, add the berries with their juice, drizzle with honey and sprinkle with the walnuts."
   ],
   "steps_lt": [
    "Išimkite šaldytas uogas atitirpti: 10 minučių kambario temperatūroje arba 30–40 sekundžių mikrobangų krosnelėje.",
    "Stambiai susmulkinkite graikinius riešutus. Dėl ryškesnio skonio 2–3 minutes paskrudinkite juos sausoje keptuvėje.",
    "Sudėkite jogurtą į dubenėlį, sudėkite uogas su sultimis, apšlakstykite medumi ir pabarstykite riešutais."
   ]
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
   ],
   "steps": [
    "Peel the banana and break it into pieces.",
    "Put the kefir, frozen berries, banana and oats into the blender. Add the liquid first so the blades turn easily.",
    "Blend on high for 45–60 seconds until completely smooth. If it's too thick, add a splash of water or milk and blend again.",
    "Taste and add a teaspoon of honey or sugar if the berries are sour. Pour into glasses and drink right away."
   ],
   "steps_lt": [
    "Nulupkite bananą ir sulaužykite gabalėliais.",
    "Į trintuvą sudėkite kefyrą, šaldytas uogas, bananą ir dribsnius. Skystį pilkite pirmiausia, kad peiliukai lengviau suktųsi.",
    "Trinkite didžiausiu greičiu 45–60 sekundžių, kol masė taps visiškai vientisa. Jei per tiršta, įpilkite šlakelį vandens ar pieno ir patrinkite dar.",
    "Paragaukite ir, jei uogos rūgščios, įdėkite arbatinį šaukštelį medaus ar cukraus. Supilkite į stiklines ir iškart gerkite."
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
   "steps": [
    "Wash the pepper, remove the seeds and cut it into thin strips. Grate the cheese.",
    "Fry the pepper in a little oil over medium heat for 3–4 minutes until soft.",
    "Beat the eggs with salt and pepper, pour over the pepper and stir gently until just set, about 2 minutes (soft scrambled eggs).",
    "Microwave instead: beat the eggs with the diced pepper in a bowl, cook 1 minute, stir, then 30-second bursts until set.",
    "Warm the tortilla 20 seconds in a dry pan or microwave. Spoon the eggs along the middle, sprinkle with cheese, fold in the sides and roll up tightly."
   ],
   "tip": "Cut the wrap in half diagonally and wrap it in foil to take with you.",
   "steps_lt": [
    "Nuplaukite papriką, išimkite sėklas ir supjaustykite plonomis juostelėmis. Sutarkuokite sūrį.",
    "Papriką pakepinkite truputyje aliejaus ant vidutinės ugnies 3–4 minutes, kol suminkštės.",
    "Kiaušinius išplakite su druska ir pipirais, užpilkite ant paprikos ir švelniai maišykite, kol vos sustings, apie 2 minutes (minkšta kiaušinienė).",
    "Mikrobangų krosnelėje: kiaušinius išplakite su paprikos kubeliais dubenyje, kaitinkite 1 minutę, pamaišykite, tada po 30 sekundžių, kol sustings.",
    "Tortiliją 20 sekundžių pašildykite sausoje keptuvėje ar mikrobangų krosnelėje. Kiaušinienę sudėkite per vidurį, pabarstykite sūriu, užlenkite šonus ir tvirtai susukite."
   ],
   "tip_lt": "Perpjaukite suktinį įstrižai ir suvyniokite į foliją, jei norite pasiimti su savimi.",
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
   ],
   "steps": [
    "Boil the beets: either buy ready-cooked beets, or wash raw beets and boil them whole, unpeeled, for 40–60 minutes until a knife slides in (do this the day before if possible). Cool and peel.",
    "Hard-boil the egg (9–10 minutes), cool it in cold water and peel.",
    "Wash the potatoes and boil them in salted water for 20 minutes until tender. Peel them now or serve in their skins.",
    "Grate the beets coarsely, dice or grate the cucumber, and chop the dill finely.",
    "Pour the cold kefir into a bowl, add the beets, cucumber and most of the dill, season with salt and stir. It turns bright pink. Chill 15 minutes if you have time.",
    "Ladle into bowls, add half an egg per portion and the remaining dill. Serve the hot potatoes on the side, sprinkled with dill."
   ],
   "tip": "Hot potatoes next to the ice-cold soup is the classic way to serve it.",
   "steps_lt": [
    "Išvirkite burokėlius: nusipirkite jau virtų arba žalius nuplaukite ir virkite sveikus, nelupę, 40–60 minučių, kol peilis lengvai įsmigs (jei galite, padarykite tai iš vakaro). Atvėsinkite ir nulupkite.",
    "Kietai išvirkite kiaušinį (9–10 minučių), atvėsinkite šaltame vandenyje ir nulupkite.",
    "Nuplaukite bulves ir virkite pasūdytame vandenyje 20 minučių, kol suminkštės. Nulupkite jas dabar arba patiekite su lupenomis.",
    "Burokėlius stambiai sutarkuokite, agurką supjaustykite kubeliais ar sutarkuokite, krapus smulkiai supjaustykite.",
    "Į dubenį supilkite šaltą kefyrą, sudėkite burokėlius, agurką ir didžiąją dalį krapų, pasūdykite ir išmaišykite. Sriuba nusidažys ryškiai rožine spalva. Jei turite laiko, 15 minučių atvėsinkite.",
    "Išpilstykite į dubenėlius, į kiekvieną įdėkite pusę kiaušinio ir likusių krapų. Karštas bulves, pabarstytas krapais, patiekite atskirai."
   ],
   "tip_lt": "Karštos bulvės prie ledinės sriubos – klasikinis patiekimo būdas."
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
   ],
   "steps": [
    "Rinse the dried peas. If they're whole peas, soak them in cold water for a few hours or overnight; split peas don't need soaking.",
    "Put the peas in a large pot with about 400 ml of water per portion. Bring to the boil, skim off the foam and simmer 30 minutes.",
    "Meanwhile peel and dice the potatoes, grate the carrot and chop the onion.",
    "Fry the onion and carrot in a little oil for 5 minutes until soft. Slice the sausages and brown them in the same pan for 2–3 minutes.",
    "Add the potatoes to the soup and cook 15 minutes, then add the fried vegetables and sausages and simmer 10 minutes more, until the peas are soft and the soup thick.",
    "Season with salt, pepper and a bay leaf or marjoram if you have them. Serve with bread."
   ],
   "tip": "If the soup gets too thick, add hot water. It thickens further when reheated the next day.",
   "steps_lt": [
    "Nuplaukite džiovintus žirnius. Jei tai sveiki žirniai, kelioms valandoms ar per naktį pamirkykite juos šaltame vandenyje; skaldytų mirkyti nereikia.",
    "Sudėkite žirnius į didelį puodą, užpilkite maždaug 400 ml vandens porcijai. Užvirinkite, nugriebkite putas ir virkite ant silpnos ugnies 30 minučių.",
    "Tuo metu nulupkite ir supjaustykite kubeliais bulves, sutarkuokite morką ir supjaustykite svogūną.",
    "Svogūną ir morką pakepinkite truputyje aliejaus 5 minutes, kol suminkštės. Supjaustykite dešreles ir toje pačioje keptuvėje apkepkite 2–3 minutes.",
    "Į sriubą sudėkite bulves ir virkite 15 minučių, tada sudėkite pakepintas daržoves ir dešreles ir virkite dar 10 minučių, kol žirniai suminkštės, o sriuba sutirštės.",
    "Pagardinkite druska, pipirais ir, jei turite, lauro lapu ar mairūnu. Patiekite su duona."
   ],
   "tip_lt": "Jei sriuba per tiršta, įpilkite karšto vandens. Kitą dieną pašildyta ji dar sutirštėja."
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
   ],
   "steps": [
    "Put the chicken thighs in a pot with about 500 ml of cold water per portion, a little salt, and a bay leaf and peppercorns if you have them. Bring to the boil and skim off the grey foam.",
    "Simmer gently, partly covered, for 25 minutes, until the meat comes away from the bone easily.",
    "Meanwhile peel and dice the potatoes, slice the carrot into rounds and chop the onion.",
    "Lift out the chicken onto a plate. Add the potatoes, carrot and onion to the broth and cook 10 minutes.",
    "Add the pasta and cook for as long as the packet says (usually 6–8 minutes). Meanwhile remove the skin and bones from the chicken and pull the meat into bite-size pieces.",
    "Return the meat to the pot, taste and add salt and pepper. Serve with plenty of chopped dill."
   ],
   "tip": "Cook the pasta separately if you plan to keep leftovers, so it doesn't go soft in the broth.",
   "steps_lt": [
    "Vištienos šlauneles sudėkite į puodą, užpilkite maždaug 500 ml šalto vandens porcijai, įberkite truputį druskos ir, jei turite, lauro lapą bei pipirų žirnelių. Užvirinkite ir nugriebkite pilkas putas.",
    "Virkite ant silpnos ugnies, pridengę, 25 minutes, kol mėsa lengvai atsiskirs nuo kaulo.",
    "Tuo metu nulupkite ir supjaustykite kubeliais bulves, morką – griežinėliais, svogūną susmulkinkite.",
    "Išimkite vištieną į lėkštę. Į sultinį sudėkite bulves, morką ir svogūną ir virkite 10 minučių.",
    "Suberkite makaronus ir virkite tiek, kiek nurodyta pakuotėje (dažniausiai 6–8 minutes). Tuo metu nuo vištienos nuimkite odą ir kaulus, o mėsą suplėšykite kąsnio dydžio gabalėliais.",
    "Grąžinkite mėsą į puodą, paragaukite ir pagardinkite druska bei pipirais. Patiekite su gausiai krapų."
   ],
   "tip_lt": "Jei planuojate likučius, makaronus virkite atskirai, kad sultinyje neištižtų."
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
   ],
   "steps": [
    "Peel the beets, carrot and onion. Grate the beets and carrot coarsely and chop the onion. Shred the cabbage thinly and dice the potatoes.",
    "Fry the onion in a little oil in a large pot for 3 minutes, add the beets and carrot and fry 5 minutes more. Add a splash of vinegar or lemon juice; it keeps the soup bright red.",
    "Pour in about 400 ml of water per portion, bring to the boil, and add the potatoes and cabbage.",
    "Simmer 20–25 minutes until the potatoes and cabbage are tender.",
    "Season with salt, pepper, a pinch of sugar and a bay leaf if you have one. Let it stand 5 minutes off the heat.",
    "Serve with a spoonful of sour cream in each bowl and bread on the side."
   ],
   "tip": "Borscht tastes even better the next day.",
   "steps_lt": [
    "Nulupkite burokėlius, morką ir svogūną. Burokėlius ir morką stambiai sutarkuokite, svogūną susmulkinkite. Kopūstą plonai supjaustykite, bulves – kubeliais.",
    "Dideliame puode truputyje aliejaus 3 minutes pakepinkite svogūną, sudėkite burokėlius ir morką ir kepinkite dar 5 minutes. Įpilkite šlakelį acto ar citrinos sulčių – sriuba išliks ryškiai raudona.",
    "Įpilkite apie 400 ml vandens porcijai, užvirinkite ir sudėkite bulves bei kopūstą.",
    "Virkite ant silpnos ugnies 20–25 minutes, kol bulvės ir kopūstai suminkštės.",
    "Pagardinkite druska, pipirais, žiupsneliu cukraus ir, jei turite, lauro lapu. Nukėlę nuo ugnies palikite 5 minutėms.",
    "Į kiekvieną dubenėlį įdėkite šaukštą grietinės, duoną patiekite atskirai."
   ],
   "tip_lt": "Barščiai dar skanesni kitą dieną."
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
   ],
   "steps": [
    "Shred the cabbage, dice the potatoes, grate the carrot and chop the onion.",
    "Fry the onion and carrot in a little oil in a large pot for 5 minutes until soft.",
    "Add the cabbage and fry 3–4 minutes more, stirring, until it starts to wilt.",
    "Add the potatoes, passata and about 400 ml of water per portion. Bring to the boil and simmer 20–25 minutes until everything is tender.",
    "Season with salt, pepper and a bay leaf or dill. Serve with sour cream and bread."
   ],
   "steps_lt": [
    "Supjaustykite kopūstą, bulves – kubeliais, morką sutarkuokite, svogūną susmulkinkite.",
    "Dideliame puode truputyje aliejaus 5 minutes pakepinkite svogūną ir morką, kol suminkštės.",
    "Sudėkite kopūstą ir kepinkite dar 3–4 minutes maišydami, kol pradės vysti.",
    "Sudėkite bulves, pomidorų tyrę ir įpilkite apie 400 ml vandens porcijai. Užvirinkite ir virkite 20–25 minutes, kol viskas suminkštės.",
    "Pagardinkite druska, pipirais ir lauro lapu ar krapais. Patiekite su grietine ir duona."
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
   ],
   "steps": [
    "Rinse the pearl barley and put it in a pot with about 400 ml of water per portion. Bring to the boil and simmer 20 minutes.",
    "Meanwhile clean the mushrooms with a damp cloth and slice them. Chop the onion, grate the carrot and dice the potatoes.",
    "Fry the onion and carrot in oil for 4 minutes, add the mushrooms and fry over medium-high heat for 6–8 minutes until their liquid has evaporated and they are lightly browned.",
    "Add the potatoes and the fried vegetables to the barley and simmer 15 minutes more, until the barley and potatoes are soft.",
    "Season with salt and pepper. Serve with a spoonful of sour cream and chopped dill."
   ],
   "tip": "Don't crowd the mushrooms in the pan; fried in batches they brown instead of stewing.",
   "steps_lt": [
    "Nuplaukite perlines kruopas, suberkite į puodą ir užpilkite apie 400 ml vandens porcijai. Užvirinkite ir virkite 20 minučių.",
    "Tuo metu grybus nuvalykite drėgna šluoste ir supjaustykite griežinėliais. Svogūną susmulkinkite, morką sutarkuokite, bulves supjaustykite kubeliais.",
    "Aliejuje 4 minutes pakepinkite svogūną ir morką, sudėkite grybus ir kepkite ant vidutinės–stiprios ugnies 6–8 minutes, kol išgaruos jų skystis ir jie šiek tiek apskrus.",
    "Į kruopas sudėkite bulves ir pakepintas daržoves ir virkite dar 15 minučių, kol kruopos ir bulvės suminkštės.",
    "Pagardinkite druska ir pipirais. Patiekite su šaukštu grietinės ir smulkintais krapais."
   ],
   "tip_lt": "Nekraukite per daug grybų į keptuvę iš karto: kepami dalimis jie apskrunda, o ne troškinasi."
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
   ],
   "steps": [
    "Peel and dice the potatoes and chop the onion.",
    "Fry the onion in a little oil in a pot for 3 minutes.",
    "Add the potatoes and about 400 ml of water per portion, bring to the boil and cook 10 minutes.",
    "Add the frozen vegetables and pasta and cook 8–10 minutes more, until the pasta is done.",
    "Season with salt, pepper and a stock cube if you have one. Serve with chopped dill."
   ],
   "steps_lt": [
    "Nulupkite ir supjaustykite kubeliais bulves, susmulkinkite svogūną.",
    "Puode truputyje aliejaus 3 minutes pakepinkite svogūną.",
    "Sudėkite bulves, įpilkite apie 400 ml vandens porcijai, užvirinkite ir virkite 10 minučių.",
    "Sudėkite šaldytas daržoves ir makaronus ir virkite dar 8–10 minučių, kol makaronai išvirs.",
    "Pagardinkite druska, pipirais ir, jei turite, sultinio kubeliu. Patiekite su smulkintais krapais."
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
   ],
   "steps": [
    "Rinse the red lentils in a sieve until the water is clear.",
    "Chop the onion, grate the carrot and crush or finely chop the garlic.",
    "Fry the onion and carrot in oil for 5 minutes, add the garlic and a teaspoon of paprika or cumin if you have it, and fry 1 minute more.",
    "Add the lentils, passata and about 300 ml of water per portion. Bring to the boil, then simmer 15–20 minutes, stirring now and then, until the lentils have fallen apart into a thick stew.",
    "Season with salt and pepper, and add a squeeze of lemon if you have one. Serve with bread."
   ],
   "tip": "Red lentils need no soaking and cook quickly; add water if the stew gets too thick.",
   "steps_lt": [
    "Raudonuosius lęšius plaukite sietelyje, kol vanduo taps skaidrus.",
    "Susmulkinkite svogūną, sutarkuokite morką, česnaką sutraiškykite arba smulkiai supjaustykite.",
    "Aliejuje 5 minutes pakepinkite svogūną ir morką, sudėkite česnaką ir, jei turite, arbatinį šaukštelį paprikos ar kmynų ir kepinkite dar 1 minutę.",
    "Suberkite lęšius, supilkite pomidorų tyrę ir apie 300 ml vandens porcijai. Užvirinkite ir troškinkite 15–20 minučių, retkarčiais pamaišydami, kol lęšiai suirs į tirštą troškinį.",
    "Pagardinkite druska, pipirais ir, jei turite, citrinos sultimis. Patiekite su duona."
   ],
   "tip_lt": "Raudonųjų lęšių mirkyti nereikia ir jie greitai išverda; jei troškinys per tirštas, įpilkite vandens."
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
   ],
   "steps": [
    "Wash the potatoes and boil them in salted water for 20 minutes until tender (or microwave in a covered dish with a splash of water, 8–10 minutes, turning once).",
    "Meanwhile drain the herring fillets and cut them into bite-size pieces.",
    "Slice the onion into thin rings. To make it milder, pour boiling water over it and drain after 1 minute.",
    "Mix the herring with the onion and the sour cream, and season with pepper.",
    "Serve the hot potatoes with the herring and a slice of bread. Sprinkle with dill if you have some."
   ],
   "steps_lt": [
    "Nuplaukite bulves ir virkite pasūdytame vandenyje 20 minučių, kol suminkštės (arba uždengtame inde su trupučiu vandens mikrobangų krosnelėje 8–10 minučių, vieną kartą apvertę).",
    "Tuo metu nusausinkite silkės filė ir supjaustykite kąsnio dydžio gabalėliais.",
    "Svogūną supjaustykite plonais žiedais. Jei norite švelnesnio, užpilkite verdančiu vandeniu ir po 1 minutės nupilkite.",
    "Silkę sumaišykite su svogūnu ir grietine, papipirinkite.",
    "Karštas bulves patiekite su silke ir duonos riekele. Jei turite, pabarstykite krapais."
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
   ],
   "steps": [
    "Boil the potatoes in salted water for 20 minutes until tender (or microwave in a covered dish, 8–10 minutes).",
    "Remove the skin from the smoked mackerel and break the flesh into large flakes, checking for bones.",
    "Slice the cucumber and tomato, and season with salt, pepper and a little oil.",
    "Serve the warm potatoes with the mackerel and the salad."
   ],
   "tip": "Smoked mackerel is already cooked, so it only needs to be flaked.",
   "steps_lt": [
    "Bulves išvirkite pasūdytame vandenyje per 20 minučių, kol suminkštės (arba mikrobangų krosnelėje uždengtame inde, 8–10 minučių).",
    "Nuo rūkytos skumbrės nuimkite odą, mėsą sulaužykite stambiais gabalais ir patikrinkite, ar nėra kaulų.",
    "Supjaustykite agurką ir pomidorą, pagardinkite druska, pipirais ir trupučiu aliejaus.",
    "Šiltas bulves patiekite su skumbre ir salotomis."
   ],
   "tip_lt": "Rūkyta skumbrė jau paruošta, ją tereikia sulaužyti gabalėliais."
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
   ],
   "steps": [
    "Bring a large pot of salted water to the boil and cook the pasta as the packet says.",
    "Meanwhile chop the onion and fry it in oil for 4 minutes until soft.",
    "Add the passata, season with salt, pepper and dried herbs if you have them, and simmer 5 minutes.",
    "Drain the tuna and stir it into the sauce in large flakes; just heat it through for 1–2 minutes.",
    "Drain the pasta, keeping a splash of the cooking water. Mix the pasta into the sauce, loosening it with the water if needed.",
    "Serve with grated cheese on top."
   ],
   "steps_lt": [
    "Dideliame puode užvirinkite pasūdytą vandenį ir išvirkite makaronus, kaip nurodyta pakuotėje.",
    "Tuo metu susmulkinkite svogūną ir pakepinkite aliejuje 4 minutes, kol suminkštės.",
    "Supilkite pomidorų tyrę, pagardinkite druska, pipirais ir, jei turite, džiovintomis žolelėmis ir troškinkite 5 minutes.",
    "Nusausinkite tuną ir stambiais gabalėliais įmaišykite į padažą; tik pašildykite 1–2 minutes.",
    "Nukoškite makaronus, pasilikę šlakelį virimo vandens. Sumaišykite makaronus su padažu; jei reikia, praskieskite vandeniu.",
    "Patiekite, pabarstę tarkuotu sūriu."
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
   "steps": [
    "Drain the tuna well and put it in a bowl.",
    "Add the drained corn and the mayonnaise, season with pepper and mix with a fork.",
    "Slice the cucumber thinly.",
    "Spread the tuna mix on the bread, top with cucumber slices and close the sandwiches."
   ],
   "steps_lt": [
    "Gerai nusausinkite tuną ir sudėkite į dubenėlį.",
    "Sudėkite nusausintus kukurūzus ir majonezą, papipirinkite ir išmaišykite šakute.",
    "Agurką supjaustykite plonais griežinėliais.",
    "Tuno mase užtepkite duoną, ant viršaus sudėkite agurkų griežinėlius ir uždenkite sumuštinius."
   ],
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
   "eq": [],
   "steps": [
    "Drain the beans and the corn in a sieve and rinse them with cold water.",
    "Dice the cucumber and tomato.",
    "Mix everything in a bowl with the sour cream, salt and pepper (or with oil and a little vinegar instead).",
    "Serve with bread."
   ],
   "steps_lt": [
    "Pupeles ir kukurūzus nusausinkite sietelyje ir perplaukite šaltu vandeniu.",
    "Agurką ir pomidorą supjaustykite kubeliais.",
    "Viską sumaišykite dubenyje su grietine, druska ir pipirais (arba vietoj grietinės – su aliejumi ir trupučiu acto).",
    "Patiekite su duona."
   ]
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
   "steps": [
    "Wash the potatoes and carrot and boil them whole, unpeeled, in salted water for 20–25 minutes until tender. In another pot hard-boil the egg (10 minutes).",
    "Cool everything completely (this is important, warm vegetables make the salad mushy), then peel.",
    "Dice the potatoes, carrot, egg, pickles and ham into small, even cubes, about the size of the corn.",
    "Put everything in a bowl with the drained corn, add the mayonnaise, salt and pepper and mix gently.",
    "Chill at least 30 minutes before serving."
   ],
   "tip": "Boil the vegetables the evening before; the salad is quick to assemble the next day.",
   "steps_lt": [
    "Nuplaukite bulves ir morką ir virkite sveikas, nelupę, pasūdytame vandenyje 20–25 minutes, kol suminkštės. Kitame puode kietai išvirkite kiaušinį (10 minučių).",
    "Viską visiškai atvėsinkite (tai svarbu: šiltos daržovės salotas paverčia koše), tada nulupkite.",
    "Bulves, morką, kiaušinį, agurkus ir kumpį supjaustykite mažais, vienodais, maždaug kukurūzo grūdo dydžio kubeliais.",
    "Viską sudėkite į dubenį su nusausintais kukurūzais, įdėkite majonezo, druskos ir pipirų ir švelniai išmaišykite.",
    "Prieš patiekdami atvėsinkite bent 30 minučių."
   ],
   "tip_lt": "Daržoves išvirkite iš vakaro: kitą dieną salotas sumaišysite greitai."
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
   "steps": [
    "Cut the chicken breast into thin strips and season with salt, pepper and paprika.",
    "Fry in a little oil over medium-high heat for 5–6 minutes, turning, until cooked through with no pink inside.",
    "Air fryer instead: toss the strips with a little oil and cook at 190 °C for 10–12 minutes, shaking halfway.",
    "Slice the cucumber and tomato into strips.",
    "Warm the tortillas 20 seconds each in a dry pan. Spread with sour cream, add chicken and vegetables down the middle, fold in the bottom and sides, and roll up."
   ],
   "steps_lt": [
    "Vištienos krūtinėlę supjaustykite plonomis juostelėmis ir pagardinkite druska, pipirais ir paprika.",
    "Kepkite truputyje aliejaus ant vidutinės–stiprios ugnies 5–6 minutes vartydami, kol iškeps (viduje neturi likti rausvos spalvos).",
    "Karšto oro gruzdintuvėje: juosteles išmaišykite su trupučiu aliejaus ir kepkite 190 °C temperatūroje 10–12 minučių, įpusėjus pakratykite.",
    "Agurką ir pomidorą supjaustykite juostelėmis.",
    "Kiekvieną tortiliją 20 sekundžių pašildykite sausoje keptuvėje. Patepkite grietine, per vidurį sudėkite vištieną ir daržoves, užlenkite apačią ir šonus ir susukite."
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
   ],
   "steps": [
    "Drain the chickpeas, keeping a few tablespoons of the liquid from the can.",
    "Put the chickpeas, garlic, 2 tablespoons of oil, lemon juice or a little vinegar, salt and 2–3 tablespoons of the can liquid in the blender.",
    "Blend 1–2 minutes until very smooth, scraping down the sides. Add more liquid if it's too thick.",
    "Peel the carrots and cut them and the cucumber into sticks.",
    "Spread the hummus on a plate, drizzle with oil and sprinkle with paprika. Serve with the vegetables and bread."
   ],
   "steps_lt": [
    "Nusausinkite avinžirnius, pasilikę kelis šaukštus skysčio iš skardinės.",
    "Į trintuvą sudėkite avinžirnius, česnaką, 2 šaukštus aliejaus, citrinos sulčių ar truputį acto, druskos ir 2–3 šaukštus skysčio iš skardinės.",
    "Trinkite 1–2 minutes, kol masė taps visiškai vientisa, nubraukdami nuo sienelių. Jei per tiršta, įpilkite daugiau skysčio.",
    "Nulupkite morkas ir kartu su agurku supjaustykite lazdelėmis.",
    "Humusą paskleiskite lėkštėje, apšlakstykite aliejumi ir pabarstykite paprika. Patiekite su daržovėmis ir duona."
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
   "steps": [
    "Bring a large pot of salted water to the boil.",
    "Add the frozen dumplings straight from the freezer and stir once so they don't stick to the bottom.",
    "When they float to the top, cook for as long as the packet says (usually 3–5 minutes more).",
    "Microwave instead: put the dumplings in a bowl, cover with water, add salt, cover and cook on full 8–10 minutes, stirring halfway.",
    "Drain and serve with sour cream and chopped dill. For extra flavour, fry a little chopped onion and pour it over."
   ],
   "steps_lt": [
    "Dideliame puode užvirinkite pasūdytą vandenį.",
    "Sudėkite šaldytus koldūnus tiesiai iš šaldiklio ir vieną kartą pamaišykite, kad neprikibtų prie dugno.",
    "Kai iškils į paviršių, virkite tiek, kiek nurodyta pakuotėje (dažniausiai dar 3–5 minutes).",
    "Mikrobangų krosnelėje: sudėkite koldūnus į dubenį, užpilkite vandeniu, pasūdykite, uždenkite ir kaitinkite visa galia 8–10 minučių, įpusėjus pamaišykite.",
    "Nukoškite ir patiekite su grietine ir smulkintais krapais. Dėl skonio galite pakepinti truputį svogūno ir užpilti ant viršaus."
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
   ],
   "steps": [
    "Heat the oven to 200 °C. Scrub the potatoes, dry them, prick each one several times with a fork and rub with a little oil and salt.",
    "Bake on the oven rack for 45–60 minutes until the skin is crisp and a knife goes in easily.",
    "Air fryer: 200 °C for 35–40 minutes. Microwave: 5 minutes per potato on full, turn, then 3–5 minutes more until soft.",
    "Meanwhile mix the curd with the sour cream, crushed garlic, most of the chopped dill, salt and pepper.",
    "Cut a cross in the top of each potato, squeeze the sides to open it and fill it with the herby curd. Sprinkle with the remaining dill."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 200 °C. Bulves nušveiskite, nusausinkite, kiekvieną kelis kartus subadykite šakute ir įtrinkite trupučiu aliejaus ir druskos.",
    "Kepkite ant orkaitės grotelių 45–60 minučių, kol lupena taps traški, o peilis lengvai įsmigs.",
    "Karšto oro gruzdintuvėje: 200 °C, 35–40 minučių. Mikrobangų krosnelėje: 5 minutes kiekvienai bulvei visa galia, apverskite, tada dar 3–5 minutes, kol suminkštės.",
    "Tuo metu varškę sumaišykite su grietine, sutraiškytu česnaku, didžiąja dalimi smulkintų krapų, druska ir pipirais.",
    "Kiekvienos bulvės viršuje įpjaukite kryželį, suspauskite šonus, kad atsivertų, ir pripildykite žolelių varške. Pabarstykite likusiais krapais."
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
   ],
   "steps": [
    "Boil the beets whole and unpeeled for 40–60 minutes until tender (microwave: covered with a splash of water, 10–12 minutes, turning once), or use ready-cooked beets.",
    "Cool, peel and dice the beets.",
    "Drain and rinse the beans. Dice the pickles and finely chop the onion.",
    "Mix everything with 1–2 tablespoons of oil, salt and pepper. This is the Lithuanian 'vinegretas'.",
    "Leave 10 minutes for the flavours to mix, then serve with bread."
   ],
   "steps_lt": [
    "Burokėlius virkite sveikus ir nelupę 40–60 minučių, kol suminkštės (mikrobangų krosnelėje: uždengtus su trupučiu vandens 10–12 minučių, vieną kartą apvertę), arba naudokite jau virtus.",
    "Atvėsinkite, nulupkite ir supjaustykite burokėlius kubeliais.",
    "Pupeles nusausinkite ir perplaukite. Agurkus supjaustykite kubeliais, svogūną smulkiai susmulkinkite.",
    "Viską sumaišykite su 1–2 šaukštais aliejaus, druska ir pipirais. Tai lietuviškas „vinegretas“.",
    "Palikite 10 minučių, kad skoniai susijungtų, ir patiekite su duona."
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
   "steps": [
    "Grate the zucchini coarsely, sprinkle with a pinch of salt and leave 10 minutes.",
    "Squeeze the zucchini hard in your hands or a clean tea towel to remove as much water as possible. This is the key to crisp fritters.",
    "Mix the zucchini with the egg, crushed garlic, flour and pepper into a thick batter.",
    "Heat oil in a frying pan over medium heat. Drop in heaped spoonfuls and flatten them slightly.",
    "Fry 3 minutes per side until golden brown. Drain on kitchen paper and serve with sour cream."
   ],
   "steps_lt": [
    "Cukinijas stambiai sutarkuokite, įberkite žiupsnelį druskos ir palikite 10 minučių.",
    "Cukinijas stipriai išspauskite rankomis ar švariu rankšluosčiu, kad pasišalintų kuo daugiau vandens. Tai svarbiausia traškiems blynams.",
    "Cukinijas sumaišykite su kiaušiniu, sutraiškytu česnaku, miltais ir pipirais iki tirštos tešlos.",
    "Keptuvėje ant vidutinės ugnies įkaitinkite aliejų. Dėkite po kaupiną šaukštą tešlos ir šiek tiek suplokite.",
    "Kepkite po 3 minutes iš kiekvienos pusės, kol taps auksiniai. Nusausinkite ant popierinio rankšluosčio ir patiekite su grietine."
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
   ],
   "steps": [
    "Peel the potatoes, cut them into even pieces and boil in salted water for 20 minutes until soft.",
    "Meanwhile grate or very finely chop the onion. Mix the mince with the onion, the egg, salt, pepper and a tablespoon of water or breadcrumbs. Mix with your hands until sticky.",
    "With wet hands, shape into oval patties about 2 cm thick.",
    "Fry in oil over medium heat for 5–6 minutes per side, until browned and cooked through (no pink in the middle). Air fryer instead: 190 °C for 12–15 minutes, turning once.",
    "Drain the potatoes, add the butter and warm milk and mash until smooth. Season with salt.",
    "Serve the patties with the mash and cucumber slices."
   ],
   "tip": "Cover the pan for the last few minutes so thick patties cook through without burning.",
   "steps_lt": [
    "Nulupkite bulves, supjaustykite vienodais gabalais ir virkite pasūdytame vandenyje 20 minučių, kol suminkštės.",
    "Tuo metu svogūną sutarkuokite arba labai smulkiai supjaustykite. Faršą sumaišykite su svogūnu, kiaušiniu, druska, pipirais ir šaukštu vandens ar džiūvėsėlių. Minkykite rankomis, kol masė taps lipni.",
    "Šlapiomis rankomis suformuokite ovalius, apie 2 cm storio kotletus.",
    "Kepkite aliejuje ant vidutinės ugnies po 5–6 minutes iš kiekvienos pusės, kol apskrus ir iškeps (viduryje neturi likti rausvos spalvos). Karšto oro gruzdintuvėje: 190 °C, 12–15 minučių, vieną kartą apvertus.",
    "Nukoškite bulves, įdėkite sviesto, įpilkite šilto pieno ir sutrinkite iki vientisos košės. Pasūdykite.",
    "Kotletus patiekite su bulvių koše ir agurkų griežinėliais."
   ],
   "tip_lt": "Paskutines kelias minutes keptuvę uždenkite: stori kotletai iškeps neapdegę."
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
   "steps": [
    "Peel the potatoes and onion and grate them finely into a bowl.",
    "Tip the grated potato into a sieve and press out the excess liquid. Work quickly so the potato doesn't go grey.",
    "Mix the potato with the egg, flour and a good pinch of salt and pepper.",
    "Heat a generous layer of oil in a frying pan over medium-high heat. Drop in tablespoons of the mixture and flatten them into thin pancakes.",
    "Fry 3–4 minutes per side until deep golden and crisp. Drain on kitchen paper.",
    "Serve hot with sour cream."
   ],
   "tip": "Keep the finished pancakes warm in a low oven (100 °C) while you fry the rest.",
   "steps_lt": [
    "Nulupkite bulves ir svogūną ir smulkiai sutarkuokite į dubenį.",
    "Tarkį sudėkite į sietelį ir išspauskite skystį. Dirbkite greitai, kad bulvės nepapilkėtų.",
    "Bulves sumaišykite su kiaušiniu, miltais ir gera žiupsneliu druskos bei pipirų.",
    "Keptuvėje ant vidutinės–stiprios ugnies įkaitinkite storą sluoksnį aliejaus. Dėkite po šaukštą masės ir suplokite į plonus blynus.",
    "Kepkite po 3–4 minutes iš kiekvienos pusės, kol taps tamsiai auksiniai ir traškūs. Nusausinkite ant popierinio rankšluosčio.",
    "Patiekite karštus su grietine."
   ],
   "tip_lt": "Kol kepate likusius, iškeptus laikykite šiltus orkaitėje (100 °C).",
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
   ],
   "steps": [
    "Heat the oven to 200 °C. Season the chicken thighs with salt, pepper, paprika and a little oil.",
    "Roast skin side up for 35–40 minutes until the skin is crisp and the juices run clear. Air fryer: 190 °C for 22–25 minutes, turning halfway.",
    "Meanwhile rinse the rice and cook it in twice its volume of salted water, covered, on low heat for 15 minutes; leave covered 5 minutes. (Microwave: rice and water in a large covered bowl, 10 minutes on full, then 5 minutes at medium.)",
    "Cook the frozen vegetables 5 minutes in a little water or 4 minutes in the microwave, then drain and season.",
    "Serve the chicken with the rice and vegetables, spooning some of the roasting juices over the rice."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 200 °C. Vištienos šlauneles pagardinkite druska, pipirais, paprika ir trupučiu aliejaus.",
    "Kepkite oda į viršų 35–40 minučių, kol oda taps traški, o sultys skaidrios. Karšto oro gruzdintuvėje: 190 °C, 22–25 minutes, įpusėjus apvertus.",
    "Tuo metu nuplaukite ryžius ir virkite dvigubame kiekyje pasūdyto vandens, uždengę, ant silpnos ugnies 15 minučių; palikite uždengtus 5 minutėms. (Mikrobangų krosnelėje: ryžius ir vandenį dideliame uždengtame dubenyje 10 minučių visa galia, tada 5 minutes vidutine.)",
    "Šaldytas daržoves virkite 5 minutes truputyje vandens arba 4 minutes mikrobangų krosnelėje, nukoškite ir pagardinkite.",
    "Vištieną patiekite su ryžiais ir daržovėmis, ryžius apšlakstykite kepimo sultimis."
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
   ],
   "steps": [
    "Heat the oven to 200 °C. Wash the potatoes and cut them into wedges or chunks. Peel the carrots and cut into thick sticks.",
    "Toss the potatoes and carrots in a baking dish with oil, salt, pepper and crushed garlic.",
    "Season the chicken thighs with salt, pepper and paprika and lay them on top of the vegetables, skin up.",
    "Roast 45–50 minutes until the chicken is golden and the potatoes are soft. Stir the vegetables once halfway.",
    "Air fryer: cook the vegetables at 200 °C for 10 minutes, then add the chicken on top and cook 20–25 minutes more."
   ],
   "tip": "The chicken fat drips onto the potatoes and makes them extra tasty.",
   "steps_lt": [
    "Įkaitinkite orkaitę iki 200 °C. Nuplaukite bulves ir supjaustykite skiltelėmis ar gabalais. Nulupkite morkas ir supjaustykite storomis lazdelėmis.",
    "Kepimo inde bulves ir morkas išmaišykite su aliejumi, druska, pipirais ir sutraiškytu česnaku.",
    "Vištienos šlauneles pagardinkite druska, pipirais ir paprika ir sudėkite ant daržovių oda į viršų.",
    "Kepkite 45–50 minučių, kol vištiena paauksuos, o bulvės suminkštės. Įpusėjus daržoves vieną kartą išmaišykite.",
    "Karšto oro gruzdintuvėje: daržoves kepkite 200 °C temperatūroje 10 minučių, tada ant viršaus sudėkite vištieną ir kepkite dar 20–25 minutes."
   ],
   "tip_lt": "Vištienos riebalai nuvarva ant bulvių – jos būna ypač skanios."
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
   ],
   "steps": [
    "Shred the cabbage thinly. Grate the carrot and chop the onion. Slice the sausages.",
    "Fry the onion and carrot in oil in a large pan or pot for 5 minutes.",
    "Add the cabbage and a splash of water, cover and cook over medium-low heat for 20 minutes, stirring now and then.",
    "Stir in the passata and the sausages and cook uncovered 10–15 minutes more, until the cabbage is soft and sweet.",
    "Season with salt, pepper, a pinch of sugar and a little vinegar to taste. Serve with bread."
   ],
   "steps_lt": [
    "Plonai supjaustykite kopūstą. Sutarkuokite morką ir susmulkinkite svogūną. Supjaustykite dešreles.",
    "Didelėje keptuvėje ar puode aliejuje 5 minutes pakepinkite svogūną ir morką.",
    "Sudėkite kopūstą, įpilkite šlakelį vandens, uždenkite ir troškinkite ant vidutinės–mažos ugnies 20 minučių, retkarčiais pamaišydami.",
    "Įmaišykite pomidorų tyrę ir dešreles ir troškinkite neuždengę dar 10–15 minučių, kol kopūstas suminkštės ir pasidarys saldus.",
    "Pagardinkite druska, pipirais, žiupsneliu cukraus ir pagal skonį trupučiu acto. Patiekite su duona."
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
   ],
   "steps": [
    "Peel the potatoes, cut them into even pieces and boil in salted water for 15–20 minutes until soft.",
    "Cook the sausages: simmer them in water for 5 minutes, or fry them in a little oil for 6–8 minutes until browned. Microwave: pierce them and heat 1–2 minutes.",
    "Drain the potatoes, add the butter and warm milk and mash until smooth. Season with salt.",
    "Serve the sausages with the mash and pickles on the side."
   ],
   "steps_lt": [
    "Nulupkite bulves, supjaustykite vienodais gabalais ir virkite pasūdytame vandenyje 15–20 minučių, kol suminkštės.",
    "Paruoškite dešreles: virkite vandenyje 5 minutes arba kepkite truputyje aliejaus 6–8 minutes, kol apskrus. Mikrobangų krosnelėje: subadykite ir kaitinkite 1–2 minutes.",
    "Nukoškite bulves, įdėkite sviesto, įpilkite šilto pieno ir sutrinkite iki vientisos košės. Pasūdykite.",
    "Dešreles patiekite su bulvių koše ir marinuotais agurkais."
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
   ],
   "steps": [
    "Finely chop the onion and garlic.",
    "Heat oil in a large pan, fry the onion 4 minutes, then add the mince. Break it up with a spoon and fry over high heat for 5–6 minutes until browned all over.",
    "Add the garlic for 1 minute, then the passata, salt, pepper and dried herbs (oregano, basil) if you have them.",
    "Simmer the sauce, partly covered, for 15 minutes, stirring now and then. Add a splash of water if it gets too thick.",
    "Meanwhile cook the pasta in plenty of salted water as the packet says. Drain, keeping a splash of the cooking water.",
    "Mix the pasta with the sauce and serve with grated cheese."
   ],
   "steps_lt": [
    "Smulkiai susmulkinkite svogūną ir česnaką.",
    "Didelėje keptuvėje įkaitinkite aliejų, 4 minutes pakepinkite svogūną, tada sudėkite faršą. Šaukštu jį sutrupinkite ir kepkite ant stiprios ugnies 5–6 minutes, kol visas apskrus.",
    "1 minutei sudėkite česnaką, tada supilkite pomidorų tyrę, įberkite druskos, pipirų ir, jei turite, džiovintų žolelių (raudonėlio, baziliko).",
    "Troškinkite padažą pridengę 15 minučių, retkarčiais pamaišydami. Jei per tirštas, įpilkite šlakelį vandens.",
    "Tuo metu išvirkite makaronus gausiame pasūdytame vandenyje, kaip nurodyta pakuotėje. Nukoškite, pasilikę šlakelį virimo vandens.",
    "Makaronus sumaišykite su padažu ir patiekite su tarkuotu sūriu."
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
   ],
   "steps": [
    "Heat the oven to 180 °C and grease a baking dish.",
    "Dice the bacon and onion and fry them together for 6–8 minutes until the bacon is crisp. Heat the milk.",
    "Peel the potatoes and grate them finely. Pour the hot milk over the grated potato straight away; this stops it turning grey.",
    "Mix in the egg, the bacon and onion with their fat, and plenty of salt and pepper.",
    "Pour into the baking dish (about 5 cm deep) and bake 60–75 minutes until the top is dark golden and crisp, and the middle is set.",
    "Air fryer: in a small dish at 170 °C for about 45–50 minutes. Let it rest 10 minutes, then cut into squares and serve with sour cream."
   ],
   "tip": "A deep golden crust is the best part; don't take it out too early.",
   "steps_lt": [
    "Įkaitinkite orkaitę iki 180 °C ir riebalais ištepkite kepimo indą.",
    "Šoninę ir svogūną supjaustykite kubeliais ir kepkite kartu 6–8 minutes, kol šoninė taps traški. Pašildykite pieną.",
    "Nulupkite bulves ir smulkiai sutarkuokite. Iškart užpilkite tarkį karštu pienu – tada jis nepapilkės.",
    "Įmaišykite kiaušinį, šoninę su svogūnu ir jų riebalais, gausiai druskos ir pipirų.",
    "Supilkite į kepimo indą (apie 5 cm sluoksniu) ir kepkite 60–75 minutes, kol viršus taps tamsiai auksinis ir traškus, o vidurys sustings.",
    "Karšto oro gruzdintuvėje: mažame inde 170 °C temperatūroje apie 45–50 minučių. Palikite 10 minučių pailsėti, supjaustykite kvadratėliais ir patiekite su grietine."
   ],
   "tip_lt": "Tamsiai auksinė plutelė – skaniausia dalis, tad neištraukite per anksti."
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
   ],
   "steps": [
    "Rinse the buckwheat and cook it in twice its volume of salted water, covered, on low heat for 15 minutes; leave covered 5 minutes.",
    "Meanwhile cut the chicken into strips or cubes and season with salt and pepper. Chop the onion and grate the carrot.",
    "Fry the chicken in oil over medium-high heat for 5–6 minutes until browned and cooked through. Take it out of the pan.",
    "Fry the onion and carrot in the same pan for 5 minutes, then return the chicken, add the sour cream and a splash of water and simmer 2 minutes to make a sauce.",
    "Serve with the buckwheat and sliced cucumber."
   ],
   "steps_lt": [
    "Nuplaukite grikius ir virkite dvigubame kiekyje pasūdyto vandens, uždengę, ant silpnos ugnies 15 minučių; palikite 5 minutėms.",
    "Tuo metu vištieną supjaustykite juostelėmis ar kubeliais, pagardinkite druska ir pipirais. Susmulkinkite svogūną, sutarkuokite morką.",
    "Vištieną kepkite aliejuje ant vidutinės–stiprios ugnies 5–6 minutes, kol apskrus ir iškeps. Išimkite iš keptuvės.",
    "Toje pačioje keptuvėje 5 minutes pakepinkite svogūną ir morką, grąžinkite vištieną, įdėkite grietinės ir šlakelį vandens ir 2 minutes pavirkite, kad gautųsi padažas.",
    "Patiekite su grikiais ir agurkų griežinėliais."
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
   ],
   "steps": [
    "Cook the rice: rinse, then simmer in twice its volume of salted water, covered, for 15 minutes; leave covered 5 minutes.",
    "Cut the chicken into thin strips and season with salt and pepper. Chop the garlic.",
    "Heat a large pan or wok over high heat with a tablespoon of oil. Fry the chicken 4–5 minutes, stirring, until golden. Take it out.",
    "Add the frozen vegetables straight to the hot pan and fry 4–5 minutes, stirring, until hot and slightly charred. Add the garlic for the last minute.",
    "Return the chicken, add soy sauce (or salt) and a splash of water, toss for 1 minute and serve over the rice."
   ],
   "tip": "A very hot pan and small batches keep the vegetables crisp rather than steamed.",
   "steps_lt": [
    "Išvirkite ryžius: nuplaukite ir virkite uždengę dvigubame kiekyje pasūdyto vandens 15 minučių; palikite uždengtus 5 minutėms.",
    "Vištieną supjaustykite plonomis juostelėmis, pagardinkite druska ir pipirais. Susmulkinkite česnaką.",
    "Didelėje keptuvėje ar voke ant stiprios ugnies įkaitinkite šaukštą aliejaus. Vištieną kepkite 4–5 minutes maišydami, kol paauksuos. Išimkite.",
    "Į įkaitusią keptuvę tiesiai sudėkite šaldytas daržoves ir kepkite 4–5 minutes maišydami, kol įkais ir šiek tiek apskrus. Paskutinę minutę sudėkite česnaką.",
    "Grąžinkite vištieną, įpilkite sojų padažo (arba pasūdykite) ir šlakelį vandens, pamaišykite 1 minutę ir patiekite ant ryžių."
   ],
   "tip_lt": "Labai karšta keptuvė ir nedidelės porcijos – daržovės liks traškios, o ne garintos."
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
   ],
   "steps": [
    "Rinse the rice and boil it for 10 minutes; it will finish cooking in the sauce. Drain.",
    "Shred the cabbage, chop the onion and grate the carrot.",
    "Fry the mince in oil in a large pot for 5 minutes, breaking it up. Add the onion and carrot and fry 5 minutes more.",
    "Add the cabbage and rice, the passata and about 150 ml of water per portion. Season with salt and pepper.",
    "Cover and simmer over low heat for 25–30 minutes, stirring occasionally, until the cabbage is soft.",
    "Serve with sour cream."
   ],
   "tip": "All the flavour of cabbage rolls without rolling anything.",
   "steps_lt": [
    "Nuplaukite ryžius ir virkite 10 minučių; padaže jie išvirs iki galo. Nukoškite.",
    "Supjaustykite kopūstą, susmulkinkite svogūną, sutarkuokite morką.",
    "Dideliame puode aliejuje 5 minutes kepkite faršą jį trupindami. Sudėkite svogūną ir morką ir kepkite dar 5 minutes.",
    "Sudėkite kopūstą ir ryžius, supilkite pomidorų tyrę ir apie 150 ml vandens porcijai. Pagardinkite druska ir pipirais.",
    "Uždenkite ir troškinkite ant silpnos ugnies 25–30 minučių, retkarčiais pamaišydami, kol kopūstas suminkštės.",
    "Patiekite su grietine."
   ],
   "tip_lt": "Visas balandėlių skonis – nieko nevyniojant."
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
   ],
   "steps": [
    "Heat the oven to 190 °C. Boil the rice for 10 minutes and drain.",
    "Cut the tops off the peppers and remove the seeds. Keep the tops.",
    "Mix the mince with the rice, half the passata, salt, pepper and any dried herbs you have.",
    "Fill the peppers with the mixture, stand them upright in a baking dish and put the tops back on.",
    "Mix the rest of the passata with a little water and pour it around the peppers. Cover with foil and bake 40 minutes.",
    "Remove the foil, sprinkle cheese into the tops and bake 10 minutes more. Air fryer: 180 °C for 25–30 minutes, adding the cheese for the last 5."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 190 °C. Ryžius virkite 10 minučių ir nukoškite.",
    "Paprikoms nupjaukite viršūnes ir išimkite sėklas. Viršūnes pasilikite.",
    "Faršą sumaišykite su ryžiais, puse pomidorų tyrės, druska, pipirais ir turimomis džiovintomis žolelėmis.",
    "Paprikas prikimškite mase, sustatykite stačias į kepimo indą ir uždenkite viršūnėmis.",
    "Likusią pomidorų tyrę sumaišykite su trupučiu vandens ir supilkite aplink paprikas. Uždenkite folija ir kepkite 40 minučių.",
    "Nuimkite foliją, į paprikų viršų įberkite sūrio ir kepkite dar 10 minučių. Karšto oro gruzdintuvėje: 180 °C, 25–30 minučių, sūrį įberkite paskutinėms 5."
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
   ],
   "steps": [
    "Take the pork out of the fridge 30 minutes ahead. Heat the oven to 190 °C.",
    "Rub the pork with salt, pepper, crushed garlic or dried herbs and a little oil.",
    "Cut the potatoes and carrots into chunks and the onion into wedges. Toss with oil and salt in a roasting dish and put the pork on top.",
    "Roast 60–70 minutes, turning the vegetables once, until the pork is cooked through (the juices run clear when pierced). Air fryer: slices of pork neck at 190 °C for 20–25 minutes, with the vegetables cooked first for 10 minutes.",
    "Rest the meat 10 minutes before slicing, and serve with the vegetables and roasting juices."
   ],
   "steps_lt": [
    "Kiaulieną išimkite iš šaldytuvo 30 minučių anksčiau. Įkaitinkite orkaitę iki 190 °C.",
    "Mėsą įtrinkite druska, pipirais, sutraiškytu česnaku ar džiovintomis žolelėmis ir trupučiu aliejaus.",
    "Bulves ir morkas supjaustykite gabalais, svogūną – skiltelėmis. Kepimo inde išmaišykite su aliejumi ir druska, ant viršaus padėkite mėsą.",
    "Kepkite 60–70 minučių, vieną kartą apvertę daržoves, kol kiauliena iškeps (įdūrus sultys skaidrios). Karšto oro gruzdintuvėje: sprandinės griežinius 190 °C temperatūroje 20–25 minutes, daržoves pirma kepus 10 minučių.",
    "Prieš pjaustydami leiskite mėsai 10 minučių pailsėti; patiekite su daržovėmis ir kepimo sultimis."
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
   ],
   "steps": [
    "Boil the potatoes in salted water for 20 minutes (or microwave covered, 8–10 minutes).",
    "Pat the fish dry with kitchen paper, season with salt and pepper and coat lightly in flour, shaking off the excess.",
    "Heat oil in a frying pan over medium-high heat and fry the fish 3–4 minutes per side until golden and it flakes easily. Oven: 200 °C for 15–18 minutes on oiled paper. Air fryer: 190 °C for 10–12 minutes.",
    "Slice the cucumber and mix with the sour cream, salt and dill if you have some.",
    "Serve the fish with the potatoes and cucumber salad."
   ],
   "tip": "If the fish is frozen, thaw it in the fridge overnight and dry it well before frying.",
   "steps_lt": [
    "Bulves išvirkite pasūdytame vandenyje per 20 minučių (arba mikrobangų krosnelėje uždengtas, 8–10 minučių).",
    "Žuvį nusausinkite popieriniu rankšluosčiu, pagardinkite druska ir pipirais ir lengvai apvoliokite miltuose, nukratydami perteklių.",
    "Keptuvėje ant vidutinės–stiprios ugnies įkaitinkite aliejų ir kepkite žuvį po 3–4 minutes iš kiekvienos pusės, kol paauksuos ir lengvai skils. Orkaitėje: 200 °C, 15–18 minučių ant aliejumi patepto popieriaus. Karšto oro gruzdintuvėje: 190 °C, 10–12 minučių.",
    "Agurką supjaustykite ir sumaišykite su grietine, druska ir, jei turite, krapais.",
    "Žuvį patiekite su bulvėmis ir agurkų salotomis."
   ],
   "tip_lt": "Jei žuvis šaldyta, atitirpinkite ją šaldytuve per naktį ir prieš kepdami gerai nusausinkite."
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
   ],
   "steps": [
    "Peel and dice the potatoes and chop the onion. Drain the beans.",
    "Fry the onion in oil in a large pot for 4 minutes.",
    "Add the potatoes, passata and about 200 ml of water per portion. Cover and simmer 15 minutes.",
    "Add the frozen vegetables and beans and cook 10 minutes more until everything is tender.",
    "Season with salt, pepper, paprika or dried herbs."
   ],
   "steps_lt": [
    "Nulupkite ir supjaustykite kubeliais bulves, susmulkinkite svogūną. Nusausinkite pupeles.",
    "Dideliame puode aliejuje 4 minutes pakepinkite svogūną.",
    "Sudėkite bulves, pomidorų tyrę ir apie 200 ml vandens porcijai. Uždenkite ir troškinkite 15 minučių.",
    "Sudėkite šaldytas daržoves ir pupeles ir troškinkite dar 10 minučių, kol viskas suminkštės.",
    "Pagardinkite druska, pipirais, paprika ar džiovintomis žolelėmis."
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
   ],
   "steps": [
    "Cook the rice (rinse, simmer in twice its volume of salted water, covered, 15 minutes; rest 5).",
    "Chop the onion and garlic and fry in oil for 5 minutes. Add a teaspoon of curry powder or paprika if you have it and fry 30 seconds.",
    "Add the drained chickpeas, passata and a splash of water and simmer 10 minutes.",
    "Add the frozen vegetables and cook 5 minutes more.",
    "Season with salt and serve over the rice."
   ],
   "steps_lt": [
    "Išvirkite ryžius (nuplaukite, virkite uždengę dvigubame kiekyje pasūdyto vandens 15 minučių; palikite 5).",
    "Susmulkinkite svogūną ir česnaką ir pakepinkite aliejuje 5 minutes. Jei turite, įberkite arbatinį šaukštelį kario ar paprikos ir pakepinkite 30 sekundžių.",
    "Sudėkite nusausintus avinžirnius, pomidorų tyrę ir šlakelį vandens ir troškinkite 10 minučių.",
    "Sudėkite šaldytas daržoves ir troškinkite dar 5 minutes.",
    "Pasūdykite ir patiekite ant ryžių."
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
   ],
   "steps": [
    "Cook the rice (rinse, simmer covered in twice its volume of salted water for 15 minutes; rest 5).",
    "Press the tofu between kitchen paper to dry it, then cut into cubes.",
    "Fry the tofu in a tablespoon of oil over medium-high heat for 8–10 minutes, turning, until golden on several sides. Take it out.",
    "Fry the frozen vegetables and chopped garlic in the same pan for 5 minutes.",
    "Return the tofu, add soy sauce or salt, toss and serve with the rice."
   ],
   "tip": "Leave the tofu alone in the pan for a few minutes before turning; it browns better.",
   "steps_lt": [
    "Išvirkite ryžius (nuplaukite, virkite uždengę dvigubame kiekyje pasūdyto vandens 15 minučių; palikite 5).",
    "Tofu prispauskite tarp popierinių rankšluosčių, kad nusausėtų, ir supjaustykite kubeliais.",
    "Tofu kepkite šaukšte aliejaus ant vidutinės–stiprios ugnies 8–10 minučių vartydami, kol keliose pusėse paauksuos. Išimkite.",
    "Toje pačioje keptuvėje 5 minutes pakepinkite šaldytas daržoves ir susmulkintą česnaką.",
    "Grąžinkite tofu, įpilkite sojų padažo arba pasūdykite, pamaišykite ir patiekite su ryžiais."
   ],
   "tip_lt": "Prieš apversdami palikite tofu keptuvėje kelias minutes ramybėje – geriau apskrus."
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
   ],
   "steps": [
    "Cook the buckwheat in twice its volume of salted water, covered, on low heat for 15 minutes; rest 5.",
    "Slice the mushrooms, chop the onion and grate the carrot. Drain the beans.",
    "Fry the onion and carrot in oil for 4 minutes, add the mushrooms and fry 8 minutes over medium-high heat until browned.",
    "Add the beans and a splash of water, season with salt and pepper and heat through.",
    "Mix in the buckwheat, or serve it alongside."
   ],
   "steps_lt": [
    "Grikius virkite dvigubame kiekyje pasūdyto vandens, uždengę, ant silpnos ugnies 15 minučių; palikite 5.",
    "Supjaustykite grybus, susmulkinkite svogūną, sutarkuokite morką. Nusausinkite pupeles.",
    "Aliejuje 4 minutes pakepinkite svogūną ir morką, sudėkite grybus ir kepkite 8 minutes ant vidutinės–stiprios ugnies, kol apskrus.",
    "Sudėkite pupeles ir šlakelį vandens, pagardinkite druska ir pipirais ir pašildykite.",
    "Įmaišykite grikius arba patiekite juos šalia."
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
   ],
   "steps": [
    "Rinse the pearl barley. Chop the onion, grate the carrot and slice the mushrooms.",
    "Fry the onion and carrot in oil for 4 minutes, then add the mushrooms and fry 6 minutes.",
    "Add the barley and stir for 1 minute, then pour in about 300 ml of hot water (or stock) per portion.",
    "Simmer gently, uncovered, for 35–40 minutes, stirring now and then and adding water if it gets dry, until the barley is tender and creamy.",
    "Season with salt and pepper, stir in most of the grated cheese and serve with the rest on top."
   ],
   "steps_lt": [
    "Nuplaukite perlines kruopas. Susmulkinkite svogūną, sutarkuokite morką, supjaustykite grybus.",
    "Aliejuje 4 minutes pakepinkite svogūną ir morką, tada sudėkite grybus ir kepkite 6 minutes.",
    "Suberkite kruopas ir 1 minutę pamaišykite, tada įpilkite apie 300 ml karšto vandens (ar sultinio) porcijai.",
    "Virkite ant silpnos ugnies neuždengę 35–40 minučių, retkarčiais pamaišydami ir, jei išdžiūsta, įpildami vandens, kol kruopos suminkštės ir taps kreminės.",
    "Pagardinkite druska ir pipirais, įmaišykite didžiąją dalį tarkuoto sūrio, o likusį užberkite ant viršaus."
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
   ],
   "steps": [
    "Cook the pasta in plenty of salted water as the packet says.",
    "Meanwhile cut the zucchini into half-moons or grate it, and chop the garlic.",
    "Fry the zucchini in oil over medium-high heat for 5–6 minutes until soft and a little golden. Add the garlic for the last minute.",
    "Stir in the sour cream and a splash of the pasta water to make a sauce. Season with salt and pepper.",
    "Add the drained pasta and most of the cheese, toss and serve with the rest of the cheese on top."
   ],
   "steps_lt": [
    "Išvirkite makaronus gausiame pasūdytame vandenyje, kaip nurodyta pakuotėje.",
    "Tuo metu cukiniją supjaustykite pusmėnuliais arba sutarkuokite, česnaką susmulkinkite.",
    "Cukiniją kepkite aliejuje ant vidutinės–stiprios ugnies 5–6 minutes, kol suminkštės ir šiek tiek paauksuos. Paskutinę minutę sudėkite česnaką.",
    "Įmaišykite grietinę ir šlakelį makaronų vandens, kad gautųsi padažas. Pagardinkite druska ir pipirais.",
    "Sudėkite nukoštus makaronus ir didžiąją dalį sūrio, išmaišykite ir patiekite su likusiu sūriu ant viršaus."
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
   "steps": [
    "Drain the beans and corn. Dice the pepper and grate the cheese.",
    "Mash the beans lightly with a fork and season with salt, pepper and paprika.",
    "Spread the beans over half of each tortilla, add pepper, corn and cheese, and fold the tortilla in half.",
    "Cook in a dry frying pan over medium heat for 2–3 minutes per side until crisp and the cheese has melted. Oven: 200 °C for 8–10 minutes. Air fryer: 180 °C for 6–8 minutes.",
    "Cut into wedges and serve with sour cream or salsa if you have it."
   ],
   "steps_lt": [
    "Nusausinkite pupeles ir kukurūzus. Papriką supjaustykite kubeliais, sūrį sutarkuokite.",
    "Pupeles lengvai sutrinkite šakute ir pagardinkite druska, pipirais ir paprika.",
    "Pupelių mase užtepkite pusę kiekvienos tortilijos, sudėkite papriką, kukurūzus ir sūrį ir perlenkite tortiliją pusiau.",
    "Kepkite sausoje keptuvėje ant vidutinės ugnies po 2–3 minutes iš kiekvienos pusės, kol taps traški, o sūris išsilydys. Orkaitėje: 200 °C, 8–10 minučių. Karšto oro gruzdintuvėje: 180 °C, 6–8 minutes.",
    "Supjaustykite trikampiais ir patiekite su grietine ar, jei turite, salsa."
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
   "steps": [
    "Peel the potatoes and cut them into thin slices or small cubes. Chop the onion.",
    "Fry the potatoes in a generous layer of oil over medium heat for 15 minutes, turning occasionally, until golden and soft. Add the onion for the last 5 minutes and season with salt.",
    "Push the potatoes to one side and fry the eggs in the same pan for 3–4 minutes.",
    "Meanwhile chop the tomato and cucumber into a simple salad with salt and oil.",
    "Serve the potatoes and eggs with the salad."
   ],
   "steps_lt": [
    "Nulupkite bulves ir supjaustykite plonais griežinėliais ar mažais kubeliais. Susmulkinkite svogūną.",
    "Bulves kepkite storame aliejaus sluoksnyje ant vidutinės ugnies 15 minučių, retkarčiais vartydami, kol taps auksinės ir minkštos. Paskutinėms 5 minutėms sudėkite svogūną ir pasūdykite.",
    "Pastumkite bulves į šoną ir toje pačioje keptuvėje 3–4 minutes kepkite kiaušinius.",
    "Tuo metu pomidorą ir agurką supjaustykite paprastoms salotoms su druska ir aliejumi.",
    "Bulves ir kiaušinius patiekite su salotomis."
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
   ],
   "steps": [
    "Rinse the lentils and the rice separately.",
    "Boil the lentils in plenty of water for 10 minutes, then add the rice, salt and enough water to cover by 2 cm. Cover and cook on low heat for 15–20 minutes until both are tender and the water is absorbed.",
    "Meanwhile slice the onions into thin half-rings and grate the carrot.",
    "Fry the onions in plenty of oil over medium heat for 15 minutes, stirring often, until deep golden brown and sweet. Add the carrot for the last 5 minutes.",
    "Spoon the rice and lentils onto plates, pile the fried onion on top and serve with sour cream."
   ],
   "tip": "The slow-fried onions are what make this dish; don't rush them.",
   "steps_lt": [
    "Lęšius ir ryžius nuplaukite atskirai.",
    "Lęšius virkite gausiame vandenyje 10 minučių, tada suberkite ryžius, pasūdykite ir įpilkite vandens, kad apsemtų 2 cm. Uždenkite ir virkite ant silpnos ugnies 15–20 minučių, kol abu suminkštės, o vanduo susigers.",
    "Tuo metu svogūnus supjaustykite plonais pusžiedžiais, morką sutarkuokite.",
    "Svogūnus kepkite gausiame aliejuje ant vidutinės ugnies 15 minučių, dažnai maišydami, kol taps tamsiai auksiniai ir saldūs. Paskutinėms 5 minutėms sudėkite morką.",
    "Ryžius su lęšiais sudėkite į lėkštes, ant viršaus užkraukite keptų svogūnų ir patiekite su grietine."
   ],
   "tip_lt": "Lėtai kepti svogūnai – šio patiekalo esmė; neskubėkite."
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
   "eq": [],
   "steps": [
    "Wash the apple and eat whole, or core and slice it."
   ],
   "steps_lt": [
    "Nuplaukite obuolį ir valgykite sveiką arba išpjovę sėklalizdį supjaustykite skiltelėmis."
   ]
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
   "eq": [],
   "steps": [
    "Peel and enjoy."
   ],
   "steps_lt": [
    "Nulupkite ir mėgaukitės."
   ]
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
   "eq": [],
   "steps": [
    "Peel the orange and separate the segments."
   ],
   "steps_lt": [
    "Nulupkite apelsiną ir išskirstykite skilteles."
   ]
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
   "eq": [],
   "steps": [
    "Take it straight from the fridge; it's best cold."
   ],
   "steps_lt": [
    "Imkite tiesiai iš šaldytuvo – skaniausias šaltas."
   ]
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
   "eq": [],
   "steps": [
    "Spoon the yogurt into a bowl and drizzle with honey."
   ],
   "steps_lt": [
    "Sudėkite jogurtą į dubenėlį ir apšlakstykite medumi."
   ]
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
   "eq": [],
   "steps": [
    "Mash the curd with a fork and stir in or top with jam."
   ],
   "steps_lt": [
    "Sutrinkite varškę šakute ir įmaišykite uogienės arba uždėkite ant viršaus."
   ]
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
   "eq": [],
   "steps": [
    "Pour a glass of cold kefir. Stir in a teaspoon of sugar or jam if you like."
   ],
   "steps_lt": [
    "Įsipilkite stiklinę šalto kefyro. Jei norite, įmaišykite arbatinį šaukštelį cukraus ar uogienės."
   ]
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
   "eq": [],
   "steps": [
    "Peel the carrot and cut it into sticks about the size of a finger."
   ],
   "tip": "Keep a box of cut carrot sticks in water in the fridge for quick snacks; they stay crisp for 3 days.",
   "steps_lt": [
    "Nulupkite morką ir supjaustykite maždaug piršto dydžio lazdelėmis."
   ],
   "tip_lt": "Laikykite dėžutę supjaustytų morkų lazdelių vandenyje šaldytuve – greitiems užkandžiams; jos išlieka traškios 3 dienas."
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
   "eq": [],
   "steps": [
    "Slice the cucumber and tomato, sprinkle with salt and chopped dill."
   ],
   "steps_lt": [
    "Supjaustykite agurką ir pomidorą, pabarstykite druska ir smulkintais krapais."
   ]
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
   "eq": [],
   "steps": [
    "Mix the walnuts and raisins in a small bowl or a bag to take with you."
   ],
   "steps_lt": [
    "Sumaišykite riešutus ir razinas dubenėlyje arba maišelyje pasiimti su savimi."
   ]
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
   "eq": [],
   "steps": [
    "Toast the seeds 2–3 minutes in a dry pan for extra flavour, or eat as they are."
   ],
   "steps_lt": [
    "Dėl skonio 2–3 minutes paskrudinkite sėklas sausoje keptuvėje arba valgykite tokias, kokios yra."
   ]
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
   ],
   "steps": [
    "Put the egg in cold water, bring to the boil and simmer 9–10 minutes.",
    "Cool in cold water, peel and sprinkle with salt."
   ],
   "steps_lt": [
    "Įdėkite kiaušinį į šaltą vandenį, užvirinkite ir virkite ant silpnos ugnies 9–10 minučių.",
    "Atvėsinkite šaltame vandenyje, nulupkite ir pasūdykite."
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
   "eq": [],
   "steps": [
    "Top the crispbread with slices of cheese."
   ],
   "steps_lt": [
    "Ant trapučio sudėkite sūrio riekelių."
   ]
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
   ],
   "steps": [
    "Put the kefir, frozen berries and banana in the blender.",
    "Blend 45 seconds until smooth, adding a splash of water if too thick. Drink right away."
   ],
   "steps_lt": [
    "Į trintuvą sudėkite kefyrą, šaldytas uogas ir bananą.",
    "Trinkite 45 sekundes, kol masė taps vientisa; jei per tiršta, įpilkite šlakelį vandens. Iškart gerkite."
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
   ],
   "steps": [
    "Core the apple, leaving the bottom intact, and place it in a small dish.",
    "Fill the hole with chopped walnuts and honey.",
    "Bake at 180 °C for 20–25 minutes, or air-fry at 180 °C for 12–15 minutes, or microwave covered for 3–4 minutes, until soft."
   ],
   "steps_lt": [
    "Obuoliui išpjaukite sėklalizdį, palikdami dugną, ir įdėkite į nedidelį indą.",
    "Ertmę pripildykite smulkintų graikinių riešutų ir medaus.",
    "Kepkite 180 °C orkaitėje 20–25 minutes, karšto oro gruzdintuvėje 180 °C 12–15 minučių arba uždengtą mikrobangų krosnelėje 3–4 minutes, kol suminkštės."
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
   ],
   "steps": [
    "Blend the drained chickpeas with garlic, a little oil, lemon or vinegar, salt and 2–3 tablespoons of the can liquid until smooth.",
    "Serve with peeled carrot sticks."
   ],
   "tip": "Extra hummus keeps 4 days in the fridge.",
   "steps_lt": [
    "Nusausintus avinžirnius sutrinkite su česnaku, trupučiu aliejaus, citrinos sultimis ar actu, druska ir 2–3 šaukštais skysčio iš skardinės iki vientisos masės.",
    "Patiekite su nuluptomis morkų lazdelėmis."
   ],
   "tip_lt": "Humuso likučiai šaldytuve laikosi 4 dienas."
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
   ],
   "steps": [
    "Bring water to the boil in a small pot (about 250 ml per portion) with a pinch of salt.",
    "Stir in the oats, turn the heat to low and cook 5 minutes, stirring often, until thick and creamy.",
    "Microwave instead: mix oats and cold water in a large bowl, cook 2 minutes, stir, then 1 more minute.",
    "Meanwhile slice the banana and roughly chop the walnuts (toast them 2 minutes in a dry pan for more flavour).",
    "Let the porridge stand 1 minute, then top with banana and walnuts. Mash half the banana into the porridge if you want it sweeter without sugar."
   ],
   "steps_lt": [
    "Nedideliame puode užvirinkite vandenį (apie 250 ml porcijai) su žiupsneliu druskos.",
    "Suberkite dribsnius, sumažinkite ugnį ir virkite 5 minutes dažnai maišydami, kol košė taps tiršta ir kreminė.",
    "Mikrobangų krosnelėje: dribsnius ir šaltą vandenį sumaišykite dideliame dubenyje, kaitinkite 2 minutes, pamaišykite ir dar 1 minutę.",
    "Tuo metu supjaustykite bananą ir stambiai susmulkinkite riešutus (dėl skonio 2 minutes paskrudinkite juos sausoje keptuvėje).",
    "Palikite košę 1 minutei, tada ant viršaus sudėkite banano ir riešutų. Jei norite saldesnės be cukraus, pusę banano sutrinkite į košę."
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
   ],
   "steps": [
    "Rinse the buckwheat in a sieve under cold water.",
    "Put it in a pot with twice its volume of water and a pinch of salt, bring to the boil, cover and cook on the lowest heat for 12–15 minutes until the water is absorbed.",
    "Microwave instead: buckwheat and water in a large covered bowl, 5 minutes on full, stir, then 5–6 minutes at medium power; leave covered 5 minutes.",
    "Meanwhile rinse the raisins in warm water. Grate or finely dice the apple.",
    "Stir the apple and raisins into the hot buckwheat, cover and leave 2–3 minutes so the apple warms through. Add a pinch of cinnamon if you have it."
   ],
   "steps_lt": [
    "Grikius nuplaukite sietelyje po šaltu vandeniu.",
    "Suberkite į puodą, užpilkite dvigubai didesniu kiekiu vandens, įberkite žiupsnelį druskos, užvirinkite, uždenkite ir virkite ant mažiausios ugnies 12–15 minučių, kol susigers vanduo.",
    "Mikrobangų krosnelėje: grikius ir vandenį dideliame uždengtame dubenyje kaitinkite 5 minutes visa galia, pamaišykite, tada 5–6 minutes vidutine galia; palikite uždengtus 5 minutėms.",
    "Tuo metu nuplaukite razinas šiltame vandenyje. Obuolį sutarkuokite arba smulkiai supjaustykite.",
    "Obuolį ir razinas įmaišykite į karštus grikius, uždenkite ir palikite 2–3 minutėms, kad obuolys sušiltų. Jei turite, įberkite žiupsnelį cinamono."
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
   ],
   "steps": [
    "Rinse the rice in a sieve. Put it in a pot with about four times its volume of water and a pinch of salt.",
    "Bring to the boil, then simmer gently, uncovered, for 20 minutes, stirring now and then (more often near the end) until the rice is very soft and the porridge is thick.",
    "Thaw the berries meanwhile (10 minutes on the counter or 30 seconds in the microwave).",
    "Stir in the jam, spoon into bowls and top with the berries and their juice."
   ],
   "tip": "Round (pudding or risotto) rice makes the creamiest porridge.",
   "steps_lt": [
    "Nuplaukite ryžius sietelyje. Suberkite į puodą, užpilkite maždaug keturis kartus didesniu kiekiu vandens ir įberkite žiupsnelį druskos.",
    "Užvirinkite ir virkite ant silpnos ugnies neuždengę 20 minučių, retkarčiais (pabaigoje dažniau) pamaišydami, kol ryžiai labai suminkštės, o košė sutirštės.",
    "Tuo metu atitirpinkite uogas (10 minučių ant stalo arba 30 sekundžių mikrobangų krosnelėje).",
    "Įmaišykite uogienę, sudėkite košę į dubenėlius ir ant viršaus užberkite uogų su sultimis."
   ],
   "tip_lt": "Kreminiausia košė gaunasi iš apvalių (desertinių ar rizoto) ryžių."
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
   ],
   "steps": [
    "Pat the tofu dry with kitchen paper. Finely chop the onion and dice the tomato.",
    "Heat a little oil in a frying pan over medium heat and fry the onion for 3–4 minutes until soft.",
    "Crumble the tofu into the pan with your fingers into egg-sized pieces. Season with salt, pepper and a pinch of turmeric (for colour) or paprika.",
    "Fry 4–5 minutes, stirring now and then, until the tofu is hot and slightly golden. Add the tomato and cook 1–2 minutes more.",
    "Toast the bread and serve the scramble on top."
   ],
   "steps_lt": [
    "Tofu nusausinkite popieriniu rankšluosčiu. Smulkiai supjaustykite svogūną, pomidorą – kubeliais.",
    "Keptuvėje ant vidutinės ugnies įkaitinkite truputį aliejaus ir pakepinkite svogūną 3–4 minutes, kol suminkštės.",
    "Pirštais sutrupinkite tofu į keptuvę kiaušinienės dydžio gabalėliais. Pagardinkite druska, pipirais ir žiupsneliu ciberžolės (spalvai) arba paprikos.",
    "Kepkite 4–5 minutes, retkarčiais pamaišydami, kol tofu įkais ir šiek tiek paauksuos. Sudėkite pomidorą ir kepkite dar 1–2 minutes.",
    "Paskrudinkite duoną ir ant jos sudėkite tofu plakinį."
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
   "steps": [
    "Wash the potatoes well (peeling is optional) and cut into 1–1.5 cm cubes. Peel and chop the onion.",
    "Heat 2 tablespoons of oil in a large frying pan over medium heat. Add the potatoes in one layer, season with salt and cover with a lid.",
    "Cook 10 minutes, turning once, then remove the lid, add the onion and fry 8–10 minutes more, turning every few minutes, until the potatoes are golden and soft inside.",
    "Air fryer instead: toss potatoes and onion with 1 tablespoon oil and salt, cook at 200 °C for 18–20 minutes, shaking twice.",
    "Fry an egg per portion in a little oil in the same pan (or a separate one), 3–4 minutes, and serve on top of the potatoes."
   ],
   "tip": "Using yesterday's boiled potatoes cuts the cooking time to about 10 minutes.",
   "steps_lt": [
    "Bulves gerai nuplaukite (lupti nebūtina) ir supjaustykite 1–1,5 cm kubeliais. Nulupkite ir supjaustykite svogūną.",
    "Didelėje keptuvėje ant vidutinės ugnies įkaitinkite 2 šaukštus aliejaus. Sudėkite bulves vienu sluoksniu, pasūdykite ir uždenkite dangčiu.",
    "Kepkite 10 minučių, vieną kartą apverskite, tada nuimkite dangtį, sudėkite svogūną ir kepkite dar 8–10 minučių, kas kelias minutes vartydami, kol bulvės taps auksinės, o viduje minkštos.",
    "Karšto oro gruzdintuvėje: bulves ir svogūną išmaišykite su 1 šaukštu aliejaus ir druska, kepkite 200 °C temperatūroje 18–20 minučių, du kartus pakratydami.",
    "Toje pačioje (ar kitoje) keptuvėje truputyje aliejaus 3–4 minutes iškepkite po kiaušinį porcijai ir patiekite ant bulvių."
   ],
   "tip_lt": "Naudojant vakarykštes virtas bulves, kepimo laikas sutrumpėja iki maždaug 10 minučių.",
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
   "eq": [],
   "steps": [
    "Wash the apple; core and dice it. Peel and slice the banana. Peel the orange, separate the segments and cut each in half.",
    "Toast the sunflower seeds in a dry pan for 2–3 minutes, stirring, until they smell nutty (optional, but tastier).",
    "Mix the fruit in a bowl; the orange juice keeps the apple and banana from browning.",
    "Sprinkle with the seeds just before eating."
   ],
   "steps_lt": [
    "Nuplaukite obuolį, išpjaukite sėklalizdį ir supjaustykite kubeliais. Nulupkite ir supjaustykite bananą. Nulupkite apelsiną, išskirstykite skilteles ir kiekvieną perpjaukite pusiau.",
    "Saulėgrąžas 2–3 minutes paskrudinkite sausoje keptuvėje maišydami, kol pasklis riešutų kvapas (nebūtina, bet skaniau).",
    "Vaisius sumaišykite dubenyje; apelsinų sultys neleidžia obuoliui ir bananui patamsėti.",
    "Prieš valgydami pabarstykite saulėgrąžomis."
   ]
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
   ],
   "steps": [
    "Put the eggs in a pot, cover with cold water by about 2 cm and bring to the boil.",
    "Once boiling, lower the heat and simmer: 6–7 minutes for a soft, jammy yolk or 9–10 minutes for hard-boiled.",
    "Drain and put the eggs into cold water for 2 minutes; this stops the cooking and makes peeling easier.",
    "Slice the cucumber and tomato, and season with salt and pepper.",
    "Peel the eggs, halve them, season with salt and serve with the vegetables."
   ],
   "steps_lt": [
    "Sudėkite kiaušinius į puodą, užpilkite šaltu vandeniu, kad apsemtų maždaug 2 cm, ir užvirinkite.",
    "Užvirus sumažinkite ugnį ir virkite: 6–7 minutes, jei norite minkšto, tąsaus trynio, arba 9–10 minučių – kietai virtų.",
    "Nupilkite vandenį ir 2 minutėms panardinkite kiaušinius į šaltą vandenį: tai sustabdo virimą ir juos lengviau nulupti.",
    "Supjaustykite agurką ir pomidorą, pagardinkite druska ir pipirais.",
    "Nulupkite kiaušinius, perpjaukite pusiau, pasūdykite ir patiekite su daržovėmis."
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
   ],
   "steps": [
    "Cook the rice: rinse, simmer covered in twice its volume of salted water for 15 minutes; rest 5. (Microwave: large covered bowl, 10 minutes on full, 5 at medium.)",
    "Dice the onion and pepper. Drain the beans and corn.",
    "Fry the onion and pepper in oil for 5 minutes. Add the beans and corn, a teaspoon of paprika and some cumin if you have it, and a splash of water. Heat through for 3–4 minutes. (Microwave: heat everything in a covered bowl for 3–4 minutes.)",
    "Season with salt and pepper and serve over the rice."
   ],
   "steps_lt": [
    "Išvirkite ryžius: nuplaukite, virkite uždengę dvigubame kiekyje pasūdyto vandens 15 minučių; palikite 5. (Mikrobangų krosnelėje: dideliame uždengtame dubenyje 10 minučių visa galia, 5 – vidutine.)",
    "Svogūną ir papriką supjaustykite kubeliais. Nusausinkite pupeles ir kukurūzus.",
    "Svogūną ir papriką pakepinkite aliejuje 5 minutes. Sudėkite pupeles ir kukurūzus, arbatinį šaukštelį paprikos, jei turite – kmynų, įpilkite šlakelį vandens. Pašildykite 3–4 minutes. (Mikrobangų krosnelėje: viską pašildykite uždengtame dubenyje 3–4 minutes.)",
    "Pagardinkite druska ir pipirais ir patiekite ant ryžių."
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
   ],
   "steps": [
    "Boil the potatoes in their skins in salted water for 20 minutes until tender (or microwave covered with a splash of water, 8–10 minutes).",
    "Let them cool until you can handle them, then peel and cut into cubes.",
    "Dice the pickles, finely chop the onion and dill.",
    "Mix with 2 tablespoons of oil, a splash of pickle brine, salt and pepper. Mixing while the potatoes are still warm lets them soak up the dressing."
   ],
   "steps_lt": [
    "Bulves su lupenomis virkite pasūdytame vandenyje 20 minučių, kol suminkštės (arba mikrobangų krosnelėje uždengtas su trupučiu vandens, 8–10 minučių).",
    "Palikite atvėsti, kol galėsite paimti į rankas, tada nulupkite ir supjaustykite kubeliais.",
    "Agurkus supjaustykite kubeliais, svogūną ir krapus smulkiai susmulkinkite.",
    "Sumaišykite su 2 šaukštais aliejaus, šlakeliu agurkų sūrymo, druska ir pipirais. Maišant, kol bulvės dar šiltos, jos geriau sugeria padažą."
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
   "eq": [],
   "steps": [
    "Drain the chickpeas and rinse them under cold water.",
    "Dice the tomato and cucumber and finely chop the onion.",
    "Mix everything in a bowl with 1–2 tablespoons of oil, a squeeze of lemon or a little vinegar, salt and pepper.",
    "Let it stand 5 minutes before eating. It keeps well in a box for lunch the next day."
   ],
   "steps_lt": [
    "Avinžirnius nusausinkite ir perplaukite šaltu vandeniu.",
    "Pomidorą ir agurką supjaustykite kubeliais, svogūną smulkiai susmulkinkite.",
    "Viską sumaišykite dubenyje su 1–2 šaukštais aliejaus, citrinos sultimis ar trupučiu acto, druska ir pipirais.",
    "Prieš valgydami palikite 5 minutėms. Dėžutėje salotos gerai išsilaiko iki kitos dienos pietų."
   ]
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
   ],
   "steps": [
    "Season the chicken breast with salt, pepper and paprika. If it's thick, slice it in half horizontally so it cooks evenly.",
    "Fry in a little oil over medium heat for 5–6 minutes per side, until no pink remains inside.",
    "Oven: 200 °C for 20–25 minutes. Air fryer: 190 °C for 12–15 minutes, turning once.",
    "Let the chicken rest 5 minutes, then slice it.",
    "Chop the cucumber, tomato and pepper, and toss with oil, salt and pepper. Top with the chicken."
   ],
   "steps_lt": [
    "Vištienos krūtinėlę pagardinkite druska, pipirais ir paprika. Jei ji stora, perpjaukite horizontaliai pusiau, kad tolygiai iškeptų.",
    "Kepkite truputyje aliejaus ant vidutinės ugnies po 5–6 minutes iš kiekvienos pusės, kol viduje neliks rausvos spalvos.",
    "Orkaitėje: 200 °C, 20–25 minutes. Karšto oro gruzdintuvėje: 190 °C, 12–15 minučių, vieną kartą apvertus.",
    "Palikite vištieną 5 minutėms pailsėti, tada supjaustykite.",
    "Agurką, pomidorą ir papriką supjaustykite ir išmaišykite su aliejumi, druska ir pipirais. Ant viršaus sudėkite vištieną."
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
   ],
   "steps": [
    "Rinse the lentils. Chop the onion, dice the carrot and potatoes.",
    "Fry the onion and carrot in oil in a large pot for 5 minutes.",
    "Add the lentils, potatoes, passata and about 400 ml of water per portion. Add a bay leaf and some cumin or paprika if you have them.",
    "Bring to the boil, then simmer 25 minutes until the lentils and potatoes are soft.",
    "Season with salt and pepper. For a creamier soup, mash some of the potatoes against the side of the pot."
   ],
   "steps_lt": [
    "Nuplaukite lęšius. Susmulkinkite svogūną, morką ir bulves supjaustykite kubeliais.",
    "Dideliame puode aliejuje 5 minutes pakepinkite svogūną ir morką.",
    "Suberkite lęšius, bulves, supilkite pomidorų tyrę ir apie 400 ml vandens porcijai. Jei turite, įdėkite lauro lapą ir kmynų ar paprikos.",
    "Užvirinkite ir virkite ant silpnos ugnies 25 minutes, kol lęšiai ir bulvės suminkštės.",
    "Pagardinkite druska ir pipirais. Jei norite kreminės sriubos, dalį bulvių sutrinkite į puodo sienelę."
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
   ],
   "steps": [
    "Boil the peeled potatoes in salted water for 20 minutes, or roast them in chunks with oil at 200 °C for 35 minutes (air fryer: 200 °C for 20 minutes).",
    "Meanwhile slice the mushrooms and onion.",
    "Fry the onion in oil for 4 minutes, then add the mushrooms and fry over medium-high heat for 8–10 minutes until all the liquid has gone and they are browned. Season with salt and pepper.",
    "Serve the potatoes with the mushrooms on top and plenty of chopped dill."
   ],
   "steps_lt": [
    "Nuluptas bulves virkite pasūdytame vandenyje 20 minučių arba supjaustytas gabalais kepkite su aliejumi 200 °C orkaitėje 35 minutes (karšto oro gruzdintuvėje: 200 °C, 20 minučių).",
    "Tuo metu supjaustykite grybus ir svogūną.",
    "Svogūną pakepinkite aliejuje 4 minutes, tada sudėkite grybus ir kepkite ant vidutinės–stiprios ugnies 8–10 minučių, kol išgaruos visas skystis ir jie apskrus. Pagardinkite druska ir pipirais.",
    "Bulves patiekite su grybais ant viršaus ir gausiai krapų."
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
   ],
   "steps": [
    "Scrub the potatoes and prick them all over with a fork.",
    "Microwave 5 minutes per large potato on full, turn over, then 3–5 minutes more until soft. Oven: 200 °C for 50–60 minutes. Air fryer: 200 °C for 35–40 minutes.",
    "Meanwhile drain the tuna and corn and mix them with the sour cream, salt and pepper.",
    "Cut the potatoes open, fluff the insides with a fork and spoon the filling on top."
   ],
   "steps_lt": [
    "Bulves nušveiskite ir visas subadykite šakute.",
    "Mikrobangų krosnelėje kaitinkite 5 minutes kiekvienai didelei bulvei visa galia, apverskite, tada dar 3–5 minutes, kol suminkštės. Orkaitėje: 200 °C, 50–60 minučių. Karšto oro gruzdintuvėje: 200 °C, 35–40 minučių.",
    "Tuo metu nusausinkite tuną ir kukurūzus ir sumaišykite su grietine, druska ir pipirais.",
    "Bulves perpjaukite, vidų išpurenkite šakute ir ant viršaus sudėkite įdarą."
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
   ],
   "steps": [
    "Cook the rice and let it cool; cold, day-old rice fries best.",
    "Fry the frozen vegetables in a tablespoon of oil over high heat for 4–5 minutes (or microwave 4 minutes and then add to the pan).",
    "Add the rice and fry 3–4 minutes, stirring, until hot.",
    "Push everything to the side, crack in the egg, scramble it for 1 minute and mix it through.",
    "Season with soy sauce or salt and pepper."
   ],
   "steps_lt": [
    "Išvirkite ryžius ir atvėsinkite; geriausiai kepasi šalti, vakarykščiai ryžiai.",
    "Šaldytas daržoves kepkite šaukšte aliejaus ant stiprios ugnies 4–5 minutes (arba 4 minutes pakaitinkite mikrobangų krosnelėje ir tada sudėkite į keptuvę).",
    "Sudėkite ryžius ir kepkite 3–4 minutes maišydami, kol įkais.",
    "Viską pastumkite į šoną, įmuškite kiaušinį, 1 minutę maišykite, kol sustings, ir įmaišykite į ryžius.",
    "Pagardinkite sojų padažu arba druska ir pipirais."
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
   ],
   "steps": [
    "Warm 25 ml water per guest until just lukewarm (about body temperature). Stir in the sugar and the dry yeast and leave for 10 minutes until it foams.",
    "Put the flour in a bowl with a pinch of salt and the poppy seeds. Pour in the yeast water and 1 teaspoon of oil per guest, then knead for 5–7 minutes into a soft, smooth dough that doesn't stick to your hands. Add a little flour or water if needed.",
    "Cover the bowl with a towel and leave it somewhere warm for about an hour, until the dough has roughly doubled.",
    "Heat the oven to 180 °C. Divide the dough into pieces and roll each into a finger-thick rope on a lightly floured table.",
    "Cut the ropes into pieces about 1.5 cm long and spread them out on a baking tray lined with baking paper, leaving small gaps.",
    "Bake for 15–20 minutes, until golden underneath and lightly coloured on top. Let them cool completely on the tray – they become crunchy as they cool.",
    "Serve in a bowl next to the poppy milk; everyone pours poppy milk over their kūčiukai just before eating."
   ],
   "steps_lt": [
    "Pašildykite po 25 ml vandens kiekvienam svečiui, kad būtų vos šiltas (maždaug kūno temperatūros). Įmaišykite cukrų ir sausas mieles ir palikite 10 minučių, kol suputos.",
    "Į dubenį suberkite miltus, žiupsnelį druskos ir aguonas. Supilkite mielių vandenį ir po arbatinį šaukštelį aliejaus kiekvienam svečiui, tada 5–7 minutes minkykite minkštą, lygią, prie rankų nelimpančią tešlą. Jei reikia, įberkite miltų ar įpilkite vandens.",
    "Uždenkite dubenį rankšluosčiu ir palikite šiltoje vietoje maždaug valandai, kol tešla apytiksliai padvigubės.",
    "Įkaitinkite orkaitę iki 180 °C. Padalykite tešlą į gabalus ir ant miltais pabarstyto stalo kiekvieną iškočiokite piršto storio volelį.",
    "Supjaustykite volelius maždaug 1,5 cm gabalėliais ir išdėliokite ant kepimo popieriumi išklotos skardos, palikdami tarpelius.",
    "Kepkite 15–20 minučių, kol apačia taps auksinė, o viršus šiek tiek paruduos. Leiskite visiškai atvėsti ant skardos – vėsdami jie tampa traškūs.",
    "Patiekite dubenyje šalia aguonų pieno; kiekvienas užsipila aguonų pieno ant kūčiukų prieš pat valgydamas."
   ],
   "tip": "Bake them a day or two ahead and keep them in a paper bag or tin – they stay crunchy for a week.",
   "tip_lt": "Iškepkite dieną ar dvi anksčiau ir laikykite popieriniame maišelyje ar dėžutėje – traškūs išlieka savaitę."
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
   "steps": [
    "Put the poppy seeds in a heatproof bowl and cover with boiling water. Leave for at least 30 minutes (or overnight) so they soften.",
    "Pour the poppy seeds into a fine sieve or cloth and let them drain well.",
    "Blend the soaked seeds in a blender (or grind in a mortar) with a few spoons of water until they turn grey-white and smell nutty. This releases the 'milk'.",
    "Add about 100 ml of cool boiled water per guest and blend again for a minute.",
    "Strain through a fine sieve or cheesecloth into a jug, pressing on the poppy pulp to get all the liquid out. You can blend the pulp once more with a little water and strain again.",
    "Stir in the honey and sugar until dissolved. Taste and add more sweetness if you like. Chill until serving and pour over kūčiukai."
   ],
   "steps_lt": [
    "Suberkite aguonas į karščiui atsparų dubenį ir užpilkite verdančiu vandeniu. Palikite bent 30 minučių (ar per naktį), kad suminkštėtų.",
    "Supilkite aguonas į tankų sietelį ar marlę ir gerai nusunkite.",
    "Mirkytas aguonas sutrinkite trintuvu (ar grūstuvėje) su keliais šaukštais vandens, kol taps pilkai baltos ir ims kvepėti riešutais. Taip išsiskiria „pienas“.",
    "Įpilkite maždaug 100 ml atvėsinto virinto vandens kiekvienam svečiui ir dar minutę patrinkite.",
    "Perkoškite per tankų sietelį ar marlę į ąsotį, spausdami aguonų masę, kad ištekėtų visas skystis. Masę galite dar kartą sutrinti su trupučiu vandens ir vėl perkošti.",
    "Įmaišykite medų ir cukrų, kol ištirps. Paragaukite ir, jei norite, pasaldinkite daugiau. Iki patiekimo laikykite šaltai ir užpilkite ant kūčiukų."
   ],
   "tip": "No blender? Grind the dry seeds in a coffee grinder first, then mix with warm water and strain.",
   "tip_lt": "Neturite trintuvo? Sausas aguonas pirmiausia sumalkite kavamale, tada sumaišykite su šiltu vandeniu ir perkoškite."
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
   "eq": [],
   "steps": [
    "If the herring fillets are very salty, soak them in cold water (or milk-free tea) for 30 minutes and pat dry.",
    "Cut the herring into bite-sized pieces, about 2 cm wide, and lay them on a small serving plate.",
    "Peel the onion and slice it into very thin rings. Rinse the rings under cold water for a few seconds to take away the sharpness.",
    "Scatter the onion over the herring and drizzle with 1–2 teaspoons of oil per guest. Add a little black pepper.",
    "Cover and chill for at least an hour so the flavours mingle. Serve with slices of dark rye bread."
   ],
   "steps_lt": [
    "Jei silkės filė labai sūri, pamirkykite ją šaltame vandenyje 30 minučių ir nusausinkite.",
    "Supjaustykite silkę maždaug 2 cm pločio gabalėliais ir išdėliokite ant nedidelės serviravimo lėkštės.",
    "Nulupkite svogūną ir supjaustykite labai plonais žiedais. Kelias sekundes paplaukite juos šaltu vandeniu, kad nebūtų tokie aštrūs.",
    "Užberkite svogūnų ant silkės ir apšlakstykite 1–2 arbatiniais šaukšteliais aliejaus kiekvienam svečiui. Įberkite šiek tiek juodųjų pipirų.",
    "Uždenkite ir bent valandą palaikykite šaldytuve, kad skoniai susijungtų. Patiekite su juodos ruginės duonos riekelėmis."
   ]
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
   "steps": [
    "Peel and grate the carrots coarsely. Peel the onion and chop it finely.",
    "Heat 1 tablespoon of oil in a frying pan over a medium heat. Fry the onion for 3–4 minutes until soft and see-through.",
    "Add the carrots and fry for another 8–10 minutes, stirring now and then, until soft and sweet.",
    "Stir in the tomato passata, a pinch of sugar and black pepper and simmer for 5 minutes. Let the mixture cool completely.",
    "Cut the herring into bite-sized pieces. In a dish, make layers: carrot mixture, herring, carrot mixture, finishing with carrots on top.",
    "Cover and chill for at least 2 hours, ideally overnight, before serving."
   ],
   "steps_lt": [
    "Nulupkite morkas ir stambiai sutarkuokite. Nulupkite svogūną ir smulkiai supjaustykite.",
    "Keptuvėje ant vidutinės ugnies įkaitinkite šaukštą aliejaus. Svogūną kepinkite 3–4 minutes, kol suminkštės ir taps skaidrus.",
    "Sudėkite morkas ir kepinkite dar 8–10 minučių, retkarčiais pamaišydami, kol suminkštės ir pasidarys saldžios.",
    "Įmaišykite pomidorų tyrę, žiupsnelį cukraus ir juodųjų pipirų ir troškinkite 5 minutes. Leiskite masei visiškai atvėsti.",
    "Supjaustykite silkę kąsnio dydžio gabalėliais. Indą klokite sluoksniais: morkų masė, silkė, morkų masė, viršuje paliekant morkas.",
    "Uždenkite ir prieš patiekdami bent 2 valandas, geriausia per naktį, palaikykite šaldytuve."
   ]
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
   ],
   "steps": [
    "Wipe the mushrooms clean and slice them thinly. Peel and finely chop the onion.",
    "Heat 1 tablespoon of oil in a frying pan. Fry the onion for 3 minutes, then add the mushrooms.",
    "Fry over a fairly high heat for 8–10 minutes until all the liquid has evaporated and the mushrooms are golden. Season with salt and pepper and let cool.",
    "Cut the herring into bite-sized pieces and arrange them on a plate.",
    "Spoon the mushrooms over the herring, drizzle with a little oil and chill for an hour before serving."
   ],
   "steps_lt": [
    "Nuvalykite pievagrybius ir supjaustykite plonais griežinėliais. Nulupkite ir smulkiai supjaustykite svogūną.",
    "Keptuvėje įkaitinkite šaukštą aliejaus. Svogūną kepinkite 3 minutes, tada sudėkite grybus.",
    "Kepkite ant gana stiprios ugnies 8–10 minučių, kol išgaruos visas skystis ir grybai taps auksiniai. Pagardinkite druska ir pipirais ir atvėsinkite.",
    "Supjaustykite silkę kąsnio dydžio gabalėliais ir išdėliokite ant lėkštės.",
    "Šaukštu paskirstykite grybus ant silkės, apšlakstykite trupučiu aliejaus ir prieš patiekdami valandą palaikykite šaldytuve."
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
   ],
   "steps": [
    "Thaw the fish fillets in the fridge, then pat them very dry with paper towels. Cut into portion-sized pieces and season with salt and pepper.",
    "Dip each piece lightly in flour on both sides and shake off the excess.",
    "Heat 2 tablespoons of oil in a frying pan over a medium-high heat. Fry the fish for 3 minutes per side until golden, then lay it in a baking dish.",
    "In the same pan, fry the grated carrots and sliced onion for about 8 minutes until soft. Add a splash of water, a pinch of sugar, salt and pepper.",
    "Spread the vegetables over the fish, cover the dish with foil and bake at 180 °C for 15 minutes (or simmer covered in the pan for 10 minutes).",
    "Serve warm or cold – both are traditional on the Kūčios table."
   ],
   "steps_lt": [
    "Atšildykite žuvies filė šaldytuve, tada gerai nusausinkite popieriniais rankšluosčiais. Supjaustykite porcijomis ir pagardinkite druska bei pipirais.",
    "Kiekvieną gabalėlį iš abiejų pusių lengvai apvoliokite miltuose ir nupurtykite perteklių.",
    "Keptuvėje ant vidutiniškai stiprios ugnies įkaitinkite 2 šaukštus aliejaus. Žuvį kepkite po 3 minutes iš kiekvienos pusės, kol taps auksinė, ir sudėkite į kepimo indą.",
    "Toje pačioje keptuvėje apie 8 minutes kepinkite tarkuotas morkas ir pjaustytą svogūną, kol suminkštės. Įpilkite šlakelį vandens, įberkite žiupsnelį cukraus, druskos ir pipirų.",
    "Paskleiskite daržoves ant žuvies, uždenkite indą folija ir kepkite 180 °C orkaitėje 15 minučių (arba troškinkite uždengtoje keptuvėje 10 minučių).",
    "Patiekite šiltą arba šaltą – ant Kūčių stalo tradiciškai tinka abu."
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
   ],
   "steps": [
    "Put 150 ml of water per guest in a pot with the whole peeled carrot, half an onion, a bay leaf, a few peppercorns and salt. Bring to the boil and simmer for 15 minutes.",
    "Add the fish pieces and simmer very gently for 8–10 minutes, until just cooked. Lift out the fish and carrot with a slotted spoon.",
    "Strain the stock through a fine sieve. Measure it: you need about 100 ml per guest. Taste – it should be well seasoned.",
    "Soak the gelatine in a little cold water for 10 minutes, then stir it into the hot (not boiling) stock until completely dissolved.",
    "Arrange the fish, carrot slices and dill sprigs in a dish or small bowls. Gently pour the stock over to cover.",
    "Leave to cool, then put in the fridge for at least 4 hours, best overnight, until set. Serve cold, with horseradish if you like."
   ],
   "steps_lt": [
    "Į puodą supilkite po 150 ml vandens kiekvienam svečiui, sudėkite visą nuluptą morką, pusę svogūno, lauro lapą, kelis pipirų žirnelius ir druskos. Užvirinkite ir virkite 15 minučių.",
    "Sudėkite žuvies gabalėlius ir labai lėtai virkite 8–10 minučių, kol tik išvirs. Kiaurasamčiu išimkite žuvį ir morką.",
    "Perkoškite sultinį per tankų sietelį. Pamatuokite: reikia maždaug 100 ml kiekvienam svečiui. Paragaukite – jis turi būti gerai pagardintas.",
    "Želatiną 10 minučių pamirkykite trupučiu šalto vandens, tada įmaišykite į karštą (ne verdantį) sultinį, kol visiškai ištirps.",
    "Žuvį, morkų griežinėlius ir krapų šakeles išdėliokite inde ar mažuose dubenėliuose. Atsargiai užpilkite sultiniu, kad apsemtų.",
    "Leiskite atvėsti, tada bent 4 valandoms, geriausia per naktį, pastatykite į šaldytuvą, kad sustingtų. Patiekite šaltą, jei norite – su krienais."
   ],
   "tip": "Gelatine is made from animal bones; for a strict meatless Kūčios, use agar-agar instead (about 1 g per 100 ml).",
   "tip_lt": "Želatina gaminama iš gyvūnų kaulų; norėdami griežtai pasninko Kūčių, naudokite agarą (apie 1 g 100 ml)."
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
   ],
   "steps": [
    "Wipe the mushrooms with a damp cloth (don't soak them) and cut into quarters or thick slices.",
    "Peel and slice the onion into half-rings; crush or finely chop the garlic.",
    "Heat 2 tablespoons of oil in a large frying pan over a high heat. Add the mushrooms in one layer and leave them for 2–3 minutes without stirring so they brown.",
    "Stir, add the onion and fry for another 6–8 minutes until everything is golden and the liquid has gone.",
    "Add the garlic for the last minute, season with salt and pepper and sprinkle with chopped dill. Serve warm or at room temperature."
   ],
   "steps_lt": [
    "Nuvalykite grybus drėgna šluoste (nemirkykite) ir supjaustykite ketvirčiais ar storais griežinėliais.",
    "Nulupkite svogūną ir supjaustykite pusžiedžiais; česnaką sutraiškykite ar smulkiai supjaustykite.",
    "Didelėje keptuvėje ant stiprios ugnies įkaitinkite 2 šaukštus aliejaus. Sudėkite grybus vienu sluoksniu ir 2–3 minutes nemaišykite, kad apskrustų.",
    "Pamaišykite, sudėkite svogūną ir kepkite dar 6–8 minutes, kol viskas taps auksiniu, o skystis išgaruos.",
    "Paskutinę minutę įdėkite česnaką, pagardinkite druska ir pipirais, pabarstykite smulkintais krapais. Patiekite šiltus arba kambario temperatūros."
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
   ],
   "steps": [
    "Scrub the beets, potatoes and carrots but don't peel them. Boil the beets for 45–60 minutes and the potatoes and carrots for 20–25 minutes, until a knife slides in easily. (Or bake the beets wrapped in foil at 200 °C for an hour.)",
    "Let the vegetables cool completely, then peel them. Cold vegetables cut cleanly and don't turn mushy.",
    "Dice the beets into small cubes (about 1 cm) and put them in a separate bowl with 1 tablespoon of oil – this stops them colouring everything pink.",
    "Dice the potatoes, carrots and pickles the same size. Finely chop the onion. Squeeze the sauerkraut and chop it if the strands are long. Drain and rinse the beans.",
    "Mix everything together with the beets, add 1–2 tablespoons of oil, salt and pepper and stir gently.",
    "Chill for at least an hour before serving."
   ],
   "steps_lt": [
    "Nušveiskite burokėlius, bulves ir morkas, bet nelupkite. Burokėlius virkite 45–60 minučių, bulves ir morkas – 20–25 minutes, kol peilis lengvai įsmigs. (Arba burokėlius suvyniokite į foliją ir valandą kepkite 200 °C orkaitėje.)",
    "Leiskite daržovėms visiškai atvėsti, tada nulupkite. Šaltos daržovės gražiai pjaunasi ir nesutyžta.",
    "Burokėlius supjaustykite mažais kubeliais (maždaug 1 cm) ir atskirame dubenyje sumaišykite su šaukštu aliejaus – taip jie nenudažys visko rožine spalva.",
    "Tokiais pat kubeliais supjaustykite bulves, morkas ir marinuotus agurkus. Smulkiai supjaustykite svogūną. Nuspauskite raugintus kopūstus ir, jei ilgi, supjaustykite. Pupeles nusunkite ir nuplaukite.",
    "Viską sumaišykite su burokėliais, įpilkite 1–2 šaukštus aliejaus, pagardinkite druska bei pipirais ir atsargiai išmaišykite.",
    "Prieš patiekdami bent valandą palaikykite šaldytuve."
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
   "eq": [],
   "steps": [
    "Taste the sauerkraut: if it is very sour, rinse it briefly in cold water. Squeeze it well and chop any long strands.",
    "Peel the carrot and grate it finely. Core the apple and grate it coarsely (or cut into thin sticks).",
    "Chop the onion very finely.",
    "Mix everything in a bowl with the sugar and 1 tablespoon of oil per 4 guests. Add a little caraway if you have it.",
    "Leave for 15 minutes before serving so the sugar dissolves and the flavours mellow."
   ],
   "steps_lt": [
    "Paragaukite raugintų kopūstų: jei labai rūgštūs, trumpai praplaukite šaltu vandeniu. Gerai nuspauskite ir supjaustykite ilgas juosteles.",
    "Nulupkite morką ir smulkiai sutarkuokite. Išimkite obuolio sėklalizdį ir stambiai sutarkuokite (arba supjaustykite plonomis lazdelėmis).",
    "Labai smulkiai supjaustykite svogūną.",
    "Viską sumaišykite dubenyje su cukrumi ir šaukštu aliejaus 4 svečiams. Jei turite, įberkite truputį kmynų.",
    "Prieš patiekdami palikite 15 minučių, kad ištirptų cukrus ir susilietų skoniai."
   ]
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
   ],
   "steps": [
    "Peel the potatoes and cut large ones in half so they are all about the same size.",
    "Put them in a pot, cover with cold water by 2 cm and add 1 teaspoon of salt per litre.",
    "Bring to the boil, then lower the heat and simmer with the lid slightly open for 18–22 minutes, until a knife slides in easily.",
    "Drain well and put the pot back on the hob for a minute to steam off the last moisture.",
    "Toss with 1–2 tablespoons of oil and plenty of chopped dill. Keep covered until serving."
   ],
   "steps_lt": [
    "Nulupkite bulves ir dideles perpjaukite pusiau, kad visos būtų panašaus dydžio.",
    "Sudėkite į puodą, užpilkite šaltu vandeniu, kad apsemtų 2 cm, ir įberkite arbatinį šaukštelį druskos litrui.",
    "Užvirinkite, tada sumažinkite ugnį ir virkite pravertu dangčiu 18–22 minutes, kol peilis lengvai įsmigs.",
    "Gerai nusunkite ir minutei grąžinkite puodą ant kaitlentės, kad išgaruotų likusi drėgmė.",
    "Sumaišykite su 1–2 šaukštais aliejaus ir gausiai smulkintų krapų. Iki patiekimo laikykite uždengtas."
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
   ],
   "steps": [
    "Rinse the cranberries (thaw frozen ones). Mash them in a pot with a potato masher or fork.",
    "Add 200 ml of water per guest, bring to the boil and simmer for 5 minutes.",
    "Strain through a sieve into a clean pot, pressing the berries to get all the juice. Throw away the skins.",
    "Add the sugar to the juice and bring back to the boil. Taste – it should be sweet-sour.",
    "Mix the potato starch with a little cold water (about 3 tablespoons per 10 g starch) until smooth.",
    "Take the pot off the heat and pour in the starch mixture in a thin stream, stirring all the time. Return to the heat just until it starts to bubble and thickens – don't let it boil longer or it turns thin again.",
    "Pour into a jug or glasses. Serve warm or cold; a skin forms on top as it cools – sprinkle with a little sugar to prevent it."
   ],
   "steps_lt": [
    "Nuplaukite spanguoles (šaldytas atšildykite). Sutrinkite jas puode bulvių grūstuvu ar šakute.",
    "Įpilkite po 200 ml vandens kiekvienam svečiui, užvirinkite ir virkite 5 minutes.",
    "Perkoškite per sietelį į švarų puodą, spausdami uogas, kad ištekėtų visos sultys. Išspaudas išmeskite.",
    "Į sultis suberkite cukrų ir vėl užvirinkite. Paragaukite – turi būti saldžiarūgštis.",
    "Bulvių krakmolą išmaišykite su trupučiu šalto vandens (apie 3 šaukštus 10 g krakmolo), kad neliktų gumulėlių.",
    "Nukelkite puodą nuo ugnies ir plona srovele supilkite krakmolo mišinį nuolat maišydami. Vėl pakaitinkite tik tol, kol ims burbuliuoti ir sutirštės – ilgiau nevirkite, nes vėl suskystės.",
    "Supilkite į ąsotį ar stiklines. Patiekite šiltą arba šaltą; vėstant viršuje susidaro plėvelė – kad jos nebūtų, pabarstykite truputį cukraus."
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
   ],
   "steps": [
    "Rinse the prunes and raisins in warm water. Core the apples and cut them into slices.",
    "Put the fruit in a pot with 250 ml of water per guest. Add a cinnamon stick or a couple of cloves if you have them.",
    "Bring to the boil, then simmer gently with the lid on for 20 minutes.",
    "Take off the heat and leave to steep, covered, until lukewarm – the flavour gets much stronger.",
    "Stir in the honey (don't add it to boiling liquid). Serve the compote warm or chilled, with some of the fruit in each glass."
   ],
   "steps_lt": [
    "Džiovintas slyvas ir razinas nuplaukite šiltu vandeniu. Obuoliams išimkite sėklalizdžius ir supjaustykite skiltelėmis.",
    "Vaisius sudėkite į puodą ir užpilkite po 250 ml vandens kiekvienam svečiui. Jei turite, įdėkite cinamono lazdelę ar porą gvazdikėlių.",
    "Užvirinkite, tada uždengę lėtai virkite 20 minučių.",
    "Nukelkite nuo ugnies ir uždengę palikite pritraukti, kol taps drungnas – skonis gerokai sustiprės.",
    "Įmaišykite medų (į verdantį skystį nedėkite). Kompotą patiekite šiltą arba atšaldytą, į kiekvieną stiklinę įdėdami vaisių."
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
   ],
   "steps": [
    "The night before, rinse the pearl barley and split peas and soak them separately in plenty of cold water.",
    "Drain, then cook the barley and peas in separate pots of fresh water: barley about 40 minutes, peas about 30 minutes, until soft but still whole. Drain and cool.",
    "Pour boiling water over the poppy seeds, leave for 30 minutes, drain, then blend or grind them with a few spoons of water until milky.",
    "Mix the poppy paste with 50 ml of cool boiled water per guest and the honey to make a sweet poppy milk.",
    "Combine the barley and peas in a bowl and stir in the poppy milk.",
    "Sprinkle with chopped walnuts just before serving. Kūčia is traditionally the first dish tasted at the Kūčios table."
   ],
   "steps_lt": [
    "Išvakarėse nuplaukite perlines kruopas ir skaldytus žirnius ir atskirai užmirkykite dideliame kiekyje šalto vandens.",
    "Nusunkite ir kruopas bei žirnius virkite atskiruose puoduose švariame vandenyje: kruopas apie 40 minučių, žirnius – apie 30 minučių, kol suminkštės, bet nesutyš. Nusunkite ir atvėsinkite.",
    "Aguonas užplikykite verdančiu vandeniu, palikite 30 minučių, nusunkite ir sutrinkite su keliais šaukštais vandens, kol taps pieniškos.",
    "Aguonų masę sumaišykite su 50 ml atvėsinto virinto vandens kiekvienam svečiui ir medumi – gausite saldų aguonų pieną.",
    "Dubenyje sumaišykite kruopas ir žirnius ir įmaišykite aguonų pieną.",
    "Prieš pat patiekdami pabarstykite smulkintais graikiniais riešutais. Kūčia tradiciškai ragaujama pirmoji prie Kūčių stalo."
   ],
   "tip": "Wheat grains are the most traditional, but pearl barley is easier to find and works the same way.",
   "tip_lt": "Tradiciškiausi – kviečių grūdai, bet perlines kruopas lengviau rasti, o paruošiamos jos taip pat."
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
   ],
   "steps": [
    "Peel and slice the beets and carrot. Put them in a pot with 300 ml of water per guest, a bay leaf, a few peppercorns and salt. Simmer for 40 minutes.",
    "Meanwhile make the filling: finely chop the mushrooms and onion and fry them in 1 tablespoon of oil for 10–12 minutes until dry and golden. Season well and let cool.",
    "For the dough, mix the flour with a pinch of salt and about 15 ml of water per guest. Knead into a firm, smooth dough, cover and rest for 15 minutes.",
    "Roll the dough out very thinly and cut into 4 cm squares. Put half a teaspoon of filling on each, fold into a triangle, press the edges, then join the two corners to make a little 'ear'.",
    "Strain the beet broth through a sieve (keep the beets for a salad). Add a splash of vinegar or lemon juice and a pinch of sugar so it is bright red and sweet-sour.",
    "Cook the 'ears' in salted boiling water for 3–4 minutes after they float. Put a few in each bowl and pour the hot broth over."
   ],
   "steps_lt": [
    "Nulupkite ir supjaustykite burokėlius bei morką. Sudėkite į puodą, užpilkite po 300 ml vandens kiekvienam svečiui, įdėkite lauro lapą, kelis pipirų žirnelius ir druskos. Virkite 40 minučių.",
    "Tuo metu paruoškite įdarą: smulkiai supjaustykite grybus ir svogūną ir kepinkite šaukšte aliejaus 10–12 minučių, kol taps sausi ir auksiniai. Gerai pagardinkite ir atvėsinkite.",
    "Tešlai sumaišykite miltus su žiupsneliu druskos ir maždaug 15 ml vandens kiekvienam svečiui. Užminkykite kietą, lygią tešlą, uždenkite ir palikite 15 minučių.",
    "Tešlą labai plonai iškočiokite ir supjaustykite 4 cm kvadratėliais. Ant kiekvieno dėkite pusę arbatinio šaukštelio įdaro, perlenkite trikampiu, užspauskite kraštus, tada sujunkite du kampus – gausite „auselę“.",
    "Burokėlių sultinį perkoškite per sietelį (burokėlius pasilikite salotoms). Įpilkite šlakelį acto ar citrinos sulčių ir žiupsnelį cukraus, kad būtų ryškiai raudonas ir saldžiarūgštis.",
    "Auseles virkite pasūdytame verdančiame vandenyje 3–4 minutes nuo iškilimo. Į kiekvieną lėkštę įdėkite po kelias ir užpilkite karštu sultiniu."
   ],
   "tip": "Make and freeze the 'ears' a few days early: freeze them spread out on a tray, then bag them, and cook straight from frozen.",
   "tip_lt": "Auseles galite pasigaminti ir užšaldyti keliomis dienomis anksčiau: užšaldykite išdėliotas ant padėklo, tada supilkite į maišelį ir virkite tiesiai iš šaldiklio."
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
   ],
   "steps": [
    "The evening before, rub the pork all over with salt, pepper, crushed garlic and a little oil (add marjoram or caraway if you have them). Wrap and leave in the fridge overnight.",
    "Take the meat out of the fridge an hour before cooking. Heat the oven to 170 °C.",
    "With a long thin knife, make deep cuts into the meat and push a prune into each.",
    "Put sliced onion in a roasting dish, lay the pork on top and pour in 100 ml of water. Cover with foil.",
    "Roast for about 50 minutes per kg, basting with the juices every 30 minutes. Remove the foil for the last 30 minutes and turn the oven up to 200 °C so the outside browns.",
    "The pork is done when the juices run clear (or 72 °C in the middle). Let it rest for 15 minutes under foil before slicing, and serve with the pan juices."
   ],
   "steps_lt": [
    "Išvakarėse ištrinkite kiaulieną druska, pipirais, sutraiškytu česnaku ir trupučiu aliejaus (jei turite – mairūnu ar kmynais). Suvyniokite ir per naktį laikykite šaldytuve.",
    "Valandą prieš kepdami išimkite mėsą iš šaldytuvo. Įkaitinkite orkaitę iki 170 °C.",
    "Ilgu plonu peiliu padarykite gilias įpjovas ir į kiekvieną įkiškite po džiovintą slyvą.",
    "Į kepimo indą sudėkite pjaustytą svogūną, ant viršaus – kiaulieną, įpilkite 100 ml vandens. Uždenkite folija.",
    "Kepkite maždaug 50 minučių kilogramui, kas 30 minučių aplaistydami išsiskyrusiomis sultimis. Paskutines 30 minučių nuimkite foliją ir padidinkite kaitrą iki 200 °C, kad paviršius apskrustų.",
    "Kiauliena iškepusi, kai sultys teka skaidrios (arba viduryje 72 °C). Prieš pjaustydami 15 minučių palaikykite po folija ir patiekite su kepimo sultimis."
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
   ],
   "steps": [
    "Heat the oven to 200 °C. Pat the chicken dry and season well with salt, pepper and a little paprika.",
    "Mix the honey with crushed garlic and 1 tablespoon of oil.",
    "Core the apples and cut them into thick wedges; spread them in a baking dish and lay the chicken skin-side up on top.",
    "Brush the chicken with the honey mixture.",
    "Roast for 40–45 minutes (air fryer: 25 minutes at 190 °C) until the skin is dark golden and the juices run clear when pierced near the bone.",
    "Spoon the apple and juices over the chicken and serve."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 200 °C. Vištieną nusausinkite ir gerai pagardinkite druska, pipirais ir trupučiu paprikos.",
    "Sumaišykite medų su sutraiškytu česnaku ir šaukštu aliejaus.",
    "Obuoliams išimkite sėklalizdžius, supjaustykite storomis skiltelėmis, paskleiskite kepimo inde, o ant viršaus odele į viršų sudėkite vištieną.",
    "Aptepkite vištieną medaus mišiniu.",
    "Kepkite 40–45 minutes (karšto oro gruzdintuvėje – 25 minutes 190 °C), kol odelė taps tamsiai auksinė, o prie kaulo įdūrus tekės skaidrios sultys.",
    "Užpilkite obuolius ir sultis ant vištienos ir patiekite."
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
   ],
   "steps": [
    "Taste the sauerkraut; if very sour, rinse it once in cold water and squeeze.",
    "Dice the bacon and fry it in a heavy pot over a medium heat until the fat runs out, about 5 minutes.",
    "Add the chopped onion and grated carrot and fry for 5 minutes more.",
    "Add the sauerkraut, sugar, a bay leaf, a few peppercorns and 100 ml of water per 4 guests. Stir well.",
    "Cover and simmer gently for 40–50 minutes, stirring now and then and adding a splash of water if it dries out, until soft and golden.",
    "Season to taste. Serve with roast pork – it's even better reheated the next day."
   ],
   "steps_lt": [
    "Paragaukite raugintų kopūstų; jei labai rūgštūs, vieną kartą praplaukite šaltu vandeniu ir nuspauskite.",
    "Supjaustykite šoninę kubeliais ir storadugniame puode ant vidutinės ugnies kepinkite apie 5 minutes, kol išsilydys riebalai.",
    "Sudėkite pjaustytą svogūną ir tarkuotą morką ir kepinkite dar 5 minutes.",
    "Sudėkite kopūstus, cukrų, lauro lapą, kelis pipirų žirnelius ir įpilkite 100 ml vandens 4 svečiams. Gerai išmaišykite.",
    "Uždenkite ir lėtai troškinkite 40–50 minučių, retkarčiais pamaišydami ir, jei išdžiūsta, įpildami šlakelį vandens, kol suminkštės ir taps auksiniai.",
    "Pagardinkite pagal skonį. Patiekite su kepta kiauliena – kitą dieną pašildyti dar skanesni."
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
   ],
   "steps": [
    "Boil the unpeeled beets (45–60 minutes), potatoes and carrots (20–25 minutes) and the eggs (10 minutes). Cool everything completely, then peel.",
    "Cut the herring into small cubes and finely chop the onion.",
    "Coarsely grate the potatoes, carrots, beets and eggs into separate bowls.",
    "In a glass dish, make layers, spreading a thin layer of mayonnaise over each: potatoes, herring with onion, carrots, eggs, and finally beets.",
    "Cover the top completely with mayonnaise and smooth it.",
    "Chill for at least 4 hours, ideally overnight, so the layers soften and the flavours blend. Cut into squares to serve."
   ],
   "steps_lt": [
    "Išvirkite nenuluptus burokėlius (45–60 minučių), bulves ir morkas (20–25 minutes) bei kiaušinius (10 minučių). Viską visiškai atvėsinkite ir nulupkite.",
    "Supjaustykite silkę mažais kubeliais ir smulkiai supjaustykite svogūną.",
    "Stambia tarka atskirai sutarkuokite bulves, morkas, burokėlius ir kiaušinius.",
    "Stikliniame inde klokite sluoksnius, kiekvieną plonai aptepdami majonezu: bulvės, silkė su svogūnu, morkos, kiaušiniai ir galiausiai burokėliai.",
    "Viršų visiškai padenkite majonezu ir išlyginkite.",
    "Bent 4 valandas, geriausia per naktį, palaikykite šaldytuve, kad sluoksniai suminkštėtų ir susijungtų skoniai. Patiekite supjaustę kvadratėliais."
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
   ],
   "steps": [
    "Put the eggs in a pot of cold water, bring to the boil and cook for 10 minutes. Cool in cold water and peel.",
    "Cut each egg in half lengthways and carefully scoop the yolks into a bowl.",
    "Mash the yolks with a fork, then mix in the mayonnaise, finely grated cheese, chopped dill, salt and pepper until smooth.",
    "Spoon or pipe the filling back into the egg whites, heaping it up.",
    "Decorate with a dill sprig or a sprinkle of paprika and chill until serving."
   ],
   "steps_lt": [
    "Kiaušinius sudėkite į puodą su šaltu vandeniu, užvirinkite ir virkite 10 minučių. Atvėsinkite šaltame vandenyje ir nulupkite.",
    "Kiekvieną kiaušinį perpjaukite išilgai ir atsargiai išimkite trynius į dubenėlį.",
    "Trynius sutrinkite šakute, tada įmaišykite majonezą, smulkiai tarkuotą sūrį, smulkintus krapus, druską ir pipirus, kol masė taps vientisa.",
    "Šaukšteliu ar konditeriniu maišeliu įdarą sukrėskite atgal į baltymus, suformuodami kauburėlį.",
    "Papuoškite krapų šakele ar pabarstykite paprika ir iki patiekimo laikykite šaldytuve."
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
   ],
   "steps": [
    "Heat the oven to 210 °C. Peel the potatoes and cut them into large even chunks.",
    "Boil them in salted water for 8 minutes, drain, and shake the pot so the edges get rough – that's what makes them crispy.",
    "Pour 2 tablespoons of oil per 4 guests into a roasting tin and heat it in the oven for 5 minutes.",
    "Tip the potatoes into the hot oil, turn them to coat, and add whole unpeeled garlic cloves.",
    "Roast for 40–45 minutes, turning once halfway, until deep golden and crunchy (air fryer: 20–25 minutes at 200 °C). Sprinkle with salt before serving."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 210 °C. Nulupkite bulves ir supjaustykite dideliais vienodais gabalais.",
    "Virkite pasūdytame vandenyje 8 minutes, nusunkite ir supurtykite puodą, kad kraštai pasidarytų šiurkštūs – dėl to bulvės bus traškios.",
    "Į kepimo skardą įpilkite 2 šaukštus aliejaus 4 svečiams ir 5 minutes kaitinkite orkaitėje.",
    "Supilkite bulves į karštą aliejų, apverskite, kad pasidengtų, ir įdėkite nenuluptų česnako skiltelių.",
    "Kepkite 40–45 minutes, įpusėjus vieną kartą apvertę, kol taps tamsiai auksinės ir traškios (karšto oro gruzdintuvėje – 20–25 minutes 200 °C). Prieš patiekdami pabarstykite druska."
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
   ],
   "steps": [
    "Warm the honey, sugar and butter in a small pot until melted and smooth (don't boil). Stir in 1 teaspoon of gingerbread spice per 100 g flour (or cinnamon, ginger and cloves). Let cool until lukewarm.",
    "Mix the flour with a pinch of baking soda. Add the honey mixture and the beaten egg and knead into a soft dough.",
    "Wrap the dough and chill for at least an hour (or up to two days).",
    "Heat the oven to 180 °C. Roll the dough out about 4 mm thick on a floured table and cut out shapes.",
    "Bake on baking paper for 8–10 minutes, until just firm at the edges – they harden as they cool.",
    "Decorate with icing (powdered sugar mixed with a few drops of lemon juice) once completely cool."
   ],
   "steps_lt": [
    "Nedideliame puode pašildykite medų, cukrų ir sviestą, kol ištirps ir masė taps vientisa (nevirinkite). Įmaišykite arbatinį šaukštelį meduolių prieskonių 100 g miltų (arba cinamono, imbiero ir gvazdikėlių). Atvėsinkite iki drungnumo.",
    "Miltus sumaišykite su žiupsneliu sodos. Supilkite medaus masę ir išplaktą kiaušinį ir užminkykite minkštą tešlą.",
    "Tešlą suvyniokite ir bent valandą (ar iki dviejų dienų) palaikykite šaldytuve.",
    "Įkaitinkite orkaitę iki 180 °C. Ant miltais pabarstyto stalo iškočiokite maždaug 4 mm storio lakštą ir formelėmis išspauskite figūrėles.",
    "Kepkite ant kepimo popieriaus 8–10 minučių, kol kraštai tik sustings – vėsdami meduoliai sukietės.",
    "Visiškai atvėsusius papuoškite glajumi (cukraus pudra, sumaišyta su keliais lašais citrinos sulčių)."
   ],
   "tip": "Kept in a tin, meduoliai soften and taste even better after a few days.",
   "tip_lt": "Laikomi dėžutėje meduoliai po kelių dienų suminkštėja ir tampa dar skanesni."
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
   ],
   "steps": [
    "Heat the oven to 180 °C. Grease a baking tin (about 22 cm for 6–8 guests) with butter and dust with flour.",
    "Peel and core the apples and cut them into thin slices. Spread them in the tin and sprinkle with a little cinnamon.",
    "Beat the eggs with the sugar for 5 minutes until pale, thick and doubled in volume.",
    "Sift in the flour with a pinch of baking powder and fold in gently with a spatula, keeping as much air as possible.",
    "Pour the batter evenly over the apples.",
    "Bake for 35–40 minutes, until golden and a skewer comes out clean. Let it cool for 10 minutes, then turn it out so the apples are on top."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 180 °C. Kepimo formą (apie 22 cm 6–8 svečiams) ištepkite sviestu ir pabarstykite miltais.",
    "Nulupkite obuolius, išimkite sėklalizdžius ir supjaustykite plonomis skiltelėmis. Paskleiskite formoje ir pabarstykite trupučiu cinamono.",
    "Kiaušinius su cukrumi plakite 5 minutes, kol masė pašviesės, sutirštės ir padvigubės.",
    "Persijokite miltus su žiupsneliu kepimo miltelių ir mentele atsargiai įmaišykite, stengdamiesi išlaikyti kuo daugiau oro.",
    "Tolygiai užpilkite tešlą ant obuolių.",
    "Kepkite 35–40 minučių, kol paviršius taps auksinis, o įsmeigtas medinis pagaliukas išlįs sausas. Palaikykite 10 minučių, tada apverskite, kad obuoliai būtų viršuje."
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
   ],
   "steps": [
    "Heat the oven to 180 °C and grease a small baking dish with butter or oil.",
    "Mash the curd with a fork (or blend it) until fairly smooth.",
    "Beat in the egg, sugar and semolina, then stir in the rinsed raisins. Leave for 10 minutes so the semolina swells.",
    "Pour into the dish, smooth the top and spread the sour cream over it.",
    "Bake for 35–40 minutes until set and golden on top (air fryer: 25 minutes at 170 °C). It firms up as it cools.",
    "Serve warm or cold, with jam or a spoon of sour cream."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 180 °C ir ištepkite nedidelį kepimo indą sviestu ar aliejumi.",
    "Varškę sutrinkite šakute (ar trintuvu), kad būtų gana vientisa.",
    "Įmuškite kiaušinį, suberkite cukrų ir manų kruopas, išplakite, tada įmaišykite nuplautas razinas. Palikite 10 minučių, kad kruopos išbrinktų.",
    "Supilkite į indą, išlyginkite paviršių ir užtepkite grietinės.",
    "Kepkite 35–40 minučių, kol sustings ir viršus taps auksinis (karšto oro gruzdintuvėje – 25 minutes 170 °C). Vėsdamas apkepas sutvirtėja.",
    "Patiekite šiltą arba šaltą su uogiene ar šaukštu grietinės."
   ],
   "tip": "Bake a bigger dish on Sunday – it keeps 3 days in the fridge and makes a quick breakfast.",
   "tip_lt": "Sekmadienį iškepkite didesnį – šaldytuve išsilaiko 3 dienas ir tinka greitiems pusryčiams."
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
   "steps": [
    "Whisk the kefir with the egg, sugar and a pinch of salt and baking soda.",
    "Add the flour and stir until you have a thick batter, like thick sour cream. Leave for 5 minutes.",
    "Peel the apple if you like, grate it coarsely and fold it into the batter.",
    "Heat a frying pan with a thin layer of oil over a medium heat. Drop in spoonfuls of batter, spreading them a little.",
    "Fry for 2–3 minutes until bubbles appear and the bottom is golden, flip and fry 2 minutes more.",
    "Serve hot with sour cream, jam or a drizzle of honey."
   ],
   "steps_lt": [
    "Kefyrą išplakite su kiaušiniu, cukrumi, žiupsneliu druskos ir sodos.",
    "Suberkite miltus ir maišykite, kol gausite tirštą tešlą, panašią į tirštą grietinę. Palikite 5 minutėms.",
    "Obuolį, jei norite, nulupkite, stambiai sutarkuokite ir įmaišykite į tešlą.",
    "Keptuvėje ant vidutinės ugnies įkaitinkite ploną sluoksnį aliejaus. Šaukštu dėkite tešlą ir šiek tiek paskleiskite.",
    "Kepkite 2–3 minutes, kol atsiras burbuliukų ir apačia taps auksinė, apverskite ir kepkite dar 2 minutes.",
    "Patiekite karštus su grietine, uogiene ar apšlakstę medumi."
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
   "steps": [
    "Chop the onion and pepper into small pieces and the tomatoes into cubes.",
    "Heat 1 tablespoon of oil in a frying pan with a lid. Fry the onion and pepper for 6–7 minutes until soft.",
    "Add the tomatoes, passata, a crushed garlic clove if you have one, salt, pepper and a pinch of paprika or cumin. Simmer for 8 minutes until thick.",
    "Make small hollows in the sauce with a spoon and crack an egg into each.",
    "Cover and cook over a low heat for 5–7 minutes, until the whites are set but the yolks are still soft.",
    "Serve straight from the pan with bread for dipping."
   ],
   "steps_lt": [
    "Svogūną ir papriką supjaustykite mažais gabalėliais, pomidorus – kubeliais.",
    "Keptuvėje su dangčiu įkaitinkite šaukštą aliejaus. Svogūną ir papriką kepinkite 6–7 minutes, kol suminkštės.",
    "Sudėkite pomidorus, pomidorų tyrę, jei turite – sutraiškytą česnako skiltelę, druskos, pipirų ir žiupsnelį paprikos ar kmynų. Troškinkite 8 minutes, kol sutirštės.",
    "Šaukštu padaže padarykite duobutes ir į kiekvieną įmuškite po kiaušinį.",
    "Uždenkite ir ant silpnos ugnies kepkite 5–7 minutes, kol baltymai sustings, o tryniai liks minkšti.",
    "Patiekite tiesiai iš keptuvės su duona padažui pasidažyti."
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
   "steps": [
    "Mash the banana very well with a fork in a bowl.",
    "Beat in the egg, then stir in the oats and a pinch of salt (and cinnamon if you like). Leave for 5 minutes so the oats soften.",
    "Heat a non-stick frying pan with a little oil over a medium-low heat.",
    "Spoon in small pancakes, about 8 cm across, and fry for 2–3 minutes until set underneath. Flip carefully and fry 2 minutes more.",
    "Serve with natural yogurt on top."
   ],
   "steps_lt": [
    "Dubenyje šakute labai gerai sutrinkite bananą.",
    "Įmuškite kiaušinį, išplakite, tada įmaišykite avižinius dribsnius ir žiupsnelį druskos (jei norite – cinamono). Palikite 5 minutėms, kad dribsniai suminkštėtų.",
    "Nepridegančioje keptuvėje ant vidutiniškai silpnos ugnies įkaitinkite truputį aliejaus.",
    "Šaukštu dėkite nedidelius, maždaug 8 cm skersmens blynelius ir kepkite 2–3 minutes, kol apačia sustings. Atsargiai apverskite ir kepkite dar 2 minutes.",
    "Patiekite su natūraliu jogurtu."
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
   "steps": [
    "Lay the bread slices on a baking tray (or in the air-fryer basket).",
    "Cover each slice with ham and a slice of tomato.",
    "Grate or thinly slice the cheese and cover the tops completely.",
    "Bake at 200 °C for 6–8 minutes (air fryer: 4–5 minutes at 190 °C; microwave: 40–60 seconds) until the cheese melts and bubbles.",
    "Sprinkle with pepper or dried herbs and eat hot."
   ],
   "steps_lt": [
    "Duonos riekes išdėliokite ant kepimo skardos (ar karšto oro gruzdintuvės krepšelyje).",
    "Ant kiekvienos riekės dėkite kumpio ir pomidoro griežinėlį.",
    "Sutarkuokite ar plonai supjaustykite sūrį ir visiškai uždenkite viršų.",
    "Kepkite 200 °C orkaitėje 6–8 minutes (karšto oro gruzdintuvėje – 4–5 minutes 190 °C; mikrobangų krosnelėje – 40–60 sekundžių), kol sūris išsilydys ir ims burbuliuoti.",
    "Pabarstykite pipirais ar džiovintomis žolelėmis ir valgykite karštus."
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
   "eq": [],
   "steps": [
    "In the evening, put the oats in a jar or bowl.",
    "Stir in the yogurt and milk until all the oats are wet, and add a pinch of salt.",
    "Put the frozen berries on top (they thaw overnight and colour the oats) and drizzle with honey.",
    "Close the jar and put it in the fridge overnight, or for at least 4 hours.",
    "In the morning, stir and eat cold – add a little more milk if it is too thick."
   ],
   "steps_lt": [
    "Vakare avižinius dribsnius suberkite į stiklainį ar dubenėlį.",
    "Įmaišykite jogurtą ir pieną, kad visi dribsniai sudrėktų, įberkite žiupsnelį druskos.",
    "Ant viršaus užberkite šaldytų uogų (per naktį jos atitirps ir nuspalvins košę) ir apšlakstykite medumi.",
    "Uždarykite stiklainį ir per naktį, ar bent 4 valandas, laikykite šaldytuve.",
    "Ryte išmaišykite ir valgykite šaltą – jei per tiršta, įpilkite dar truputį pieno."
   ],
   "tip": "Make 3 jars at once – they keep for 3 days.",
   "tip_lt": "Pasiruoškite 3 stiklainius iškart – išsilaiko 3 dienas."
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
   ],
   "steps": [
    "Dice the bacon and fry it in a soup pot over a medium heat for 5 minutes until the fat runs out.",
    "Add the chopped onion and grated carrot and fry for another 5 minutes.",
    "Add the sauerkraut and fry for 3–4 minutes, stirring. If it is very sour, rinse it first.",
    "Pour in about 350 ml of water per serving, add a bay leaf and a few peppercorns and bring to the boil. Simmer for 20 minutes.",
    "Add the diced potatoes and cook for another 15–20 minutes until soft.",
    "Season with salt, pepper and a pinch of sugar to balance the sourness. Serve with sour cream and rye bread."
   ],
   "steps_lt": [
    "Supjaustykite šoninę kubeliais ir sriubos puode ant vidutinės ugnies kepinkite 5 minutes, kol išsilydys riebalai.",
    "Sudėkite pjaustytą svogūną ir tarkuotą morką ir kepinkite dar 5 minutes.",
    "Sudėkite raugintus kopūstus ir maišydami pakepinkite 3–4 minutes. Jei labai rūgštūs, prieš tai praplaukite.",
    "Įpilkite maždaug 350 ml vandens porcijai, įdėkite lauro lapą ir kelis pipirų žirnelius ir užvirinkite. Virkite 20 minučių.",
    "Sudėkite kubeliais pjaustytas bulves ir virkite dar 15–20 minučių, kol suminkštės.",
    "Pagardinkite druska, pipirais ir žiupsneliu cukraus, kad rūgštumas būtų švelnesnis. Patiekite su grietine ir rugine duona."
   ],
   "tip": "Like most soups, it tastes even better the next day.",
   "tip_lt": "Kaip ir dauguma sriubų, kitą dieną dar skanesnė."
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
   "eq": [],
   "steps": [
    "Use ready-cooked beets, or boil them in advance (45–60 minutes) and cool.",
    "Peel the beets and cut them into small cubes.",
    "Drain and rinse the beans. Dice the pickles and finely chop the onion.",
    "Mix everything with 1 tablespoon of oil, a splash of pickle juice or vinegar, salt and pepper.",
    "Leave for 10 minutes for the flavours to mix, then serve with rye bread."
   ],
   "steps_lt": [
    "Naudokite jau išvirtus burokėlius arba išvirkite juos iš anksto (45–60 minučių) ir atvėsinkite.",
    "Nulupkite burokėlius ir supjaustykite mažais kubeliais.",
    "Pupeles nusunkite ir nuplaukite. Marinuotus agurkus supjaustykite kubeliais, svogūną – smulkiai.",
    "Viską sumaišykite su šaukštu aliejaus, šlakeliu agurkų marinato ar acto, druska ir pipirais.",
    "Palikite 10 minučių, kad susijungtų skoniai, ir patiekite su rugine duona."
   ]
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
   ],
   "steps": [
    "Rinse the buckwheat, put it in a pot with twice its volume of water and a pinch of salt. Bring to the boil, cover and cook on a low heat for 15 minutes.",
    "Meanwhile slice the mushrooms and chop the onion.",
    "Fry the onion in 1 tablespoon of oil for 4 minutes, add the mushrooms and fry over a high heat for 8–10 minutes until golden.",
    "Stir the mushrooms and onions into the cooked buckwheat, season well with salt and pepper.",
    "Sprinkle with chopped dill and serve."
   ],
   "steps_lt": [
    "Nuplaukite grikius, sudėkite į puodą, užpilkite dvigubu kiekiu vandens ir įberkite žiupsnelį druskos. Užvirinkite, uždenkite ir ant silpnos ugnies virkite 15 minučių.",
    "Tuo metu supjaustykite grybus ir svogūną.",
    "Svogūną kepinkite šaukšte aliejaus 4 minutes, sudėkite grybus ir ant stiprios ugnies kepkite 8–10 minučių, kol taps auksiniai.",
    "Grybus su svogūnais įmaišykite į išvirusius grikius, gerai pagardinkite druska ir pipirais.",
    "Pabarstykite smulkintais krapais ir patiekite."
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
   ],
   "steps": [
    "Soak the split peas and pearl barley in cold water for a few hours or overnight, then drain.",
    "Put them in a pot, cover with water by 3 cm and cook for 40 minutes until soft.",
    "Add the peeled, diced potatoes and enough water to just cover, and cook for 20 more minutes until the potatoes fall apart.",
    "Meanwhile dice the bacon and fry it with the chopped onion for 8–10 minutes until golden.",
    "Mash the stew roughly with a potato masher, stir in the bacon and onion with their fat, and season with salt and pepper.",
    "Serve hot, with a glass of kefir or a pickle on the side."
   ],
   "steps_lt": [
    "Skaldytus žirnius ir perlines kruopas kelioms valandoms ar per naktį užmirkykite šaltame vandenyje, tada nusunkite.",
    "Sudėkite į puodą, užpilkite vandeniu, kad apsemtų 3 cm, ir virkite 40 minučių, kol suminkštės.",
    "Sudėkite nuluptas, kubeliais pjaustytas bulves, įpilkite tiek vandens, kad vos apsemtų, ir virkite dar 20 minučių, kol bulvės subyrės.",
    "Tuo metu supjaustykite šoninę kubeliais ir kepinkite su pjaustytu svogūnu 8–10 minučių, kol taps auksiniai.",
    "Šiupinį grūstuvu stambiai sugrūskite, įmaišykite šoninę ir svogūnus kartu su riebalais, pagardinkite druska ir pipirais.",
    "Patiekite karštą su stikline kefyro ar marinuotu agurku."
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
   ],
   "steps": [
    "Cook the pasta in plenty of salted boiling water as the packet says. Keep a cup of the cooking water before draining.",
    "Meanwhile chop the onion and cut the ham into strips.",
    "Fry the onion in 1 tablespoon of oil for 4 minutes, add the ham and fry 2 minutes more.",
    "Lower the heat, stir in the sour cream and grated cheese and a few spoons of the pasta water, and stir until the cheese melts into a smooth sauce.",
    "Add the drained pasta, toss well and season with pepper. Add more pasta water if it is too thick."
   ],
   "steps_lt": [
    "Makaronus išvirkite dideliame kiekyje pasūdyto verdančio vandens, kaip nurodyta pakuotėje. Prieš nusunkdami pasilikite puodelį virimo vandens.",
    "Tuo metu supjaustykite svogūną, o kumpį – juostelėmis.",
    "Svogūną kepinkite šaukšte aliejaus 4 minutes, sudėkite kumpį ir kepinkite dar 2 minutes.",
    "Sumažinkite ugnį, įmaišykite grietinę, tarkuotą sūrį ir kelis šaukštus makaronų vandens ir maišykite, kol sūris išsilydys ir padažas taps vientisas.",
    "Sudėkite nusunktus makaronus, gerai išmaišykite ir pagardinkite pipirais. Jei per tiršta, įpilkite daugiau makaronų vandens."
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
   ],
   "steps": [
    "Cut the pork into 3 cm cubes, pat dry and season with salt and pepper.",
    "Brown the meat in batches in a heavy pot with 1 tablespoon of oil over a high heat, 4–5 minutes per batch. Take it out.",
    "In the same pot, fry the sliced onion and carrot for 5 minutes, scraping up the brown bits.",
    "Return the meat, add the prunes, a bay leaf and enough water to almost cover. Bring to the boil.",
    "Cover and simmer gently for 60 minutes (or in the oven at 170 °C) until the meat is tender. Add the diced potatoes for the last 25 minutes.",
    "Season to taste; the prunes melt into a sweet, dark sauce."
   ],
   "steps_lt": [
    "Kiaulieną supjaustykite 3 cm kubeliais, nusausinkite ir pagardinkite druska bei pipirais.",
    "Storadugniame puode ant stiprios ugnies šaukšte aliejaus apkepkite mėsą dalimis, po 4–5 minutes. Išimkite.",
    "Tame pačiame puode 5 minutes kepinkite pjaustytą svogūną ir morką, nugrandydami prikepusius gabalėlius.",
    "Grąžinkite mėsą, sudėkite slyvas, lauro lapą ir įpilkite tiek vandens, kad beveik apsemtų. Užvirinkite.",
    "Uždenkite ir lėtai troškinkite 60 minučių (arba 170 °C orkaitėje), kol mėsa suminkštės. Paskutinėms 25 minutėms sudėkite kubeliais pjaustytas bulves.",
    "Pagardinkite pagal skonį; slyvos ištirpsta ir padažas tampa saldus ir tamsus."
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
   ],
   "steps": [
    "Peel the potatoes, cut into chunks and boil in salted water for 20 minutes until soft.",
    "Meanwhile slice the chicken breast horizontally into thin escalopes and flatten them a little with your palm or a rolling pin. Season with salt and pepper.",
    "Put flour on one plate and the beaten egg on another. Dip each piece in flour, then egg, then flour again.",
    "Fry in 2–3 tablespoons of oil over a medium heat for 3–4 minutes per side, until golden and cooked through.",
    "Drain the potatoes, mash them with the warm milk and butter and season with salt.",
    "Serve the chicken with the mash and sliced cucumber."
   ],
   "steps_lt": [
    "Nulupkite bulves, supjaustykite gabalais ir virkite pasūdytame vandenyje 20 minučių, kol suminkštės.",
    "Tuo metu vištienos krūtinėlę horizontaliai supjaustykite plonais kepsneliais ir šiek tiek suplokite delnu ar kočėlu. Pagardinkite druska ir pipirais.",
    "Į vieną lėkštę suberkite miltus, į kitą – išplaktą kiaušinį. Kiekvieną gabalėlį apvoliokite miltuose, tada kiaušinyje ir vėl miltuose.",
    "Kepkite 2–3 šaukštuose aliejaus ant vidutinės ugnies po 3–4 minutes iš kiekvienos pusės, kol taps auksiniai ir iškeps.",
    "Bulves nusunkite, sugrūskite su šiltu pienu ir sviestu, pasūdykite.",
    "Kepsnelius patiekite su koše ir pjaustytu agurku."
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
   ],
   "steps": [
    "Thaw the fish and pat it very dry. Put the potatoes on to boil in salted water (20 minutes).",
    "Soak the bread in a little water for 2 minutes and squeeze it out.",
    "Finely chop the fish with a knife (or pulse in a blender) with the onion and the bread. Mix in the egg, chopped dill, salt and pepper.",
    "With wet hands, shape small flat cakes.",
    "Fry in oil over a medium heat for 4 minutes per side until golden (or bake at 200 °C for 20 minutes, turning once).",
    "Serve with the boiled potatoes and dill."
   ],
   "steps_lt": [
    "Atšildykite žuvį ir gerai nusausinkite. Bulves pastatykite virti pasūdytame vandenyje (20 minučių).",
    "Duoną 2 minutes pamirkykite trupučiu vandens ir nuspauskite.",
    "Žuvį peiliu smulkiai sukapokite (ar trumpais impulsais sutrinkite trintuvu) su svogūnu ir duona. Įmaišykite kiaušinį, smulkintus krapus, druską ir pipirus.",
    "Drėgnomis rankomis suformuokite nedidelius plokščius kotletus.",
    "Kepkite aliejuje ant vidutinės ugnies po 4 minutes iš kiekvienos pusės, kol taps auksiniai (arba kepkite 200 °C orkaitėje 20 minučių, vieną kartą apvertę).",
    "Patiekite su virtomis bulvėmis ir krapais."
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
   ],
   "steps": [
    "Rinse the red lentils and cook them in 1.5 times their volume of water for 12–15 minutes, until soft and the water is absorbed. Let them cool a little.",
    "Grate the carrot finely and chop the onion. Fry them in 1 tablespoon of oil for 6 minutes until soft.",
    "Mix the lentils with the vegetables, the flour, salt, pepper and a pinch of cumin or paprika. The mixture should hold together; add a spoon more flour if it's too wet.",
    "With wet hands, shape small patties.",
    "Fry in oil for 3–4 minutes per side until crisp (or bake at 200 °C for 20 minutes, turning halfway).",
    "Serve with a cucumber and tomato salad."
   ],
   "steps_lt": [
    "Raudonuosius lęšius nuplaukite ir virkite 1,5 karto didesniame vandens kiekyje 12–15 minučių, kol suminkštės ir susigers vanduo. Šiek tiek atvėsinkite.",
    "Smulkiai sutarkuokite morką ir supjaustykite svogūną. Kepinkite juos šaukšte aliejaus 6 minutes, kol suminkštės.",
    "Lęšius sumaišykite su daržovėmis, miltais, druska, pipirais ir žiupsneliu kmynų ar paprikos. Masė turi laikytis; jei per drėgna, įberkite dar šaukštą miltų.",
    "Drėgnomis rankomis suformuokite nedidelius kotletus.",
    "Kepkite aliejuje po 3–4 minutes iš kiekvienos pusės, kol taps traškūs (arba 200 °C orkaitėje 20 minučių, įpusėjus apvertę).",
    "Patiekite su agurkų ir pomidorų salotomis."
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
   ],
   "steps": [
    "Heat the oven to 200 °C and oil a baking dish.",
    "Slice the zucchini and tomatoes into rounds and the pepper into strips.",
    "Arrange the vegetables in overlapping layers in the dish, seasoning each layer with salt, pepper and dried herbs.",
    "Whisk the egg with the sour cream and half of the grated cheese, and pour it over the vegetables.",
    "Sprinkle with the rest of the cheese and bake for 30–35 minutes until golden and the vegetables are soft.",
    "Let it stand for 5 minutes before serving."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 200 °C ir ištepkite kepimo indą aliejumi.",
    "Cukinijas ir pomidorus supjaustykite griežinėliais, papriką – juostelėmis.",
    "Daržoves sluoksniais, užleisdami vieną ant kitos, sudėkite į indą, kiekvieną sluoksnį pagardindami druska, pipirais ir džiovintomis žolelėmis.",
    "Kiaušinį išplakite su grietine ir puse tarkuoto sūrio ir užpilkite ant daržovių.",
    "Pabarstykite likusiu sūriu ir kepkite 30–35 minutes, kol paviršius taps auksinis, o daržovės suminkštės.",
    "Prieš patiekdami palikite pastovėti 5 minutes."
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
   ],
   "steps": [
    "Season the chicken with salt, pepper and paprika. Brown it skin-side down in a large pot or deep pan for 6–8 minutes, turn and brown 2 minutes more. Take it out.",
    "In the chicken fat, fry the chopped onion and grated carrot for 5 minutes.",
    "Add the finely shredded cabbage and fry for 5 minutes, stirring, until it starts to soften.",
    "Stir in the passata, a bay leaf and 100 ml of water per 2 servings. Put the chicken on top.",
    "Cover and simmer for 30 minutes until the chicken is cooked through and the cabbage is soft.",
    "Season to taste and serve with bread or boiled potatoes."
   ],
   "steps_lt": [
    "Vištieną pagardinkite druska, pipirais ir paprika. Dideliame puode ar gilioje keptuvėje apkepkite odele žemyn 6–8 minutes, apverskite ir kepkite dar 2 minutes. Išimkite.",
    "Vištienos riebaluose 5 minutes kepinkite pjaustytą svogūną ir tarkuotą morką.",
    "Sudėkite smulkiai supjaustytą kopūstą ir maišydami kepinkite 5 minutes, kol ims minkštėti.",
    "Įmaišykite pomidorų tyrę, įdėkite lauro lapą ir įpilkite 100 ml vandens 2 porcijoms. Ant viršaus sudėkite vištieną.",
    "Uždenkite ir troškinkite 30 minučių, kol vištiena iškeps, o kopūstai suminkštės.",
    "Pagardinkite pagal skonį ir patiekite su duona ar virtomis bulvėmis."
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
   ],
   "steps": [
    "Rinse the rice. Shred the cabbage finely, chop the onion and grate the carrot.",
    "Brown the mince in a large pot with 1 tablespoon of oil for 5 minutes, breaking it up with a spoon.",
    "Add the onion and carrot and fry for 5 minutes, then add the cabbage and fry 5 minutes more.",
    "Stir in the rice, passata, salt, pepper and a bay leaf, and add 150 ml of water per serving.",
    "Cover and simmer on a low heat for 25 minutes, stirring once or twice, until the rice is soft.",
    "Serve with a spoon of sour cream – it tastes just like balandėliai, without the rolling."
   ],
   "steps_lt": [
    "Nuplaukite ryžius. Smulkiai supjaustykite kopūstą, svogūną, sutarkuokite morką.",
    "Dideliame puode šaukšte aliejaus 5 minutes kepkite faršą, šaukštu jį trupindami.",
    "Sudėkite svogūną ir morką, kepinkite 5 minutes, tada sudėkite kopūstą ir kepinkite dar 5 minutes.",
    "Įmaišykite ryžius, pomidorų tyrę, druską, pipirus, įdėkite lauro lapą ir įpilkite 150 ml vandens porcijai.",
    "Uždenkite ir ant silpnos ugnies troškinkite 25 minutes, kartą ar du pamaišydami, kol ryžiai suminkštės.",
    "Patiekite su šaukštu grietinės – skonis kaip balandėlių, tik nereikia vynioti."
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
   "steps": [
    "Peel the potatoes. Boil about a fifth of them until soft, then mash. Finely grate the rest of the raw potatoes (the finest side of the grater).",
    "Squeeze the grated raw potato hard in a cloth or fine sieve over a bowl. Let the squeezed-out liquid stand for 10 minutes, pour off the water and keep the white starch at the bottom.",
    "Mix the squeezed potato with the mashed potato, the saved starch, the extra potato starch and 1 teaspoon of salt per kg. Knead until smooth and sticky.",
    "For the filling, mix the mince with half the onion (finely chopped), salt and pepper.",
    "With wet hands, flatten a palm-sized piece of dough, put a spoon of filling in the middle, close it and shape an oval 'zeppelin'. Seal well.",
    "Lower them into a large pot of salted boiling water, stir gently so they don't stick, and simmer for 25–30 minutes.",
    "Meanwhile fry the diced bacon with the rest of the onion, then stir in the sour cream. Serve the cepelinai with this sauce."
   ],
   "steps_lt": [
    "Nulupkite bulves. Maždaug penktadalį jų išvirkite ir sugrūskite. Likusias žalias bulves sutarkuokite smulkiausia tarkos puse.",
    "Tarkuotas žalias bulves stipriai nuspauskite per medžiagą ar tankų sietelį virš dubens. Išspaustą skystį palikite 10 minučių, nupilkite vandenį, o dugne likusį baltą krakmolą pasilikite.",
    "Nuspaustas bulves sumaišykite su grūstomis, pasilikusiu krakmolu, papildomu bulvių krakmolu ir arbatiniu šaukšteliu druskos kilogramui. Minkykite, kol masė taps vientisa ir lipni.",
    "Įdarui faršą sumaišykite su puse smulkiai pjaustyto svogūno, druska ir pipirais.",
    "Drėgnomis rankomis suplokite delno dydžio tešlos gabalą, į vidurį dėkite šaukštą įdaro, užverskite ir suformuokite pailgą „cepeliną“. Gerai užspauskite.",
    "Sudėkite į didelį puodą pasūdyto verdančio vandens, atsargiai pamaišykite, kad neprikibtų, ir virkite 25–30 minučių.",
    "Tuo metu pakepinkite kubeliais pjaustytą šoninę su likusiu svogūnu, tada įmaišykite grietinę. Cepelinus patiekite su šiuo padažu."
   ],
   "tip": "Floury potatoes work best. Grated potato turns grey quickly – work fast, or grate into a bowl with a little lemon juice.",
   "tip_lt": "Geriausiai tinka miltingos bulvės. Tarkuotos bulvės greitai pajuosta – dirbkite greitai arba tarkuokite į dubenį su trupučiu citrinos sulčių.",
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
   ],
   "steps": [
    "Put the rice on to cook in twice its volume of salted water (15–18 minutes).",
    "Chop the onion and pepper. Fry them in 1 tablespoon of oil for 6 minutes.",
    "Add a crushed garlic clove if you have one, 1 teaspoon of paprika, a pinch of cumin and chilli (if you like it hot), and fry for 30 seconds.",
    "Add the drained beans, corn and passata with 50 ml of water. Simmer for 15 minutes until thick.",
    "Season with salt, pepper and a pinch of sugar. Serve over the rice."
   ],
   "steps_lt": [
    "Ryžius pastatykite virti dvigubame kiekyje pasūdyto vandens (15–18 minučių).",
    "Supjaustykite svogūną ir papriką. Kepinkite juos šaukšte aliejaus 6 minutes.",
    "Jei turite, įdėkite sutraiškytą česnako skiltelę, arbatinį šaukštelį paprikos, žiupsnelį kmynų ir čili (jei mėgstate aštriai) ir kepinkite 30 sekundžių.",
    "Sudėkite nusunktas pupeles, kukurūzus ir pomidorų tyrę, įpilkite 50 ml vandens. Troškinkite 15 minučių, kol sutirštės.",
    "Pagardinkite druska, pipirais ir žiupsneliu cukraus. Patiekite su ryžiais."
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
   "eq": [],
   "steps": [
    "Put the curd in a bowl and loosen it with a fork (add a spoon of milk or yogurt if it is dry).",
    "If the cranberries are frozen, thaw them for a few minutes. Crush them lightly with a fork so they release their juice.",
    "Spoon the cranberries over the curd and drizzle with honey."
   ],
   "steps_lt": [
    "Varškę sudėkite į dubenėlį ir supurenkite šakute (jei sausa, įpilkite šaukštą pieno ar jogurto).",
    "Jei spanguolės šaldytos, kelias minutes atšildykite. Šakute lengvai jas sutraiškykite, kad išsiskirtų sultys.",
    "Užberkite spanguoles ant varškės ir apšlakstykite medumi."
   ]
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
   "eq": [],
   "steps": [
    "Check the prunes for stones and open each one up along the side.",
    "Push half a walnut into each prune and press it closed.",
    "Eat as a snack – great with a cup of tea."
   ],
   "steps_lt": [
    "Patikrinkite, ar slyvose nėra kauliukų, ir kiekvieną praskleiskite iš šono.",
    "Į kiekvieną slyvą įspauskite pusę graikinio riešuto ir suspauskite.",
    "Valgykite kaip užkandį – puikiai tinka prie arbatos."
   ]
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
   ],
   "steps": [
    "Break the biscuits into a large bowl in pieces about the size of a fingernail.",
    "Melt the butter with the condensed milk and cocoa over a low heat, stirring until smooth. (Microwave: 1 minute at medium power, stirring halfway.)",
    "Pour it over the biscuits and stir until every piece is coated.",
    "Tip onto cling film or baking paper, shape a firm log and wrap it up. Chill for at least 3 hours, best overnight.",
    "Cut into slices about 1.5 cm thick."
   ],
   "steps_lt": [
    "Sausainius sulaužykite į didelį dubenį maždaug nago dydžio gabalėliais.",
    "Ant silpnos ugnies ištirpinkite sviestą su sutirštintu pienu ir kakava, maišykite, kol masė taps vientisa. (Mikrobangų krosnelėje: 1 minutę vidutine galia, įpusėjus pamaišykite.)",
    "Užpilkite ant sausainių ir maišykite, kol visi gabalėliai pasidengs mase.",
    "Išverskite ant maistinės plėvelės ar kepimo popieriaus, suformuokite tvirtą ritinį ir suvyniokite. Šaldytuve laikykite bent 3 valandas, geriausia – per naktį.",
    "Supjaustykite maždaug 1,5 cm storio riekelėmis."
   ],
   "tip": "Make it the day before: a well-set lazy cake slices neatly.",
   "tip_lt": "Pasigaminkite dieną prieš: gerai sustingęs tinginys gražiau pjaustosi."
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
   "steps": [
    "Whisk the egg with the milk, a pinch of salt and a teaspoon of sugar. Add the flour little by little, whisking, until the batter is smooth and runny, like single cream. Leave for 10 minutes.",
    "Heat a frying pan over a medium heat and wipe it with a little oil. Pour in a thin layer of batter, tilting the pan to spread it.",
    "Fry for about 1 minute until the edges lift, flip and fry for 30 seconds more. Repeat with the rest of the batter.",
    "Melt the chocolate over a pan of hot water or in the microwave in short bursts. Slice the bananas.",
    "Fill each pancake with banana slices, fold it into four and drizzle with the chocolate."
   ],
   "steps_lt": [
    "Kiaušinį išplakite su pienu, žiupsneliu druskos ir arbatiniu šaukšteliu cukraus. Plakdami po truputį berkite miltus, kol tešla bus vientisa ir skysta kaip grietinėlė. Palikite 10 minučių.",
    "Keptuvę įkaitinkite ant vidutinės ugnies ir patepkite trupučiu aliejaus. Įpilkite ploną sluoksnį tešlos ir, pakreipdami keptuvę, paskleiskite.",
    "Kepkite apie 1 minutę, kol kraštai ims kilti, apverskite ir kepkite dar 30 sekundžių. Taip iškepkite visą tešlą.",
    "Šokoladą ištirpinkite virš puodo su karštu vandeniu arba mikrobangų krosnelėje trumpais intervalais. Bananus supjaustykite griežinėliais.",
    "Ant kiekvieno blyno dėkite bananų griežinėlių, sulankstykite ketvirčiu ir apšlakstykite šokoladu."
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
   ],
   "steps": [
    "Heat the oven to 190 °C. Peel and core the apples, cut them into chunks and spread them in a baking dish. Sprinkle with a little cinnamon and a third of the sugar.",
    "Rub the cold butter into the flour with your fingertips until it looks like breadcrumbs. Stir in the oats and the rest of the sugar.",
    "Scatter the crumble evenly over the apples.",
    "Bake for 30–35 minutes, until golden on top and bubbling at the edges. (Air fryer: 170 °C, 20–25 minutes.) Serve warm, with yogurt or ice cream if you like."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 190 °C. Obuolius nulupkite, išimkite sėklalizdžius, supjaustykite gabalėliais ir paskleiskite kepimo inde. Pabarstykite trupučiu cinamono ir trečdaliu cukraus.",
    "Šaltą sviestą pirštais sutrinkite su miltais, kol masė taps panaši į džiūvėsėlius. Įmaišykite avižinius dribsnius ir likusį cukrų.",
    "Trupinius tolygiai paberkite ant obuolių.",
    "Kepkite 30–35 minutes, kol viršus taps auksinis, o kraštuose obuoliai ims burbuliuoti. (Karšto oro gruzdintuvėje: 170 °C, 20–25 minutes.) Patiekite šiltą, jei norite – su jogurtu ar ledais."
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
   ],
   "steps": [
    "Heat the oven to 175 °C and line a loaf tin with baking paper.",
    "Mash the bananas with a fork. Beat in the egg, the sugar and the melted butter.",
    "Fold in the flour with a teaspoon of baking powder and a pinch each of salt and cinnamon, then the chopped walnuts. Don't overmix.",
    "Pour into the tin and bake for 50–55 minutes, until a skewer comes out clean. Leave in the tin for 10 minutes, then cool on a rack."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 175 °C, keksinę formą išklokite kepimo popieriumi.",
    "Bananus sutrinkite šakute. Įmuškite kiaušinį, suberkite cukrų, supilkite ištirpintą sviestą ir išmaišykite.",
    "Įmaišykite miltus su arbatiniu šaukšteliu kepimo miltelių ir po žiupsnelį druskos bei cinamono, tada – smulkintus graikinius riešutus. Ilgai nemaišykite.",
    "Supilkite į formą ir kepkite 50–55 minutes, kol įsmeigtas medinis pagaliukas išlįs sausas. Palaikykite formoje 10 minučių, tada atvėsinkite ant grotelių."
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
   ],
   "steps": [
    "Heat the oven to 180 °C and put paper cases in a muffin tin.",
    "Mix the flour, cocoa, sugar, a teaspoon of baking powder and a pinch of salt.",
    "Whisk the egg with the milk and the melted butter, pour into the dry mix and stir only until combined. Fold in the chopped chocolate.",
    "Fill the cases two-thirds full and bake for 18–20 minutes, until they spring back when pressed. (Air fryer: 160 °C, 12–14 minutes.)"
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 180 °C, į keksiukų formą sudėkite popierines formeles.",
    "Sumaišykite miltus, kakavą, cukrų, arbatinį šaukštelį kepimo miltelių ir žiupsnelį druskos.",
    "Kiaušinį išplakite su pienu ir ištirpintu sviestu, supilkite į sausus produktus ir maišykite tik tol, kol susijungs. Įmaišykite susmulkintą šokoladą.",
    "Formeles pripildykite iki dviejų trečdalių ir kepkite 18–20 minučių, kol paspausti keksiukai atšoks. (Karšto oro gruzdintuvėje: 160 °C, 12–14 minučių.)"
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
   "steps": [
    "Mash the curd with a fork until smooth. Mix in the egg, the sugar, a pinch of salt and half a teaspoon of baking soda.",
    "Add the flour and stir to a soft, slightly sticky dough.",
    "Heat about 3 cm of oil in a small, deep pan to 170 °C (a piece of dough should sizzle and rise straight away).",
    "With two teaspoons, drop walnut-sized balls into the oil and fry for 3–4 minutes, turning, until deep golden. Drain on paper towels and dust with sugar."
   ],
   "steps_lt": [
    "Varškę sutrinkite šakute iki vientisos masės. Įmaišykite kiaušinį, cukrų, žiupsnelį druskos ir pusę arbatinio šaukštelio sodos.",
    "Suberkite miltus ir išmaišykite minkštą, šiek tiek lipnią tešlą.",
    "Nedideliame giliame puode įkaitinkite apie 3 cm aliejaus iki 170 °C (įmestas tešlos gabalėlis turi iškart šnypšti ir iškilti).",
    "Dviem arbatiniais šaukšteliais dėkite graikinio riešuto dydžio rutuliukus į aliejų ir kepkite 3–4 minutes vartydami, kol taps tamsiai auksiniai. Sudėkite ant popierinio rankšluosčio ir pabarstykite cukrumi."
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
   ],
   "steps": [
    "Rinse the rice and put it in a pan with the milk, the sugar and a pinch of salt.",
    "Bring to the boil, then simmer on the lowest heat for 30–35 minutes, stirring often so it doesn't stick, until creamy and the rice is soft.",
    "Add a little vanilla if you have it. Serve warm or cold with a spoonful of jam."
   ],
   "steps_lt": [
    "Ryžius nuplaukite ir sudėkite į puodą su pienu, cukrumi ir žiupsneliu druskos.",
    "Užvirinkite, tada ant mažiausios ugnies virkite 30–35 minutes dažnai maišydami, kad neprisviltų, kol masė taps kreminė, o ryžiai – minkšti.",
    "Jei turite, įdėkite truputį vanilės. Patiekite šiltą ar šaltą su šaukštu uogienės."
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
   ],
   "steps": [
    "In a pan, mix the cocoa, sugar and starch, then whisk in a quarter of the milk until there are no lumps.",
    "Add the rest of the milk and bring to the boil over a medium heat, whisking all the time.",
    "When it thickens, cook for 1 more minute, take off the heat and stir in the chopped chocolate until it melts.",
    "Pour into cups and leave to cool. Eat warm or chilled."
   ],
   "steps_lt": [
    "Puode sumaišykite kakavą, cukrų ir krakmolą, tada įpylę ketvirtadalį pieno išplakite, kad neliktų gumulėlių.",
    "Supilkite likusį pieną ir ant vidutinės ugnies užvirinkite nuolat plakdami.",
    "Masei sutirštėjus virkite dar 1 minutę, nukelkite nuo ugnies ir įmaišykite susmulkintą šokoladą, kol ištirps.",
    "Supilkite į puodelius ir atvėsinkite. Valgykite šiltą arba atšaldytą."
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
   "eq": [],
   "steps": [
    "Thaw the berries (or warm them for a minute in a pan or the microwave) and sweeten them with half the honey.",
    "Stir the rest of the honey into the yogurt.",
    "In glasses, layer crumbled biscuits, yogurt and berries, then repeat.",
    "Eat straight away while the biscuits are crunchy, or chill for an hour so they soften like cake."
   ],
   "steps_lt": [
    "Uogas atšildykite (arba minutę pašildykite keptuvėje ar mikrobangų krosnelėje) ir pasaldinkite puse medaus.",
    "Į jogurtą įmaišykite likusį medų.",
    "Stiklinėse sluoksniais dėkite trupintus sausainius, jogurtą ir uogas, tada pakartokite.",
    "Valgykite iškart, kol sausainiai traškūs, arba valandą palaikykite šaldytuve, kad suminkštėtų kaip pyragas."
   ]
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
   ],
   "steps": [
    "Warm the berries with the sugar in a small pan for 3–4 minutes, until juicy. (Microwave: 1–2 minutes.)",
    "Scoop the ice cream into bowls and spoon the warm berries over it."
   ],
   "steps_lt": [
    "Uogas su cukrumi pašildykite nedideliame puode 3–4 minutes, kol išsiskirs sultys. (Mikrobangų krosnelėje: 1–2 minutes.)",
    "Ledus sudėkite į dubenėlius ir užpilkite šiltomis uogomis."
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
   ],
   "steps": [
    "Peel and slice the bananas and freeze them in a bag or box for at least 4 hours (overnight is easiest).",
    "Blend the frozen slices with the cocoa, scraping down the sides, until smooth and creamy like soft-serve ice cream. Add a spoonful of milk if the blender struggles.",
    "Eat straight away, or freeze for 30 minutes so you can scoop it."
   ],
   "steps_lt": [
    "Bananus nulupkite, supjaustykite griežinėliais ir užšaldykite maišelyje ar dėžutėje bent 4 valandoms (paprasčiausia – per naktį).",
    "Sušalusius griežinėlius sutrinkite su kakava, nubraukdami masę nuo sienelių, kol ji taps vientisa ir kreminė kaip minkšti ledai. Jei trintuvui sunku, įpilkite šaukštą pieno.",
    "Valgykite iškart arba palaikykite šaldiklyje 30 minučių, kad galėtumėte semti rutuliukus."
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
   ],
   "steps": [
    "Heat the oven to 200 °C. Cut each banana lengthways through the skin on one side, without cutting through the skin underneath.",
    "Push pieces of chocolate into the cut and wrap each banana loosely in foil.",
    "Bake for 10–12 minutes, until the chocolate melts and the banana is soft. (Air fryer: 180 °C, 8 minutes.) Eat with a spoon straight from the skin."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 200 °C. Kiekvieną bananą kartu su žievele įpjaukite išilgai iš vienos pusės, neperpjaudami apatinės žievelės.",
    "Į įpjovą prikaišiokite šokolado gabalėlių ir kiekvieną bananą laisvai suvyniokite į foliją.",
    "Kepkite 10–12 minučių, kol šokoladas ištirps, o bananas suminkštės. (Karšto oro gruzdintuvėje: 180 °C, 8 minutes.) Valgykite šaukšteliu tiesiai iš žievelės."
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
   ],
   "steps": [
    "Thaw the pastry for 30 minutes. Heat the oven to 200 °C and line a tray with baking paper.",
    "Peel and core the apples, dice them small and mix with the sugar and a pinch of cinnamon.",
    "Cut the pastry into squares about 10 cm across. Put a spoonful of apple in the middle of each, fold into a triangle and press the edges with a fork. Make a small cut on top.",
    "Bake for 18–20 minutes, until puffed and golden. (Air fryer: 180 °C, 12–14 minutes.)"
   ],
   "steps_lt": [
    "Tešlą atšildykite 30 minučių. Įkaitinkite orkaitę iki 200 °C, skardą išklokite kepimo popieriumi.",
    "Obuolius nulupkite, išimkite sėklalizdžius, supjaustykite mažais kubeliais ir sumaišykite su cukrumi ir žiupsneliu cinamono.",
    "Tešlą supjaustykite maždaug 10 cm kvadratais. Ant kiekvieno vidurio dėkite šaukštą obuolių, užlenkite trikampiu ir kraštus prispauskite šakute. Viršuje padarykite nedidelę įpjovą.",
    "Kepkite 18–20 minučių, kol išsipūs ir taps auksinės. (Karšto oro gruzdintuvėje: 180 °C, 12–14 minučių.)"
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
   ],
   "steps": [
    "Thaw the pastry for 30 minutes. Heat the oven to 200 °C and line a tray with baking paper.",
    "Roll the pastry out a little and cut it into long triangles.",
    "Put a teaspoon of thick jam on the wide end of each triangle, roll it up towards the point and bend it into a crescent.",
    "Brush with beaten egg and bake for 15–18 minutes, until golden. (Air fryer: 180 °C, 10–12 minutes.)"
   ],
   "steps_lt": [
    "Tešlą atšildykite 30 minučių. Įkaitinkite orkaitę iki 200 °C, skardą išklokite kepimo popieriumi.",
    "Tešlą šiek tiek iškočiokite ir supjaustykite ilgais trikampiais.",
    "Ant kiekvieno trikampio plačiojo krašto dėkite arbatinį šaukštelį tirštos uogienės, susukite smailiojo galo link ir palenkite ragaliu.",
    "Aptepkite išplaktu kiaušiniu ir kepkite 15–18 minučių, kol taps auksiniai. (Karšto oro gruzdintuvėje: 180 °C, 10–12 minučių.)"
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
   ],
   "steps": [
    "Heat the oven to 170 °C. Crush the biscuits, mix them with the melted butter and press into the bottom of a tin lined with baking paper.",
    "Mash the curd until smooth (or blend it). Beat in the eggs, sugar, sour cream, semolina and a little vanilla or lemon zest if you have it.",
    "Pour over the biscuit base and smooth the top.",
    "Bake for 45–50 minutes, until set but still a little wobbly in the middle. Turn off the oven and leave it inside with the door ajar for 15 minutes, then chill for a few hours."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 170 °C. Sausainius sutrupinkite, sumaišykite su ištirpintu sviestu ir suspauskite kepimo popieriumi išklotos formos dugne.",
    "Varškę sutrinkite iki vientisos masės (arba trintuvu). Įmaišykite kiaušinius, cukrų, grietinę, manų kruopas ir, jei turite, truputį vanilės ar citrinos žievelės.",
    "Supilkite ant sausainių pagrindo ir išlyginkite.",
    "Kepkite 45–50 minučių, kol sustings, bet viduryje dar šiek tiek virpės. Išjunkite orkaitę ir palikite joje pravertomis durelėmis 15 minučių, tada kelioms valandoms padėkite į šaldytuvą."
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
   ],
   "steps": [
    "Heat the oven to 175 °C and line a tin with baking paper. Finely grate the carrots.",
    "Beat the eggs with most of the sugar until pale, then beat in a little oil (about a tablespoon per egg).",
    "Fold in the flour with a teaspoon of baking powder and a good pinch of cinnamon, then the carrots and the chopped walnuts. Pour into the tin.",
    "Bake for 40–45 minutes, until a skewer comes out clean, and let it cool.",
    "Mash the curd with the rest of the sugar until creamy, spread it over the cake and chill for 30 minutes."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 175 °C, formą išklokite kepimo popieriumi. Morkas smulkiai sutarkuokite.",
    "Kiaušinius išplakite su didžiąja dalimi cukraus, kol pašviesės, tada įmaišykite truputį aliejaus (apie šaukštą vienam kiaušiniui).",
    "Įmaišykite miltus su arbatiniu šaukšteliu kepimo miltelių ir geru žiupsniu cinamono, tada – morkas ir smulkintus graikinius riešutus. Supilkite į formą.",
    "Kepkite 40–45 minutes, kol įsmeigtas medinis pagaliukas išlįs sausas, ir atvėsinkite.",
    "Varškę sutrinkite su likusiu cukrumi iki kreminės masės, aptepkite pyragą ir 30 minučių palaikykite šaldytuve."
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
   ],
   "steps": [
    "Heat the oven to 180 °C and line a tray with baking paper.",
    "Beat the soft butter with the sugar, then mix in the egg.",
    "Stir in the oats, the flour, half a teaspoon of baking powder, a pinch of salt and the raisins.",
    "Put heaped teaspoons on the tray with space between them and flatten them a little. Bake for 12–15 minutes, until golden at the edges. (Air fryer: 160 °C, 8–10 minutes.) They firm up as they cool."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 180 °C, skardą išklokite kepimo popieriumi.",
    "Minkštą sviestą ištrinkite su cukrumi, tada įmaišykite kiaušinį.",
    "Įmaišykite avižinius dribsnius, miltus, pusę arbatinio šaukštelio kepimo miltelių, žiupsnelį druskos ir razinas.",
    "Ant skardos dėkite po kaupiną arbatinį šaukštelį masės, palikdami tarpus, ir šiek tiek suplokite. Kepkite 12–15 minučių, kol kraštai taps auksiniai. (Karšto oro gruzdintuvėje: 160 °C, 8–10 minučių.) Atvėsę sausainiai sutvirtėja."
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
   ],
   "steps": [
    "Heat the oven to 180 °C. Line a tin (about 22 cm for 6 servings) with baking paper and scatter the berries over the bottom, still frozen.",
    "Beat the eggs with the sugar for 5 minutes, until pale, thick and doubled in volume.",
    "Sift in the flour with a pinch of baking powder and fold it in gently, keeping in as much air as possible. Pour over the berries.",
    "Bake for 30–35 minutes, until golden and a skewer comes out clean. Let it cool a little and turn it out berry side up."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 180 °C. Formą (apie 22 cm 6 porcijoms) išklokite kepimo popieriumi ir ant dugno paberkite dar sušalusias uogas.",
    "Kiaušinius su cukrumi plakite 5 minutes, kol masė pašviesės, sutirštės ir padvigubės.",
    "Persijokite miltus su žiupsneliu kepimo miltelių ir atsargiai įmaišykite, stengdamiesi išlaikyti kuo daugiau oro. Užpilkite ant uogų.",
    "Kepkite 30–35 minutes, kol paviršius taps auksinis, o įsmeigtas medinis pagaliukas išlįs sausas. Šiek tiek atvėsinkite ir apverskite uogomis į viršų."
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
   ],
   "steps": [
    "In a mug, mix the cocoa and sugar with a splash of the milk to a smooth paste.",
    "Heat the rest of the milk until steaming but not boiling (microwave: about 2 minutes) and stir it in."
   ],
   "steps_lt": [
    "Puodelyje sumaišykite kakavą ir cukrų su trupučiu pieno iki vientisos tyrelės.",
    "Likusį pieną įkaitinkite, kol garuos, bet neužvirs (mikrobangų krosnelėje – apie 2 minutes), ir įmaišykite."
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
   ],
   "steps": [
    "Mix the flour with a pinch of salt. Add the egg yolks (or the whole egg), the sour cream and a tablespoon of vodka or vinegar if you have it, and knead a firm, smooth dough. Cover with a bowl and leave for 20 minutes.",
    "Roll the dough out very thinly, almost see-through. Cut it into strips about 3 × 10 cm, make a slit in the middle of each and pull one end through it.",
    "Heat 3–4 cm of oil to 175 °C and fry a few at a time for 30–60 seconds per side, until pale golden.",
    "Drain on paper towels and dust generously with icing sugar (or sugar ground in a spice mill)."
   ],
   "steps_lt": [
    "Miltus sumaišykite su žiupsneliu druskos. Įdėkite kiaušinių trynius (arba visą kiaušinį), grietinę ir, jei turite, šaukštą degtinės ar acto, ir užminkykite standžią, glotnią tešlą. Uždengę dubeniu palikite 20 minučių.",
    "Tešlą iškočiokite labai plonai, beveik permatomai. Supjaustykite maždaug 3 × 10 cm juostelėmis, kiekvienos viduryje padarykite įpjovą ir vieną galą perverkite pro ją.",
    "Įkaitinkite 3–4 cm aliejaus iki 175 °C ir kepkite po kelis 30–60 sekundžių iš kiekvienos pusės, kol taps šviesiai auksiniai.",
    "Sudėkite ant popierinio rankšluosčio ir gausiai apibarstykite cukraus pudra (arba prieskonių malūnėliu sumaltu cukrumi)."
   ],
   "tip": "A Shrovetide (Užgavėnės) classic. They keep crisp for days in a tin.",
   "tip_lt": "Užgavėnių klasika. Skardinėje dėžutėje traškūs išlieka kelias dienas."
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
   "steps": [
    "Warm the milk until lukewarm, stir in the yeast and a teaspoon of the sugar and leave for 10 minutes, until foamy.",
    "Mix the flour with the rest of the sugar and a pinch of salt. Add the yeasty milk, the egg and the soft butter and knead for 8–10 minutes to a smooth, soft dough. Cover and leave in a warm place for about an hour, until doubled.",
    "Roll out 1.5 cm thick and cut circles about 7 cm across. Leave them on a floured board to rise for another 20–30 minutes.",
    "Heat 4 cm of oil to 170 °C and fry 2–3 at a time for 1–2 minutes per side, until golden. Drain on paper towels.",
    "Make a cut in the side, fill with jam using a piping bag or a small spoon, and roll in sugar."
   ],
   "steps_lt": [
    "Pieną pašildykite iki drungno, įmaišykite mieles ir arbatinį šaukštelį cukraus ir palikite 10 minučių, kol suputos.",
    "Miltus sumaišykite su likusiu cukrumi ir žiupsneliu druskos. Supilkite pieną su mielėmis, įmuškite kiaušinį, įdėkite minkštą sviestą ir minkykite 8–10 minučių, kol tešla taps glotni ir minkšta. Uždengtą palikite šiltoje vietoje maždaug valandai, kol padvigubės.",
    "Iškočiokite 1,5 cm storio sluoksnį ir išspauskite maždaug 7 cm skersmens skrituliukus. Ant miltais pabarstytos lentos leiskite pakilti dar 20–30 minučių.",
    "Įkaitinkite 4 cm aliejaus iki 170 °C ir kepkite po 2–3 spurgas 1–2 minutes iš kiekvienos pusės, kol taps auksinės. Sudėkite ant popierinio rankšluosčio.",
    "Šone padarykite įpjovą, konditeriniu maišeliu ar mažu šaukšteliu pripildykite uogienės ir apvoliokite cukruje."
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
   ],
   "steps": [
    "Soak the gelatine in 2 tablespoons of cold water for 10 minutes.",
    "Heat the cream and milk with the sugar and a little vanilla until hot but not boiling. Take off the heat and stir in the gelatine until it dissolves.",
    "Pour into cups or glasses and chill for at least 4 hours, until set.",
    "Warm the berries with a spoonful of sugar for a few minutes until juicy, let them cool and spoon them over the set cream."
   ],
   "steps_lt": [
    "Želatiną 10 minučių pamirkykite 2 šaukštuose šalto vandens.",
    "Grietinėlę ir pieną su cukrumi ir trupučiu vanilės įkaitinkite, kol taps karšti, bet neužvirs. Nukelkite nuo ugnies ir įmaišykite želatiną, kol ištirps.",
    "Supilkite į puodelius ar taures ir šaldytuve laikykite bent 4 valandas, kol sustings.",
    "Uogas su šaukštu cukraus kelias minutes pašildykite, kol išsiskirs sultys, atvėsinkite ir užpilkite ant sustingusios grietinėlės."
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
   "eq": [],
   "steps": [
    "Thaw the berries and sweeten them with half the sugar.",
    "Whip the well-chilled cream (30 % fat or more) with the rest of the sugar until soft peaks form.",
    "Spoon the berries into glasses and top with the cream."
   ],
   "steps_lt": [
    "Uogas atšildykite ir pasaldinkite puse cukraus.",
    "Gerai atšaldytą grietinėlę (bent 30 % riebumo) išplakite su likusiu cukrumi, kol susidarys minkštos viršūnėlės.",
    "Uogas sudėkite į taures ir uždėkite grietinėlės."
   ]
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
   ],
   "steps": [
    "Mix the flour with the sugar, a pinch of salt and half a teaspoon of baking soda. Add the egg, the sour cream and the soft butter and knead a soft dough. Chill for 30 minutes.",
    "Heat the oven to 190 °C. Roll the dough out 3–4 mm thick, cut it into thin strips about 1 × 6 cm and spread them on a tray lined with baking paper.",
    "Bake for 12–15 minutes, until golden and crisp. (Air fryer: 180 °C, 8–10 minutes, in batches.) Let them cool and break them up a little.",
    "Warm the honey until runny, mix it with the pastry pieces and the poppy seeds and pile them up into a heap on a plate.",
    "Leave for a few hours so the honey sets, and break off pieces to serve."
   ],
   "steps_lt": [
    "Miltus sumaišykite su cukrumi, žiupsneliu druskos ir puse arbatinio šaukštelio sodos. Įmuškite kiaušinį, įdėkite grietinę ir minkštą sviestą ir užminkykite minkštą tešlą. 30 minučių palaikykite šaldytuve.",
    "Įkaitinkite orkaitę iki 190 °C. Tešlą iškočiokite 3–4 mm storio, supjaustykite plonomis maždaug 1 × 6 cm juostelėmis ir paskleiskite kepimo popieriumi išklotoje skardoje.",
    "Kepkite 12–15 minučių, kol taps auksinės ir traškios. (Karšto oro gruzdintuvėje: 180 °C, 8–10 minučių, keliomis partijomis.) Atvėsinkite ir šiek tiek sulaužykite.",
    "Medų pašildykite, kad taptų skystas, sumaišykite su tešlos gabalėliais ir aguonomis ir lėkštėje sukraukite kauburiu.",
    "Palikite kelioms valandoms, kad medus sustingtų, ir patiekite laužydami gabalėliais."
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
   ],
   "steps": [
    "Peel and core the apples and cut them into thick wedges.",
    "Melt the butter in a frying pan, add the apples and fry for 3–4 minutes over a medium heat.",
    "Sprinkle with the sugar and a pinch of cinnamon and cook for 3–5 minutes more, turning, until the apples are soft and glazed with caramel.",
    "Serve warm with a scoop of ice cream."
   ],
   "steps_lt": [
    "Obuolius nulupkite, išimkite sėklalizdžius ir supjaustykite storomis skiltelėmis.",
    "Keptuvėje ištirpinkite sviestą, sudėkite obuolius ir kepkite 3–4 minutes ant vidutinės ugnies.",
    "Pabarstykite cukrumi ir žiupsneliu cinamono ir kepkite dar 3–5 minutes vartydami, kol obuoliai suminkštės ir pasidengs karamele.",
    "Patiekite šiltus su ledų rutuliuku."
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
   ],
   "steps": [
    "Heat the oven to 180 °C and line a square tin with baking paper.",
    "Melt the chocolate with the butter over a pan of hot water or in the microwave in short bursts, and let it cool a little.",
    "Whisk the eggs with the sugar until slightly foamy, then stir in the chocolate. Fold in the flour, the cocoa and a pinch of salt.",
    "Pour into the tin and bake for 20–25 minutes: the top should be set but a skewer should still come out a little sticky. Cool completely before cutting into squares."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 180 °C, kvadratinę formą išklokite kepimo popieriumi.",
    "Šokoladą su sviestu ištirpinkite virš puodo su karštu vandeniu arba mikrobangų krosnelėje trumpais intervalais ir šiek tiek atvėsinkite.",
    "Kiaušinius išplakite su cukrumi, kol šiek tiek suputos, tada įmaišykite šokoladą. Atsargiai įmaišykite miltus, kakavą ir žiupsnelį druskos.",
    "Supilkite į formą ir kepkite 20–25 minutes: viršus turi sustingti, o įsmeigtas pagaliukas – išlįsti dar šiek tiek lipnus. Prieš pjaustydami kvadratėliais visiškai atvėsinkite."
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
   ],
   "steps": [
    "Blend the curd or press it through a sieve until very smooth. Mix in the soft butter, the sugar and a little vanilla.",
    "On a board lined with baking paper, shape small bars about 2 × 7 cm and freeze them for 30 minutes, until firm.",
    "Melt the chocolate over hot water or in the microwave in short bursts.",
    "Dip the cold bars into the chocolate with a fork, let the excess drip off and put them back on the paper. Keep them in the fridge and eat within 3 days."
   ],
   "steps_lt": [
    "Varškę sutrinkite trintuvu arba pertrinkite per sietelį, kol taps labai vientisa. Įmaišykite minkštą sviestą, cukrų ir truputį vanilės.",
    "Ant kepimo popieriumi išklotos lentelės suformuokite mažus maždaug 2 × 7 cm batonėlius ir 30 minučių palaikykite šaldiklyje, kol sutvirtės.",
    "Šokoladą ištirpinkite virš karšto vandens arba mikrobangų krosnelėje trumpais intervalais.",
    "Šakute panardinkite šaltus batonėlius į šokoladą, leiskite pertekliui nuvarvėti ir vėl padėkite ant popieriaus. Laikykite šaldytuve ir suvalgykite per 3 dienas."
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
   ],
   "steps": [
    "Cut the rye bread into sticks about 1 cm thick.",
    "Fry them in a few tablespoons of oil over a medium heat for 2–3 minutes per side, until crisp.",
    "Rub the hot sticks with a cut garlic clove, or toss them with crushed garlic, and sprinkle with salt.",
    "For the dip, mix the mayonnaise with the finely grated cheese and a little crushed garlic."
   ],
   "steps_lt": [
    "Ruginę duoną supjaustykite maždaug 1 cm storio lazdelėmis.",
    "Kepkite keliuose šaukštuose aliejaus ant vidutinės ugnies po 2–3 minutes iš kiekvienos pusės, kol taps traškios.",
    "Karštas lazdeles patrinkite perpjauta česnako skiltele arba apmaišykite su spaustu česnaku ir pabarstykite druska.",
    "Padažui sumaišykite majonezą su smulkiai tarkuotu sūriu ir trupučiu spausto česnako."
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
   "eq": [],
   "steps": [
    "Break off a quarter of a bar (about 25 g) and enjoy it slowly, with tea or coffee."
   ],
   "steps_lt": [
    "Atsilaužkite ketvirtadalį plytelės (apie 25 g) ir neskubėdami mėgaukitės su arbata ar kava."
   ]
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
   "eq": [],
   "steps": [
    "Pour a small bowl (about 40 g, a third of a bag) instead of eating from the bag: it's easier to stop."
   ],
   "steps_lt": [
    "Įsiberkite nedidelį dubenėlį (apie 40 g, trečdalį pakelio), o ne valgykite iš pakelio – taip lengviau sustoti."
   ]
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
   "eq": [],
   "steps": [
    "Scoop two balls (about 120 ml) into a bowl. Top with berries, jam or a few nuts if you have them."
   ],
   "steps_lt": [
    "Į dubenėlį įsidėkite du rutuliukus (apie 120 ml). Jei turite, papuoškite uogomis, uogiene ar keliais riešutais."
   ]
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
   "eq": [],
   "steps": [
    "Pour a glass of cold milk and have 4–5 biscuits with it. Dunking is allowed."
   ],
   "steps_lt": [
    "Įsipilkite stiklinę šalto pieno ir užsikąskite 4–5 sausainiais. Mirkyti galima."
   ]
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
   "eq": [],
   "steps": [
    "Pour a third of a 90 g bag into a big bowl: popcorn is light, so it goes a long way."
   ],
   "steps_lt": [
    "Į didelį dubenį įsiberkite trečdalį 90 g pakelio – spragėsiai lengvi, tad jų užtenka ilgam."
   ]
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
   "eq": [],
   "steps": [
    "Cut a 40 g piece of halva and serve it with a cup of black tea."
   ],
   "steps_lt": [
    "Atsipjaukite 40 g gabalėlį chalvos ir patiekite su puodeliu juodos arbatos."
   ]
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
   "eq": [],
   "steps": [
    "Pour a handful (about 30 g) into a bowl: light, crunchy and a favourite with children."
   ],
   "steps_lt": [
    "Įsiberkite saują (apie 30 g) į dubenėlį – lengvos, traškios ir mėgstamos vaikų."
   ]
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
   ],
   "steps": [
    "Rinse the millet in a sieve, then pour boiling water over it: this takes away any bitterness.",
    "Put it in a pan with the milk, the same amount of water and a pinch of salt. Bring to the boil and simmer on a low heat for 15–20 minutes, stirring now and then, until soft.",
    "Meanwhile dice the apple and stir it in for the last 5 minutes.",
    "Serve with a drizzle of honey and a little cinnamon."
   ],
   "steps_lt": [
    "Soras nuplaukite sietelyje, tada nuplikykite verdančiu vandeniu – taip neliks kartumo.",
    "Sudėkite į puodą su pienu, tokiu pat kiekiu vandens ir žiupsneliu druskos. Užvirinkite ir ant mažos ugnies virkite 15–20 minučių retkarčiais pamaišydami, kol suminkštės.",
    "Tuo metu obuolį supjaustykite kubeliais ir įmaišykite likus 5 minutėms.",
    "Patiekite apšlakstę medumi ir pabarstę trupučiu cinamono."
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
   ],
   "steps": [
    "Pour boiling water over the couscous, just to cover, add a pinch of salt, cover and leave for 5 minutes. Fluff it up with a fork.",
    "Thaw or warm the berries and stir in half the honey.",
    "Mix the rest of the honey into the yogurt. Serve the couscous topped with the yogurt and berries."
   ],
   "steps_lt": [
    "Kuskusą užpilkite verdančiu vandeniu, kad tik apsemtų, įberkite žiupsnelį druskos, uždenkite ir palikite 5 minutėms. Išpurenkite šakute.",
    "Uogas atšildykite arba pašildykite ir įmaišykite pusę medaus.",
    "Į jogurtą įmaišykite likusį medų. Kuskusą patiekite su jogurtu ir uogomis."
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
   ],
   "steps": [
    "Dice the onion and grate the carrot. Fry them in a little of the butter for 5 minutes, until soft.",
    "Trim the livers, add them to the pan and fry for 6–8 minutes, turning, until cooked through and the juices are no longer pink. Season with salt, pepper and a pinch of nutmeg if you have it.",
    "Let it cool a little, then blend with the rest of the butter until smooth.",
    "Spread on bread, or keep it in a covered dish in the fridge for up to 3 days."
   ],
   "steps_lt": [
    "Svogūną supjaustykite kubeliais, morką sutarkuokite. Pakepinkite ant trupučio sviesto 5 minutes, kol suminkštės.",
    "Kepenėles apvalykite, sudėkite į keptuvę ir kepkite 6–8 minutes vartydami, kol iškeps ir nebesisunks rausvos sultys. Pagardinkite druska, pipirais ir, jei turite, žiupsneliu muskato.",
    "Šiek tiek atvėsinkite ir sutrinkite trintuvu su likusiu sviestu iki vientisos masės.",
    "Tepkite ant duonos arba laikykite uždengtame inde šaldytuve iki 3 dienų."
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
   ],
   "steps": [
    "Boil the egg for 9 minutes, cool it in cold water, peel and slice it.",
    "Toast or lightly fry the slices of bread, and rub them with garlic if you like.",
    "Spread thinly with mayonnaise, then top with cucumber slices, egg and 2–3 sprats each.",
    "Sprinkle with a little pepper."
   ],
   "steps_lt": [
    "Kiaušinį virkite 9 minutes, atvėsinkite šaltame vandenyje, nulupkite ir supjaustykite griežinėliais.",
    "Duonos riekeles paskrudinkite arba lengvai pakepinkite, jei norite – patrinkite česnaku.",
    "Plonai patepkite majonezu ir ant kiekvienos uždėkite agurko griežinėlių, kiaušinio ir po 2–3 šprotus.",
    "Pabarstykite trupučiu pipirų."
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
   "steps": [
    "Cook the broccoli florets in boiling salted water for 3 minutes (frozen: 4–5), drain and chop them small.",
    "Whisk the eggs with the milk and a pinch each of salt and pepper.",
    "Heat a little oil or butter in a frying pan, add the broccoli and pour the eggs over it. Cook covered on a low heat for 5–6 minutes, until almost set.",
    "Sprinkle with the grated cheese, cover for 1 more minute until it melts, and fold in half."
   ],
   "steps_lt": [
    "Brokolių žiedynus virkite pasūdytame vandenyje 3 minutes (šaldytus – 4–5), nusausinkite ir smulkiai supjaustykite.",
    "Kiaušinius išplakite su pienu ir po žiupsnelį druskos bei pipirų.",
    "Keptuvėje įkaitinkite trupučiu aliejaus ar sviesto, sudėkite brokolius ir užpilkite kiaušiniais. Uždengę kepkite ant mažos ugnies 5–6 minutes, kol beveik sustings.",
    "Pabarstykite tarkuotu sūriu, uždenkite dar 1 minutei, kol išsilydys, ir perlenkite pusiau."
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
   ],
   "steps": [
    "Put the oats, milk, cocoa and a pinch of salt in a pan and simmer for 5 minutes, stirring, until thick. (Microwave: large bowl, 2–3 minutes on full power, stirring halfway.)",
    "Slice the banana. Stir half into the porridge and put the rest on top.",
    "Sweeten with a little sugar or honey if you like."
   ],
   "steps_lt": [
    "Avižinius dribsnius, pieną, kakavą ir žiupsnelį druskos sudėkite į puodą ir virkite 5 minutes maišydami, kol sutirštės. (Mikrobangų krosnelėje: dideliame dubenyje 2–3 minutes visa galia, įpusėjus pamaišykite.)",
    "Bananą supjaustykite griežinėliais. Pusę įmaišykite į košę, likusius sudėkite ant viršaus.",
    "Jei norite, pasaldinkite trupučiu cukraus ar medaus."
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
   ],
   "steps": [
    "Boil the eggs for 10 minutes, cool them in cold water and peel.",
    "Finely chop the eggs and the cucumber, mix with the mayonnaise and chopped dill, and season with salt and pepper.",
    "Spread thickly on slices of bread."
   ],
   "steps_lt": [
    "Kiaušinius virkite 10 minučių, atvėsinkite šaltame vandenyje ir nulupkite.",
    "Kiaušinius ir agurką smulkiai supjaustykite, sumaišykite su majonezu ir kapotais krapais, pagardinkite druska ir pipirais.",
    "Storai užtepkite ant duonos riekelių."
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
   "steps": [
    "Fry the bacon in a dry frying pan for 3–4 minutes, until crisp, and push it to one side.",
    "Halve the tomatoes and fry them cut side down in the bacon fat for 2 minutes.",
    "Crack in the eggs and fry for 3–4 minutes, until the whites are set. Season with salt and pepper.",
    "Serve with bread or toast."
   ],
   "steps_lt": [
    "Šoninę kepkite sausoje keptuvėje 3–4 minutes, kol taps traški, ir pastumkite į šoną.",
    "Pomidorus perpjaukite pusiau ir šoninės riebaluose kepkite pjūviu žemyn 2 minutes.",
    "Įmuškite kiaušinius ir kepkite 3–4 minutes, kol baltymai sustings. Pagardinkite druska ir pipirais.",
    "Patiekite su duona ar skrebučiu."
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
   ],
   "steps": [
    "Finely dice the onion and fry it in a little oil for 4–5 minutes, until soft.",
    "Add the drained beans, the passata, a pinch of sugar, salt, pepper and a little paprika. Simmer for 5–7 minutes, until thick.",
    "Toast the bread and spoon the beans over it."
   ],
   "steps_lt": [
    "Svogūną smulkiai supjaustykite ir pakepinkite trupučiu aliejaus 4–5 minutes, kol suminkštės.",
    "Sudėkite nusausintas pupeles, pomidorų tyrę, žiupsnelį cukraus, druskos, pipirų ir truputį paprikos. Troškinkite 5–7 minutes, kol sutirštės.",
    "Paskrudinkite duoną ir užpilkite pupelėmis."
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
   ],
   "steps": [
    "Dice the onion and fry it in a little oil in a pot for 4–5 minutes.",
    "Add the diced potatoes and the broccoli and pour in water just to cover (about 300 ml per serving). Simmer for 15 minutes, until soft.",
    "Blend until smooth, stir in the cream and heat through without boiling. Season with salt, pepper and a little nutmeg.",
    "Serve with toasted bread."
   ],
   "steps_lt": [
    "Svogūną supjaustykite kubeliais ir puode pakepinkite trupučiu aliejaus 4–5 minutes.",
    "Sudėkite kubeliais supjaustytas bulves ir brokolius, įpilkite vandens, kad tik apsemtų (apie 300 ml porcijai). Virkite 15 minučių, kol suminkštės.",
    "Sutrinkite iki vientisos masės, įmaišykite grietinėlę ir pašildykite neužvirindami. Pagardinkite druska, pipirais ir trupučiu muskato.",
    "Patiekite su paskrudinta duona."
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
   ],
   "steps": [
    "Dice the onion and grate the carrot. Fry them in a little oil in a pot for 5 minutes.",
    "Add the passata, about 250 ml of water per serving and the rinsed rice. Season with salt, pepper, a pinch of sugar and dried basil or oregano if you have it.",
    "Simmer for 15–18 minutes, until the rice is soft.",
    "Stir in the cream and heat through. Serve sprinkled with herbs, with bread on the side."
   ],
   "steps_lt": [
    "Svogūną supjaustykite kubeliais, morką sutarkuokite. Puode pakepinkite trupučiu aliejaus 5 minutes.",
    "Supilkite pomidorų tyrę, apie 250 ml vandens porcijai ir suberkite nuplautus ryžius. Pagardinkite druska, pipirais, žiupsneliu cukraus ir, jei turite, džiovintu baziliku ar raudonėliu.",
    "Virkite 15–18 minučių, kol ryžiai suminkštės.",
    "Įmaišykite grietinėlę ir pašildykite. Patiekite pabarstę žolelėmis, su duona."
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
   ],
   "steps": [
    "Dice the onion, carrot and potatoes, and slice the sausages.",
    "Fry the onion and carrot in a little oil in a pot for 5 minutes. Add the sausages and fry for 2 minutes more.",
    "Add the potatoes, the drained beans, the passata and about 300 ml of water per serving. Season with salt, pepper, a bay leaf and a little paprika.",
    "Simmer for 15–20 minutes, until the potatoes are soft."
   ],
   "steps_lt": [
    "Svogūną, morką ir bulves supjaustykite kubeliais, dešreles – griežinėliais.",
    "Puode pakepinkite svogūną ir morką trupučiu aliejaus 5 minutes. Sudėkite dešreles ir kepkite dar 2 minutes.",
    "Sudėkite bulves, nusausintas pupeles, pomidorų tyrę ir įpilkite apie 300 ml vandens porcijai. Pagardinkite druska, pipirais, lauro lapu ir trupučiu paprikos.",
    "Virkite 15–20 minučių, kol bulvės suminkštės."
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
   ],
   "steps": [
    "Grate half the onion into the mince, season with salt and pepper and mix well. With wet hands, roll small balls the size of a cherry.",
    "Dice the potatoes and the rest of the onion and grate the carrot. Fry the onion and carrot in a little oil for 5 minutes.",
    "Bring about 350 ml of salted water per serving to the boil, add the potatoes and the fried vegetables and cook for 10 minutes.",
    "Drop in the meatballs one by one and simmer for 10–12 minutes, until cooked through. Season and sprinkle with chopped dill."
   ],
   "steps_lt": [
    "Pusę svogūno sutarkuokite į maltą mėsą, pagardinkite druska ir pipirais ir gerai išmaišykite. Sudrėkintomis rankomis suformuokite vyšnios dydžio rutuliukus.",
    "Bulves ir likusį svogūną supjaustykite kubeliais, morką sutarkuokite. Svogūną ir morką pakepinkite trupučiu aliejaus 5 minutes.",
    "Užvirinkite apie 350 ml pasūdyto vandens porcijai, sudėkite bulves bei pakepintas daržoves ir virkite 10 minučių.",
    "Po vieną sudėkite frikadeles ir virkite 10–12 minučių, kol išvirs. Pagardinkite ir pabarstykite kapotais krapais."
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
   ],
   "steps": [
    "Dice the potatoes and onion, and slice the carrot.",
    "Bring about 350 ml of water per serving to the boil with salt, a bay leaf and a few peppercorns. Add the vegetables and cook for 12–15 minutes.",
    "Cut the fish into chunks, add it and simmer gently for 5–7 minutes, until it flakes.",
    "Take off the heat, add chopped dill and leave covered for a few minutes. Serve with bread."
   ],
   "steps_lt": [
    "Bulves ir svogūną supjaustykite kubeliais, morką – griežinėliais.",
    "Užvirinkite apie 350 ml vandens porcijai su druska, lauro lapu ir keliais pipirų grūdeliais. Sudėkite daržoves ir virkite 12–15 minučių.",
    "Žuvį supjaustykite gabalėliais, sudėkite ir ant silpnos ugnies virkite 5–7 minutes, kol ims skilti.",
    "Nukelkite nuo ugnies, suberkite kapotus krapus ir kelias minutes palaikykite uždengę. Patiekite su duona."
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
   ],
   "steps": [
    "Put the chicken in a pot with about 400 ml of cold water per serving, salt, a bay leaf and the whole peeled onion. Bring to the boil, skim and simmer for 25 minutes.",
    "Take out the chicken and onion. Rinse the millet and pour boiling water over it.",
    "Add the millet, the diced potatoes and the grated carrot to the broth and cook for 15 minutes.",
    "Take the meat off the bones, put it back in the pot, season and add chopped dill."
   ],
   "steps_lt": [
    "Vištieną sudėkite į puodą su apie 400 ml šalto vandens porcijai, druska, lauro lapu ir visu nuluptu svogūnu. Užvirinkite, nugriebkite putas ir virkite 25 minutes.",
    "Išimkite vištieną ir svogūną. Soras nuplaukite ir nuplikykite verdančiu vandeniu.",
    "Į sultinį suberkite soras, kubeliais supjaustytas bulves ir tarkuotą morką ir virkite 15 minučių.",
    "Mėsą atskirkite nuo kaulų, grąžinkite į puodą, pagardinkite ir suberkite kapotus krapus."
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
   ],
   "steps": [
    "Slice the mushrooms and dice the onion. Fry them in a little oil or butter for 8 minutes, until the mushrooms are golden.",
    "Add the diced potatoes and about 300 ml of water per serving, season with salt, pepper and a bay leaf, and simmer for 15 minutes.",
    "Stir in the cream and heat through without boiling. Sprinkle with dill or parsley if you have some, and serve with bread."
   ],
   "steps_lt": [
    "Grybus supjaustykite griežinėliais, svogūną – kubeliais. Pakepinkite trupučiu aliejaus ar sviesto 8 minutes, kol grybai paauksuos.",
    "Sudėkite kubeliais supjaustytas bulves ir įpilkite apie 300 ml vandens porcijai, pagardinkite druska, pipirais ir lauro lapu ir virkite 15 minučių.",
    "Įmaišykite grietinėlę ir pašildykite neužvirindami. Jei turite, pabarstykite krapais ar petražolėmis ir patiekite su duona."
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
   ],
   "steps": [
    "Pour boiling water over the couscous, just to cover, add salt and a spoonful of oil, cover and leave for 5 minutes. Fluff it up with a fork and let it cool.",
    "Dice the cucumber and tomatoes, finely chop the onion and drain the chickpeas.",
    "Mix everything with 1–2 tablespoons of oil, a little vinegar or lemon juice, salt and pepper."
   ],
   "steps_lt": [
    "Kuskusą užpilkite verdančiu vandeniu, kad tik apsemtų, įberkite druskos, įpilkite šaukštą aliejaus, uždenkite ir palikite 5 minutėms. Išpurenkite šakute ir atvėsinkite.",
    "Agurką ir pomidorus supjaustykite kubeliais, svogūną smulkiai sukapokite, avinžirnius nusausinkite.",
    "Viską sumaišykite su 1–2 šaukštais aliejaus, trupučiu acto ar citrinos sulčių, druska ir pipirais."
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
   ],
   "steps": [
    "Cook the rice in salted water for 15 minutes, drain and let it cool. Boil the eggs for 10 minutes and cool them in cold water.",
    "Dice the eggs and the cucumber, and drain the corn.",
    "Mix everything with the mayonnaise, season with salt and pepper and chill for a while before serving."
   ],
   "steps_lt": [
    "Ryžius virkite pasūdytame vandenyje 15 minučių, nukoškite ir atvėsinkite. Kiaušinius virkite 10 minučių ir atvėsinkite šaltame vandenyje.",
    "Kiaušinius ir agurką supjaustykite kubeliais, kukurūzus nusausinkite.",
    "Viską sumaišykite su majonezu, pagardinkite druska ir pipirais ir prieš patiekdami kurį laiką palaikykite šaldytuve."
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
   ],
   "steps": [
    "Rinse the barley and cook it in about 400 ml of salted water per serving for 25 minutes.",
    "Meanwhile dice the onion and grate the carrot and pickles. Fry the onion and carrot in a little oil for 5 minutes, add the pickles and cook for 3 minutes more.",
    "Add the diced potatoes to the barley and cook for 10 minutes, then add the fried vegetables, a bay leaf and, to taste, a splash of the pickle brine. Simmer for 10 minutes.",
    "Serve with a spoonful of sour cream, bread, and dill if you have some."
   ],
   "steps_lt": [
    "Perlines kruopas nuplaukite ir virkite apie 400 ml pasūdyto vandens porcijai 25 minutes.",
    "Tuo metu svogūną supjaustykite kubeliais, morką ir agurkus sutarkuokite. Svogūną ir morką pakepinkite trupučiu aliejaus 5 minutes, sudėkite agurkus ir kepkite dar 3 minutes.",
    "Prie kruopų sudėkite kubeliais supjaustytas bulves ir virkite 10 minučių, tada sudėkite pakepintas daržoves, lauro lapą ir pagal skonį šlakelį agurkų sūrymo. Virkite 10 minučių.",
    "Patiekite su šaukštu grietinės, duona ir, jei turite, krapais."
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
   ],
   "steps": [
    "Put the chicken in a pot with about 400 ml of cold water per serving, salt and a bay leaf. Bring to the boil, skim and simmer for 25 minutes.",
    "Take out the chicken. Add the diced potatoes and sliced carrot to the broth and cook for 10 minutes.",
    "Meanwhile mix the egg with the flour, a pinch of salt and a little water to a thick, sticky batter.",
    "Drop small pieces of batter into the simmering broth with a teaspoon dipped in the broth. Simmer for 5 minutes, until the dumplings float.",
    "Return the meat, taken off the bones, season and add chopped dill."
   ],
   "steps_lt": [
    "Vištieną sudėkite į puodą su apie 400 ml šalto vandens porcijai, druska ir lauro lapu. Užvirinkite, nugriebkite putas ir virkite 25 minutes.",
    "Išimkite vištieną. Į sultinį sudėkite kubeliais supjaustytas bulves ir griežinėliais supjaustytą morką ir virkite 10 minučių.",
    "Tuo metu kiaušinį sumaišykite su miltais, žiupsneliu druskos ir trupučiu vandens iki tirštos, lipnios tešlos.",
    "Į verdantį sultinį sultinyje pamirkytu arbatiniu šaukšteliu dėkite mažus tešlos gabalėlius. Virkite 5 minutes, kol kukuliai iškils.",
    "Grąžinkite nuo kaulų atskirtą mėsą, pagardinkite ir suberkite kapotus krapus."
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
   ],
   "steps": [
    "Cut the pork into 2 cm cubes, the onion into half-rings and the carrot into thin sticks.",
    "In a heavy pot, brown the pork in oil over a high heat for 5–7 minutes. Add the onion and carrot and fry for 7–8 minutes more.",
    "Season with salt, pepper, cumin and paprika. Spread the rinsed rice on top without stirring and pour in boiling water to cover it by 1.5 cm.",
    "Push the whole garlic cloves into the rice, cover and cook on a low heat for 20–25 minutes, until the water is absorbed. Leave for 10 minutes, then stir and serve."
   ],
   "steps_lt": [
    "Kiaulieną supjaustykite 2 cm kubeliais, svogūną – pusžiedžiais, morką – plonomis lazdelėmis.",
    "Storadugniame puode kiaulieną apkepkite aliejuje ant stiprios ugnies 5–7 minutes. Sudėkite svogūną ir morką ir kepkite dar 7–8 minutes.",
    "Pagardinkite druska, pipirais, kmynais ir paprika. Ant viršaus nemaišydami paskleiskite nuplautus ryžius ir užpilkite verdančiu vandeniu, kad apsemtų 1,5 cm.",
    "Į ryžius įspauskite visas česnako skilteles, uždenkite ir ant mažos ugnies troškinkite 20–25 minutes, kol vanduo susigers. Palikite 10 minučių, tada išmaišykite ir patiekite."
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
   ],
   "steps": [
    "Cut the chicken into chunks, the onion into half-rings and the carrot into thin sticks.",
    "In a heavy pot, fry the chicken in oil for 5 minutes, until golden. Add the onion and carrot and fry for 5–7 minutes more.",
    "Season with salt, pepper, cumin and turmeric or paprika. Spread the rinsed rice on top and pour in boiling water to cover it by 1.5 cm.",
    "Push in the garlic cloves, cover and cook on a low heat for 20 minutes, until the water is absorbed. Rest for 5–10 minutes and stir before serving."
   ],
   "steps_lt": [
    "Vištieną supjaustykite gabalėliais, svogūną – pusžiedžiais, morką – plonomis lazdelėmis.",
    "Storadugniame puode vištieną kepkite aliejuje 5 minutes, kol paauksuos. Sudėkite svogūną ir morką ir kepkite dar 5–7 minutes.",
    "Pagardinkite druska, pipirais, kmynais ir ciberžole ar paprika. Ant viršaus paskleiskite nuplautus ryžius ir užpilkite verdančiu vandeniu, kad apsemtų 1,5 cm.",
    "Įspauskite česnako skilteles, uždenkite ir ant mažos ugnies troškinkite 20 minučių, kol vanduo susigers. Prieš patiekdami palikite 5–10 minučių ir išmaišykite."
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
   ],
   "steps": [
    "Dice the onion and pepper and crush the garlic.",
    "Fry the mince in a little oil over a high heat for 5 minutes, breaking it up, until browned. Add the onion, pepper and garlic and fry for 5 minutes more.",
    "Add the passata, the drained beans and corn, a teaspoon each of paprika and cumin, chilli to taste, salt and a splash of water.",
    "Simmer for 20 minutes, stirring now and then, until thick. Serve with rice, bread or tortillas, and sour cream if you like."
   ],
   "steps_lt": [
    "Svogūną ir papriką supjaustykite kubeliais, česnaką sutraiškykite.",
    "Maltą mėsą kepkite trupučiu aliejaus ant stiprios ugnies 5 minutes smulkindami mentele, kol apskrus. Sudėkite svogūną, papriką ir česnaką ir kepkite dar 5 minutes.",
    "Supilkite pomidorų tyrę, sudėkite nusausintas pupeles ir kukurūzus, po arbatinį šaukštelį paprikos ir kmynų, pagal skonį aitriosios paprikos, druskos ir šlakelį vandens.",
    "Troškinkite 20 minučių retkarčiais pamaišydami, kol sutirštės. Patiekite su ryžiais, duona ar tortilijomis, jei norite – su grietine."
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
   ],
   "steps": [
    "Cook the buckwheat: rinse it and simmer, covered, in twice its volume of salted water for 15 minutes; leave for 5.",
    "Slice the onions into half-rings and fry them in oil for 8–10 minutes, until soft and golden. Push them to one side.",
    "Trim the livers, add them to the pan and fry over a medium-high heat for 3–4 minutes per side, until just cooked through. Don't salt them until the end, or they turn tough.",
    "Stir in the sour cream with a splash of water, season with salt and pepper and heat for 1 minute. Serve with the buckwheat."
   ],
   "steps_lt": [
    "Išvirkite grikius: nuplaukite ir uždengę virkite dvigubame kiekyje pasūdyto vandens 15 minučių; palikite 5.",
    "Svogūnus supjaustykite pusžiedžiais ir kepkite aliejuje 8–10 minučių, kol suminkštės ir paauksuos. Pastumkite į šoną.",
    "Kepenėles apvalykite, sudėkite į keptuvę ir kepkite ant gana stiprios ugnies po 3–4 minutes iš kiekvienos pusės, kol iškeps. Nesūdykite iki pabaigos, kitaip sukietės.",
    "Įmaišykite grietinę su šlakeliu vandens, pagardinkite druska ir pipirais ir pašildykite 1 minutę. Patiekite su grikiais."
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
   ],
   "steps": [
    "Peel and quarter the potatoes and boil them in salted water for 20 minutes. Drain and mash them with the hot milk and butter, and season.",
    "Meanwhile slice the onion and fry it in oil for 8 minutes, until golden.",
    "Add the trimmed livers and fry for 5–6 minutes, turning, until just cooked through.",
    "Stir in the sour cream and a splash of water, season with salt and pepper and simmer for 2 minutes. Serve with the mash."
   ],
   "steps_lt": [
    "Bulves nulupkite, supjaustykite ketvirčiais ir virkite pasūdytame vandenyje 20 minučių. Nukoškite, sugrūskite su karštu pienu ir sviestu ir pagardinkite.",
    "Tuo metu svogūną supjaustykite ir kepkite aliejuje 8 minutes, kol paauksuos.",
    "Sudėkite apvalytas kepenėles ir kepkite 5–6 minutes vartydami, kol iškeps.",
    "Įmaišykite grietinę ir šlakelį vandens, pagardinkite druska ir pipirais ir troškinkite 2 minutes. Patiekite su koše."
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
   ],
   "steps": [
    "Cook the pasta in plenty of salted water as the pack says, adding the broccoli florets for the last 4 minutes (frozen: 5). Drain, keeping a cup of the water.",
    "In the same pot, warm the crushed garlic in a little oil for 30 seconds, pour in the cream and bring to a simmer.",
    "Stir in the grated cheese until it melts, add the pasta and broccoli and a splash of the cooking water if it's too thick. Season with pepper."
   ],
   "steps_lt": [
    "Makaronus išvirkite dideliame kiekyje pasūdyto vandens, kaip nurodyta ant pakuotės, likus 4 minutėms (šaldytus – 5) sudėkite brokolių žiedynus. Nukoškite, pasilikę puodelį vandens.",
    "Tame pačiame puode trupučiu aliejaus 30 sekundžių pakaitinkite sutraiškytą česnaką, supilkite grietinėlę ir užvirinkite.",
    "Įmaišykite tarkuotą sūrį, kol išsilydys, sudėkite makaronus su brokoliais ir, jei per tiršta, įpilkite šlakelį virimo vandens. Pagardinkite pipirais."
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
   ],
   "steps": [
    "Cook the pasta in salted water as the pack says, and drain.",
    "Cut the chicken into strips, season and fry in a little oil for 5–6 minutes, until golden and cooked through.",
    "Add the chopped onion and garlic and fry for 3 minutes. Pour in the cream, bring to a simmer and stir in the grated cheese.",
    "Season with salt, pepper and a pinch of paprika or Italian herbs, mix in the pasta and serve."
   ],
   "steps_lt": [
    "Makaronus išvirkite pasūdytame vandenyje, kaip nurodyta ant pakuotės, ir nukoškite.",
    "Vištieną supjaustykite juostelėmis, pagardinkite ir kepkite trupučiu aliejaus 5–6 minutes, kol paauksuos ir iškeps.",
    "Sudėkite kapotą svogūną ir česnaką ir kepkite 3 minutes. Supilkite grietinėlę, užvirinkite ir įmaišykite tarkuotą sūrį.",
    "Pagardinkite druska, pipirais ir žiupsneliu paprikos ar itališkų žolelių, įmaišykite makaronus ir patiekite."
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
   ],
   "steps": [
    "Cut the chicken into chunks and season with salt, pepper, paprika and a pinch of cumin. Fry in a little oil for 7–8 minutes, until golden.",
    "Add the diced onion, zucchini and pepper and fry for 6–8 minutes more, until soft.",
    "Meanwhile pour boiling water over the couscous, just to cover, add salt, cover and leave for 5 minutes. Fluff it up with a fork.",
    "Mix the couscous with the chicken and vegetables, or serve them side by side."
   ],
   "steps_lt": [
    "Vištieną supjaustykite gabalėliais ir pagardinkite druska, pipirais, paprika ir žiupsneliu kmynų. Kepkite trupučiu aliejaus 7–8 minutes, kol paauksuos.",
    "Sudėkite kubeliais supjaustytą svogūną, cukiniją ir papriką ir kepkite dar 6–8 minutes, kol suminkštės.",
    "Tuo metu kuskusą užpilkite verdančiu vandeniu, kad tik apsemtų, įberkite druskos, uždenkite ir palikite 5 minutėms. Išpurenkite šakute.",
    "Kuskusą sumaišykite su vištiena ir daržovėmis arba patiekite greta."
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
   ],
   "steps": [
    "Mix the flour with the yeast, a teaspoon of salt, a pinch of sugar, a tablespoon of oil and warm water (about 60 ml per serving) and knead for 8 minutes into a smooth dough. Cover and leave in a warm place for 45 minutes.",
    "Heat the oven to 230 °C. Roll the dough out thinly on baking paper.",
    "Spread it with the passata seasoned with salt and oregano, then top with the grated cheese, the ham and the sliced pepper.",
    "Bake on the lowest shelf for 12–15 minutes, until the edges are golden and the cheese bubbles."
   ],
   "steps_lt": [
    "Miltus sumaišykite su mielėmis, arbatiniu šaukšteliu druskos, žiupsneliu cukraus, šaukštu aliejaus ir šiltu vandeniu (apie 60 ml porcijai) ir minkykite 8 minutes, kol tešla taps glotni. Uždengtą palikite šiltoje vietoje 45 minutėms.",
    "Įkaitinkite orkaitę iki 230 °C. Tešlą ant kepimo popieriaus plonai iškočiokite.",
    "Aptepkite druska ir raudonėliu pagardinta pomidorų tyre, tada uždėkite tarkuoto sūrio, kumpio ir supjaustytos paprikos.",
    "Kepkite žemiausioje orkaitės lentynoje 12–15 minučių, kol kraštai paauksuos, o sūris ims burbuliuoti."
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
   ],
   "steps": [
    "Boil the peeled potatoes in salted water for 20 minutes, drain and mash them while hot. Let them cool a little and mix in the flour and some salt.",
    "Mix the mince with half the onion, finely chopped, and salt and pepper.",
    "With wet hands, flatten a ball of potato into a disc, put a spoonful of meat in the middle, close it up and shape a flat pancake about 2 cm thick.",
    "Fry in oil over a medium heat for 5–6 minutes per side, until golden and the meat is cooked through.",
    "Fry the rest of the onion until golden, mix it with the sour cream and spoon it over the pancakes."
   ],
   "steps_lt": [
    "Nuluptas bulves virkite pasūdytame vandenyje 20 minučių, nukoškite ir karštas sugrūskite. Šiek tiek atvėsinkite ir įmaišykite miltus bei druską.",
    "Maltą mėsą sumaišykite su puse smulkiai supjaustyto svogūno, druska ir pipirais.",
    "Sudrėkintomis rankomis bulvių rutulį suplokite į paplotėlį, į vidurį dėkite šaukštą mėsos, užlenkite kraštus ir suformuokite maždaug 2 cm storio plokščią blyną.",
    "Kepkite aliejuje ant vidutinės ugnies po 5–6 minutes iš kiekvienos pusės, kol paauksuos, o mėsa iškeps.",
    "Likusį svogūną apkepkite, kol paauksuos, sumaišykite su grietine ir užpilkite ant blynų."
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
   ],
   "steps": [
    "Cook the rice in salted water for 15 minutes, then leave it covered for 5.",
    "Heat the oven to 200 °C. Put the fish in a baking dish, season with salt, pepper and a little paprika, and dot with the butter.",
    "Bake for 15–18 minutes, until it flakes. (Air fryer: 180 °C, 10–12 minutes.)",
    "Meanwhile cook the broccoli in boiling salted water for 3–4 minutes (frozen: 5). Serve everything together, with the buttery juices from the fish."
   ],
   "steps_lt": [
    "Ryžius virkite pasūdytame vandenyje 15 minučių, tada uždengtus palikite 5 minutėms.",
    "Įkaitinkite orkaitę iki 200 °C. Žuvį sudėkite į kepimo indą, pagardinkite druska, pipirais ir trupučiu paprikos ir uždėkite sviesto gabalėlių.",
    "Kepkite 15–18 minučių, kol ims skilti. (Karšto oro gruzdintuvėje: 180 °C, 10–12 minučių.)",
    "Tuo metu brokolius virkite pasūdytame vandenyje 3–4 minutes (šaldytus – 5). Viską patiekite kartu, apšlakstę žuvies sviesto sultimis."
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
   ],
   "steps": [
    "Cook the pasta for 2 minutes less than the pack says and drain. Heat the oven to 200 °C.",
    "Fry the chopped onion and the mince in a little oil for 8 minutes, add the passata, salt, pepper and oregano and simmer for 10 minutes.",
    "For the white sauce, melt the butter, stir in the flour, then whisk in the milk and cook for 2–3 minutes until thick. Season with salt and nutmeg.",
    "Mix the pasta with the meat sauce in a baking dish, pour the white sauce over and sprinkle with the grated cheese.",
    "Bake for 20–25 minutes, until golden and bubbling."
   ],
   "steps_lt": [
    "Makaronus virkite 2 minutėmis trumpiau, nei nurodyta ant pakuotės, ir nukoškite. Įkaitinkite orkaitę iki 200 °C.",
    "Kapotą svogūną ir maltą mėsą pakepinkite trupučiu aliejaus 8 minutes, supilkite pomidorų tyrę, pagardinkite druska, pipirais ir raudonėliu ir troškinkite 10 minučių.",
    "Baltajam padažui ištirpinkite sviestą, įmaišykite miltus, tada plakdami supilkite pieną ir virkite 2–3 minutes, kol sutirštės. Pagardinkite druska ir muskatu.",
    "Kepimo inde sumaišykite makaronus su mėsos padažu, užpilkite baltuoju padažu ir pabarstykite tarkuotu sūriu.",
    "Kepkite 20–25 minutes, kol paviršius paauksuos ir ims burbuliuoti."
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
   ],
   "steps": [
    "Cook the rice in salted water for 15 minutes, then leave it covered for 5.",
    "Cut the chicken into thin strips and fry it in a little oil over a high heat for 5 minutes, until golden.",
    "Add the broccoli florets, the crushed garlic and 3–4 tablespoons of water, cover and cook for 4–5 minutes, until the broccoli is just tender.",
    "Season with salt and pepper, and a splash of soy sauce if you have some. Serve over the rice."
   ],
   "steps_lt": [
    "Ryžius virkite pasūdytame vandenyje 15 minučių, tada uždengtus palikite 5 minutėms.",
    "Vištieną supjaustykite plonomis juostelėmis ir kepkite trupučiu aliejaus ant stiprios ugnies 5 minutes, kol paauksuos.",
    "Sudėkite brokolių žiedynus, sutraiškytą česnaką ir 3–4 šaukštus vandens, uždenkite ir troškinkite 4–5 minutes, kol brokoliai suminkštės.",
    "Pagardinkite druska, pipirais ir, jei turite, šlakeliu sojų padažo. Patiekite ant ryžių."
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
   ],
   "steps": [
    "Rinse the millet and pour boiling water over it.",
    "Cut the chicken into chunks and fry it in oil for 5 minutes. Add the diced onion and grated carrot and fry for 5 minutes more.",
    "Add the millet and twice its volume of boiling water, and season with salt, pepper and a pinch of paprika. Cover and cook on a low heat for 20 minutes, until the water is absorbed.",
    "Leave covered for 5 minutes, then fluff it up with a fork and serve."
   ],
   "steps_lt": [
    "Soras nuplaukite ir nuplikykite verdančiu vandeniu.",
    "Vištieną supjaustykite gabalėliais ir kepkite aliejuje 5 minutes. Sudėkite kubeliais supjaustytą svogūną ir tarkuotą morką ir kepkite dar 5 minutes.",
    "Suberkite soras, įpilkite dvigubą kiekį verdančio vandens ir pagardinkite druska, pipirais ir žiupsneliu paprikos. Uždenkite ir ant mažos ugnies troškinkite 20 minučių, kol vanduo susigers.",
    "Palikite uždengtas 5 minutėms, tada išpurenkite šakute ir patiekite."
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
   "steps": [
    "Cook the pasta in salted water as the pack says. Keep a cup of the water and drain.",
    "Meanwhile cut the bacon into strips and fry it in a dry pan for 4–5 minutes, until crisp.",
    "Whisk the egg with the cream and the grated cheese.",
    "Take the pan off the heat, add the hot pasta to the bacon, pour in the egg mixture and stir quickly so it thickens into a sauce without scrambling. Loosen it with a splash of the pasta water and season with pepper."
   ],
   "steps_lt": [
    "Makaronus išvirkite pasūdytame vandenyje, kaip nurodyta ant pakuotės. Pasilikite puodelį vandens ir nukoškite.",
    "Tuo metu šoninę supjaustykite juostelėmis ir kepkite sausoje keptuvėje 4–5 minutes, kol taps traški.",
    "Kiaušinį išplakite su grietinėle ir tarkuotu sūriu.",
    "Nukelkite keptuvę nuo ugnies, prie šoninės sudėkite karštus makaronus, supilkite kiaušinių mišinį ir greitai maišykite, kad sutirštėtų į padažą, bet nevirstų kiaušiniene. Praskieskite šlakeliu makaronų vandens ir pagardinkite pipirais."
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
   ],
   "steps": [
    "Cut the chicken into chunks, and dice the onion and pepper.",
    "Fry the chicken in a little oil for 5–6 minutes, until golden. Add the onion and pepper and fry for 5 minutes more.",
    "Add the passata, the drained beans and a splash of water, and season with salt, pepper, paprika and a bay leaf.",
    "Cover and simmer for 20 minutes, until the chicken is tender. Serve with bread, rice or potatoes."
   ],
   "steps_lt": [
    "Vištieną supjaustykite gabalėliais, svogūną ir papriką – kubeliais.",
    "Vištieną kepkite trupučiu aliejaus 5–6 minutes, kol paauksuos. Sudėkite svogūną ir papriką ir kepkite dar 5 minutes.",
    "Supilkite pomidorų tyrę, sudėkite nusausintas pupeles, įpilkite šlakelį vandens ir pagardinkite druska, pipirais, paprika ir lauro lapu.",
    "Uždenkite ir troškinkite 20 minučių, kol vištiena suminkštės. Patiekite su duona, ryžiais ar bulvėmis."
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
   ],
   "steps": [
    "Cook the pasta in salted water as the pack says, and drain.",
    "Slice the sausages and chop the onion. Fry them in a little oil for 5 minutes.",
    "Add the passata, a pinch of sugar, salt, pepper and dried basil or oregano, and simmer for 8–10 minutes.",
    "Mix in the pasta and serve, with grated cheese if you have some."
   ],
   "steps_lt": [
    "Makaronus išvirkite pasūdytame vandenyje, kaip nurodyta ant pakuotės, ir nukoškite.",
    "Dešreles supjaustykite griežinėliais, svogūną susmulkinkite. Pakepinkite trupučiu aliejaus 5 minutes.",
    "Supilkite pomidorų tyrę, įberkite žiupsnelį cukraus, druskos, pipirų ir džiovinto baziliko ar raudonėlio ir troškinkite 8–10 minučių.",
    "Įmaišykite makaronus ir patiekite, jei turite – su tarkuotu sūriu."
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
   ],
   "steps": [
    "Fry the chopped onion and grated carrot in a little oil for 5 minutes. Add the mince and fry for 5–7 minutes, breaking it up, until browned.",
    "Add the rinsed buckwheat and twice its volume of boiling water, and season with salt, pepper and a bay leaf.",
    "Cover and cook on a low heat for 15–18 minutes, until the water is absorbed. Leave for 5 minutes and stir.",
    "Serve with pickled cucumbers or a fresh salad."
   ],
   "steps_lt": [
    "Kapotą svogūną ir tarkuotą morką pakepinkite trupučiu aliejaus 5 minutes. Sudėkite maltą mėsą ir kepkite 5–7 minutes smulkindami, kol apskrus.",
    "Suberkite nuplautus grikius, įpilkite dvigubą kiekį verdančio vandens ir pagardinkite druska, pipirais ir lauro lapu.",
    "Uždenkite ir ant mažos ugnies troškinkite 15–18 minučių, kol vanduo susigers. Palikite 5 minutėms ir išmaišykite.",
    "Patiekite su raugintais agurkais ar šviežiomis salotomis."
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
   ],
   "steps": [
    "Heat the oven to 190 °C. Peel and thinly slice the potatoes, boil them for 5 minutes and drain.",
    "Put half the potatoes in a greased dish, then the fish in pieces seasoned with salt and pepper, then the sliced onion and the rest of the potatoes.",
    "Mix the sour cream with a splash of water, salt and pepper and pour it over. Sprinkle with the grated cheese.",
    "Bake for 30–35 minutes, until the potatoes are soft and the top is golden."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 190 °C. Bulves nulupkite, plonai supjaustykite, virkite 5 minutes ir nukoškite.",
    "Į riebalais pateptą indą sudėkite pusę bulvių, tada druska ir pipirais pagardintus žuvies gabalėlius, supjaustytą svogūną ir likusias bulves.",
    "Grietinę sumaišykite su šlakeliu vandens, druska ir pipirais ir užpilkite. Pabarstykite tarkuotu sūriu.",
    "Kepkite 30–35 minutes, kol bulvės suminkštės, o paviršius paauksuos."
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
   ],
   "steps": [
    "Heat the oven to 190 °C. Cook the broccoli florets in boiling salted water for 3 minutes (frozen: 4), and drain well.",
    "Put the broccoli in a greased baking dish.",
    "Whisk the egg with the cream, half the grated cheese, salt, pepper and a pinch of nutmeg, and pour it over the broccoli. Sprinkle with the rest of the cheese.",
    "Bake for 20–25 minutes, until set and golden. Good with bread or potatoes."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 190 °C. Brokolių žiedynus virkite pasūdytame vandenyje 3 minutes (šaldytus – 4) ir gerai nusausinkite.",
    "Brokolius sudėkite į riebalais pateptą kepimo indą.",
    "Kiaušinį išplakite su grietinėle, puse tarkuoto sūrio, druska, pipirais ir žiupsneliu muskato ir užpilkite ant brokolių. Pabarstykite likusiu sūriu.",
    "Kepkite 20–25 minutes, kol sustings ir paauksuos. Tinka su duona ar bulvėmis."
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
   ],
   "steps": [
    "Fry the chopped onion and the mince in a little oil for 6–7 minutes, breaking it up, until browned.",
    "Add the diced zucchini and fry for 3 minutes, then the passata, salt, pepper, paprika and a pinch of cumin. Simmer for 8 minutes.",
    "Meanwhile pour boiling water over the couscous, just to cover, add salt, cover and leave for 5 minutes. Fluff it up with a fork.",
    "Serve the couscous with the meat sauce on top."
   ],
   "steps_lt": [
    "Kapotą svogūną ir maltą mėsą pakepinkite trupučiu aliejaus 6–7 minutes smulkindami, kol apskrus.",
    "Sudėkite kubeliais supjaustytą cukiniją ir kepkite 3 minutes, tada supilkite pomidorų tyrę ir pagardinkite druska, pipirais, paprika ir žiupsneliu kmynų. Troškinkite 8 minutes.",
    "Tuo metu kuskusą užpilkite verdančiu vandeniu, kad tik apsemtų, įberkite druskos, uždenkite ir palikite 5 minutėms. Išpurenkite šakute.",
    "Kuskusą patiekite su mėsos padažu."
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
   "eq": [],
   "steps": [
    "Coarsely grate the carrot and the apple.",
    "Mix them with the yogurt, a pinch of salt and, if you like, a little sugar or honey. Eat straight away, before the apple turns brown."
   ],
   "steps_lt": [
    "Morką ir obuolį stambiai sutarkuokite.",
    "Sumaišykite su jogurtu, žiupsneliu druskos ir, jei norite, trupučiu cukraus ar medaus. Suvalgykite iškart, kol obuolys nepatamsėjo."
   ]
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
   "eq": [],
   "steps": [
    "Slice the banana into a bowl, spoon the yogurt over it and sprinkle with roughly chopped walnuts."
   ],
   "steps_lt": [
    "Bananą supjaustykite griežinėliais į dubenėlį, užpilkite jogurtu ir pabarstykite stambiai kapotais graikiniais riešutais."
   ]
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
   "eq": [],
   "steps": [
    "Mash the banana with a fork and mix it with the curd, the cocoa and the honey until creamy.",
    "Eat it with a spoon, or spread it on crispbread."
   ],
   "steps_lt": [
    "Bananą sutrinkite šakute ir sumaišykite su varške, kakava ir medumi iki kreminės masės.",
    "Valgykite šaukšteliu arba tepkite ant trapučių."
   ]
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
   ],
   "steps": [
    "Heat the oven to 200 °C. Drain and rinse the chickpeas and pat them very dry with a towel.",
    "Toss them with a teaspoon of oil, salt and a little paprika or cumin, and spread them on a tray in one layer.",
    "Roast for 25–30 minutes, shaking the tray halfway, until crunchy. (Air fryer: 190 °C, 12–15 minutes.) They get crunchier as they cool."
   ],
   "steps_lt": [
    "Įkaitinkite orkaitę iki 200 °C. Avinžirnius nusausinkite, nuplaukite ir rankšluosčiu gerai nusausinkite.",
    "Apmaišykite su arbatiniu šaukšteliu aliejaus, druska ir trupučiu paprikos ar kmynų ir paskleiskite skardoje vienu sluoksniu.",
    "Kepkite 25–30 minučių, įpusėjus papurtydami skardą, kol taps traškūs. (Karšto oro gruzdintuvėje: 190 °C, 12–15 minučių.) Vėsdami jie dar labiau sutraškėja."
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
  ]
 }
};
