/* ==========================================================
   POLO NEÓN · Fuga de la fábrica de Papá Noel
   Lógica del juego

   1. Plantas (mapas)
   2. Sprites en pixel art
   3. Configuración
   4. Elementos de la página
   5. Estado de la partida
   6. Pantallas
   7. Efectos y animaciones
   8. Mapa: dibujo y choques
   9. Decoración y personajes
   10. Controles: teclado y ratón
   11. Jugador
   12. Bolas de nieve e impactos
   13. Vigilantes: patrulla, linterna, persecución, disparos y alarma
   14. Puntos, combos y récord
   15. Música y luces al ritmo
   16. Vidas, salida y paso de planta
   17. Bucle principal
   18. Arranque
   ========================================================== */

'use strict';


/* ---------- 1. Plantas (mapas) ---------- */
/* Cada planta tiene dos capas del mismo tamaño, como las capas de un editor de imágenes:
   - suelo: muros, ventanas y el suelo de cada sala (minúsculas y símbolos)
   - objetos: muebles, detalles y dónde empiezan los personajes
       · MAYÚSCULAS: objetos sólidos (no se pueden atravesar)
       · minúsculas: detalles que se pisan (luces, papeles, flechas…)
       · el punto: nada
   Además, cada planta tiene una lista de alfombras (rectángulos que van debajo de los muebles). */

const SUELOS = {
  '*': 'exterior',  // nieve de fuera del edificio (no se puede pisar)
  '#': 'muro',
  'v': 'ventana',
  'n': 'negra',     // baldosa negra
  'b': 'blanca',    // baldosa blanca
  'm': 'madera',
  'd': 'damero',    // ajedrez rojo y blanco
  'a': 'alfombra',  // moqueta de toda la sala
  'z': 'azulejo',
  'h': 'hormigon',
  'p': 'pista',     // pista de despegue del trineo
  'c': 'cinta',     // cinta transportadora (se puede pisar)
  's': 'salida',
  'x': 'baile',     // pista de baile de la sala de disco
};

const OBJETOS = {
  '.': null,
  // Personajes
  'J': 'jugador',
  'V': 'vigilante',
  'j': 'dj',          // el duende DJ, en su sala de disco (cerrada: no se puede entrar)
  'b': 'bailarin-rosa',     // duendes de fiesta que bailan en la pista de la disco
  'e': 'bailarin-amarillo',
  // Objetos sólidos
  'R': 'regalo',
  'G': 'saco',        // saco de juguetes
  'A': 'arbol',       // árbol de Navidad
  'P': 'abeto',       // abeto nevado (fuera)
  'N': 'muneco',      // muñeco de nieve
  'F': 'farola',
  'M': 'banco',       // banco de trabajo con juguetes
  'T': 'mesa',        // mesa del comedor
  'O': 'sofa',
  'E': 'estanteria',
  'K': 'taquillas',
  'X': 'maquina',     // máquina de juguetes
  'Q': 'engranaje',   // máquina con engranajes que giran
  'H': 'horno',       // horno de galletas
  'L': 'litera',
  'U': 'encimera',
  'W': 'vater',
  'D': 'escritorio',
  'Z': 'trineo',
  'B': 'bidon',       // bidón de polvo mágico
  'I': 'caja',
  'Y': 'heno',        // bala de heno
  'C': 'cabina',      // cabina del DJ con dos platos y un mezclador
  'S': 'altavoz',
  // Detalles que se pisan
  'l': 'luz',
  'p': 'papeles',     // papel de regalo y lazos por el suelo
  'f': 'flecha',      // flecha pintada en el suelo
  'h': 'huellas',     // huellas en la nieve
  'g': 'guirnalda',   // guirnalda de luces sobre un muro
  'o': 'bola-disco',  // bola de discoteca colgada del techo
  'n': 'neon',        // cartel de neón sobre un muro de la disco (homenaje al DJ que hizo la música)
};

// Objetos que se dibujan como una sola pieza aunque ocupen varias casillas seguidas
const UNIBLES = ['banco', 'mesa', 'sofa', 'estanteria', 'taquillas', 'litera',
                 'encimera', 'escritorio', 'trineo', 'guirnalda', 'cabina', 'altavoz', 'neon'];

const PLANTAS = [
  {
    nombre: 'Taller de juguetes',
    tema: 'taller',
    suelo: [
      '********************************',
      '*##vv#####vv###vv#####vv###vv##*',
      '*#zzzzz#ddddddddddd#nnnnnnnnnn#*',
      '*#zzzzz#dddddddddddvnnnnnnnnnnv*',
      '*#zzzzzzdddddddddddvxxxxxxxxxxv*',
      '*#zzzzz#ddddddddddd#xxxxxxxxxx#*',
      '*###b#######bb########vv##vv###*',
      '*#bbbbbbbbbbbbbbbbbbbbbbbbbbbbv*',
      '*#bbbbbbbbbbbbbbbbbbbbbbbbbbbbv*',
      '*#####bb########b######bb######*',
      '*#mmmmmmmmmmm#hhhhh#aaaaaaaaaa#*',
      '*vmmmmmmmmmmm#hhhhh#aaaaaaaaaa#*',
      '*vmmmmmmmmmmm#hhhhh#cccccccaaav*',
      '*#mmmmmmmmmmmmhhhhh#aaaaaaaaaav*',
      '*#mmmmmmmmmmm#hhhhhhaaaaaaaass#*',
      '*#mmmmmmmmmmm#hhhhh#aaaaaaaass#*',
      '*###vv###vv###########vv##vv###*',
      '********************************',
    ],
    objetos: [
      '..P...........P.................',
      '..ggggg.ggggggggggg..nnnnnnnn...',
      '..K.JlR.AR.......l..S...j....S..',
      '..K......TTTT.TTT...S..CCC...S..',
      '..........l..V..........o.......',
      '..p..OO.R...p..UUUH...b....e....',
      '....................ggggggggggg.',
      '..A...........p..........l...A..',
      '.........l.......l..ffV....p....',
      '........gggggggg.........ggggg..',
      '..G...p....RG..l..I..l....RG.A..',
      '...MMM..MMM....E.E...RR..p......',
      '...p...V...l...EVE....R..R......',
      '...MMM..MMM....E.E......V..f....',
      '....l....p....I.f....MMM..l.....',
      '..X..Q..Q..X..II..B...p...G.....',
      '..ggggggggggg...................',
      '...P........P...........P.......',
    ],
    alfombras: [
      { fila: 3, columna: 4, alto: 2, ancho: 3, estilo: 'azul' },
      { fila: 12, columna: 2, alto: 1, ancho: 11, estilo: 'cuadros' },
      { fila: 13, columna: 24, alto: 2, ancho: 3, estilo: 'arcoiris' },
    ],
  },
  {
    nombre: 'Almacén de regalos',
    tema: 'almacen',
    suelo: [
      '********************************',
      '*##vv#####vv###vv###vv###vv####*',
      '*#bbbbbbhhhhhhhhhhhhhhhhhhhhhh#*',
      '*#bbbbbbhhhhhhhhhhhhhhhhhhhhhh#*',
      '*#bbbbb#hhhhhhhhhhhhhhhhhhhhhhv*',
      '*###b###hhhhhhhhhhhhhhhhhhhhhhv*',
      '*#nnnnn#hhhhhhhhhhhhhhhhhhhhhh#*',
      '*vnnnnn#hhhhhhhhhhhhhhhhhhhhhh#*',
      '*vnnnnnnhhhhhhhhhhhhhhhhhhhhhhv*',
      '*#nnnnn#hcccccccccccccccccccchv*',
      '*#nnnnn#hhhhhhhhhhhhhhhhhhhhhh#*',
      '*##vv######h#####h######hh#####*',
      '*#nnnnn#aaaaaaa#dddd#hhhhhhhhh#*',
      '*vnnnnnvaaaaaaa#dddd#hhhhhhhhhv*',
      '*vxxxxxvaaaaaaa#dddddhhhhhhhssv*',
      '*#xxxxx#aaaaaaa#dddd#hhhhhhhss#*',
      '*##vv#####vv#####vv####vv######*',
      '********************************',
    ],
    objetos: [
      '......P...........P.............',
      '..ggggg.gggggggggggggggggggggg..',
      '..K.....II....p.......B......R..',
      '...J......EEEEE..EEEEE..EEEE....',
      '....l.A..f...l..V....l.f........',
      '..................p..........I..',
      '..DDD.....EEEEE..EEEEE..EEEE.I..',
      '......p..f..l...f......V...l....',
      '....l.......G.......p.....G.....',
      '..K..E......R.....R......R......',
      '..K..E..II...V.....RR...........',
      '..nnnnn...................gggg..',
      '..S.j.S.EE.p..A.WW.W..II.p.RR...',
      '..SCCCS...DDD.........II.lV.....',
      '....o......l.V....l......ff.....',
      '...b.e..OO....R...UU..GG.B......',
      '........ggggggg.................',
      '.............P............P.....',
    ],
    alfombras: [
      { fila: 2, columna: 3, alto: 2, ancho: 3, estilo: 'roja' },
      { fila: 14, columna: 9, alto: 2, ancho: 4, estilo: 'cuadros' },
    ],
  },
  {
    nombre: 'Hangar del trineo',
    tema: 'hangar',
    suelo: [
      '********************************',
      '*###vv######vv###vv###vv###*****',
      '*#mmmmmmm#hhhhhhhhhhhhhhhh#*****',
      '*#mmmmmmmmhhhhhhhhhhhhhhhhv*****',
      '*#mmmmmmm#hhhhhhhhhhhhhhhhv*****',
      '*#mmmmmmm#ppppppppssppppppvppppp',
      '*####m####ppppppppssppppppvppppp',
      '*#nnnnnnn#hhhhhhhhhhhhhhhhv#vv##',
      '*vnnnnnnnnhhhhhhhhhhhhhhhhvnnnn#',
      '*vnnnnnnn#hhhhhhhhhhhhhhhh#xxxxv',
      '*#nnnnnnn#hhhhhhhhhhhhhhhh#xxxx#',
      '*###b#######mm#########h###vv###',
      '*#bbbbbb#mmmmmmmmmm#hhhhhhhhhh#*',
      '*vbbbbbbbmmmmmmmmmm#hhhhhhhhhh#*',
      '*vbbbbbb#mmmmmmmmmmmhhhhhhhhhh#*',
      '*#bbbbbb#mmmmmmmmmm#hhhhhhhhhh#*',
      '*######################vv##vv##*',
      '********************************',
    ],
    objetos: [
      '....P............P..............',
      '..ggggggg.gggggggggggggggg...h..',
      '..YY..MMM..RG.....I.....BB..P.P.',
      '..Y...l....RR...X.V.X...I....h..',
      '...p.V........l....p..l.....F.F.',
      '..G.....Y...f..f....ZZZZ........',
      '............f..f....ZZZZ........',
      '...DDDD.....V....l.........nnnn.',
      '....l......p...MMM...V.....Sj.S.',
      '......V.K..GR...........BI.CCC..',
      '..XX....K..RG..............bo.e.',
      '................................',
      '..K..L.R..l.......B..EEEE....G..',
      '..K.lL....MMM..MM.......l....R..',
      '...J...L...p.....V...I...V.E....',
      '..A..p.L.Q...Q..p.B..II..p.E....',
      '..gggggg.gggggggggg.............',
      '.....P.........P................',
    ],
    alfombras: [
      { fila: 14, columna: 4, alto: 2, ancho: 2, estilo: 'azul' },
    ],
  },
];


/* ---------- 2. Sprites en pixel art ---------- */
/* Los personajes también se dibujan con texto: cada letra es un píxel del color que indica la PALETA
   y el punto es transparente. Los números 1 y 2 son los pies, que solo asoman en ese paso al andar.
   Todos miran hacia la derecha; el CSS los gira según hacia dónde apunten.
   crearSprite() convierte el dibujo en una lista de box-shadow: una sombra cuadrada por píxel.
   Las sombras se miden en em, así el CSS cambia el tamaño de todo el sprite con un solo font-size. */

const PALETA = {
  'C': '#2a8db3', // cian oscuro
  'F': '#6a7088', // metal oscuro
  'G': '#1f8a47', // verde en sombra
  'M': '#4f22b8', // morado oscuro
  'O': '#b85614', // naranja oscuro
  'P': '#a8127f', // rosa oscuro
  'R': '#a3162f', // rojo oscuro
  'S': '#cf9268', // piel en sombra
  'U': '#1c2150', // uniforme oscuro
  'W': '#b9c8e2', // blanco en sombra
  'X': '#8e1328', // gorra en sombra
  'Y': '#c99a1c', // amarillo oscuro
  'c': '#8fe9ff', // cian
  'e': '#b6ff3b', // verde lima (barritas luminosas)
  'f': '#b4bacf', // metal
  'g': '#43d673', // verde del gorro
  'k': '#120e1a', // contorno
  'l': '#fff6c0', // luz de la linterna
  'm': '#8b4dff', // morado
  'n': '#5a3418', // botas, pelo y saco
  'o': '#ff8c2e', // naranja
  'p': '#ff2fd6', // rosa neón
  'r': '#ee3350', // rojo
  's': '#f6cda6', // piel
  'u': '#323a78', // uniforme
  'w': '#ffffff', // blanco
  'x': '#d62a45', // gorra roja
  'y': '#ffd23f', // amarillo
};

const SPRITES = {
  // el duende con su lanzador de bolas de nieve
  duende: [
    '.........................',
    '.......kkk...............',
    '.....kkRsskk.............',
    '..11kRRrrsrrk............',
    '..11kRwwwwkrrk...........',
    '...kRwggggwkrrkkkkkkkk...',
    '.kkkwgGGgggwkrscrwwwcckkk',
    'kwwgggGGgggwskscrwwwccCCw',
    'kWwgggGGgggwskscrwwWccCCw',
    '.kkkwgGGgggwkrsCrwwWCCkkk',
    '...kRwggggwkrrkkkkkkkk...',
    '..22kRwwwwkrrk...........',
    '..22kRRrrsrrk............',
    '.....kkRsskk.............',
    '.......kkk...............',
    '.........................',
  ],
  // vigilante de seguridad con su lanzanieves (la linterna va en la boca del cañón)
  vigilante: [
    '.........................',
    '......kkkkkk.............',
    '.....kUUssuuk............',
    '..11kUUuuskuuk...........',
    '..11kUxxxxkkuuk..........',
    '...kUxxxxxxkkuukkkkkkkkk.',
    '...kxxXXxxxUUkssxwwwffflk',
    '...kxXXXxyyUUkkkxwwwFFflk',
    '...kxXXXxyyUUkkkxwwWFFflk',
    '...kxxXXxxxUUkssxFWFFFflk',
    '...kUxxxxxxkkuukkkkkkkkk.',
    '..22kUxxxxkkuuk..........',
    '..22kUUuuskuuk...........',
    '.....kUUssuuk............',
    '......kkkkkk.............',
    '.........................',
  ],
  // vigilante fuera de combate: tumbado, con la gorra caída, nieve en el pecho y el lanzanieves en el suelo
  vigilanteKo: [
    '.......................',
    '.kkk....kk.............',
    'kxxxk..kssk............',
    'kxyxUk..kuk............',
    'kxxxUk...kuk...........',
    '.kkkkkk..kuukk.........',
    '....ksskkuuuuukkkkkkk..',
    '...ksskkkuuuwyUUUUUnnk.',
    '..knnssssuwwwyuUUUUnnk.',
    '..knssssRuwwwyukkkkkk..',
    '..knnssskuwwWyUUUUUnnk.',
    '...kkskkkuWwuyUUUUUnnk.',
    '.....kkk.kkukkkkkkkkk..',
    '.........kuk...kkkkk...',
    '.........kuk..kxwwflk..',
    '........kuk...kxwFFlk..',
    '.......kssk....kkkkk...',
    '........kk.............',
  ],
  // bola de nieve
  bola: [
    '..kkk..',
    '.kwwwk.',
    'kwwwwwk',
    'kwwwWwk',
    'kwwWWwk',
    '.kwwwk.',
    '..kkk..',
  ],
  // salpicadura de nieve (también es el fogonazo del lanzador)
  salpicadura: [
    '...........',
    '.....w..w..',
    '...w.......',
    '.w.......w.',
    '....www....',
    '....www....',
    '....wwW....',
    '.w...W...w.',
    '...........',
    '..w..w..w..',
    '...........',
  ],
  // estrellitas que dan vueltas sobre un vigilante KO
  estrellas: [
    '......y......',
    '.....ywy.....',
    '......y......',
    '.............',
    '.............',
    '.............',
    '.............',
    '.............',
    '.y.........y.',
    'ywy.......ywy',
    '.y.........y.',
    '.............',
    '.............',
  ],
  // «!» cuando un vigilante te ve
  alarma: [
    '..kk..',
    '.kyyk.',
    '.kywk.',
    '.kywk.',
    '.kywk.',
    '.kyyk.',
    '.kyyk.',
    '.kyyk.',
    '..kk..',
    '..kk..',
    '.kyyk.',
    '.kyyk.',
    '..kk..',
  ],
  // «?» cuando un vigilante te pierde de vista
  duda: [
    '...kkk...',
    '..kccck..',
    '.kcckcck.',
    '..kk.kck.',
    '....kcck.',
    '...kcck..',
    '...kck...',
    '...kck...',
    '....k....',
    '....k....',
    '...kck...',
    '...kck...',
    '....k....',
  ],
  // mira del ratón
  mira: [
    '.....k.....',
    '....kpk....',
    '....kpk....',
    '....kpk....',
    '.kkk.k.kkk.',
    'kpppkwkpppk',
    '.kkk.k.kkk.',
    '....kpk....',
    '....kpk....',
    '....kpk....',
    '.....k.....',
  ],
  // trineo visto de lado con el duende saludando (pantalla de victoria)
  trineo: [
    '.....kwwGGGGkkk...................',
    '.....kwkkkkggggkkk................',
    '......k....kkgggggk...............',
    '.........kk..kwwwwwk..............',
    '........kyykkskssssk..k...........',
    '.......knnnk.ksssksk.ksk..........',
    '......knnSnnk.kssssSkksk..........',
    '.....knnSnnnnkksssskkgk...........',
    '....kknnnnnnnkgggggkgk......kk....',
    '...kyynccnSnnkggggggk....kkkyyk...',
    '...krrrppnnnkkGGgggk....krrrrrk...',
    '...krrrccnnkkkGGgggkkkkkkrrrrk....',
    '...krrryyyyyyyyyyyyyyyyyyyrrrk....',
    '...krrrrrrrrrrrrrrrrrrrrrrrrrk....',
    '...krrrrrrryrrrryrrrryrrrrrrkyk...',
    '...krrRRRRRRRRRRRRRRRRRRRRRRkkyk..',
    '..kkrRRRRRRRRRRRRRRRRRRRRRRk.kyk..',
    '.kykkkkkkykkkkkkkkkkkykkkkkkkyk...',
    '..kyyyyyyyyyyyyyyyyyyyyyyyyyyk....',
    '...kkkkkkkkkkkkkkkkkkkkkkkkkk.....',
  ],
  // duende DJ de la sala de disco, con cascos: una mano en cada plato
  dj: [
    '.........................',
    '.......kkk.....k.........',
    '.....kkpppkkkkksk........',
    '....kMMpppmmmmmsk........',
    '....kMwwkwkkkkkk.........',
    '...kMwggkgwk.............',
    '.kkkwgGGkggwk............',
    'kwwgggGGkggwsk...........',
    'kWwgggGGkggwsk...........',
    '.kkkwgGGkggwk............',
    '...kMwggkgwk.............',
    '....kMwwkwkkkkkk.........',
    '....kMMpppmmmmmsk........',
    '.....kkpppkkkkksk........',
    '.......kkk.....k.........',
    '.........................',
  ],
  // duende DJ con la mano derecha en el mezclador
  dj2: [
    '.........................',
    '.......kkk...............',
    '.....kkpppk..............',
    '....kMMpppk..............',
    '....kMwwkwmkk............',
    '...kMwggkgwmmkkk.........',
    '.kkkwgGGkggwkmmsk........',
    'kwwgggGGkggwskksk........',
    'kWwgggGGkggwsk.k.........',
    '.kkkwgGGkggwk............',
    '...kMwggkgwk.............',
    '....kMwwkwkkkkkk.........',
    '....kMMpppmmmmmsk........',
    '.....kkpppkkkkksk........',
    '.......kkk.....k.........',
    '.........................',
  ],
  // duende DJ con la mano izquierda en el mezclador (las posturas cambian en cada golpe)
  dj3: [
    '.........................',
    '.......kkk.....k.........',
    '.....kkpppkkkkksk........',
    '....kMMpppmmmmmsk........',
    '....kMwwkwkkkkkk.........',
    '...kMwggkgwk.............',
    '.kkkwgGGkggwk............',
    'kwwgggGGkggwsk.k.........',
    'kWwgggGGkggwskksk........',
    '.kkkwgGGkggwkmmsk........',
    '...kMwggkgwmmkkk.........',
    '....kMwwkwmkk............',
    '....kMMpppk..............',
    '.....kkpppk..............',
    '.......kkk...............',
    '.........................',
  ],
  // duende de fiesta con gorro rosa y gafas de neón: los dos brazos arriba
  bailarinRosa: [
    '.............kk..........',
    '.......kkk.kkcsk.........',
    '.....kkCsskcckk..........',
    '....kCCccsckk............',
    '....kCwwwwk..............',
    '...kCwppppwkk............',
    '.kkkwpPPpppwyk...........',
    'kwwpppPPpppwysk..........',
    'kWwpppPPpppwysk..........',
    '.kkkwpPPpppwyk...........',
    '...kCwppppwkk............',
    '....kCwwwwk..............',
    '....kCCccsckk............',
    '.....kkCsskcckk..........',
    '.......kkk.kkcsk.........',
    '.............kk..........',
  ],
  // duende de fiesta rosa señalando hacia delante con un brazo
  bailarinRosa2: [
    '................kk.......',
    '.......kkk...kkkcsk......',
    '.....kkCsskkkccckk.......',
    '....kCCccsccckkk.........',
    '....kCwwwwkkk............',
    '...kCwppppwkk............',
    '.kkkwpPPpppwyk...........',
    'kwwpppPPpppwysk..........',
    'kWwpppPPpppwysk..........',
    '.kkkwpPPpppwyk...........',
    '...kCwppppwksk...........',
    '....kCwwwwcck............',
    '....kCCccskk.............',
    '.....kkCssk..............',
    '.......kkk...............',
    '.........................',
  ],
  // duende de fiesta rosa señalando con el otro brazo
  bailarinRosa3: [
    '.........................',
    '.......kkk...............',
    '.....kkCssk..............',
    '....kCCccskk.............',
    '....kCwwwwcck............',
    '...kCwppppwksk...........',
    '.kkkwpPPpppwyk...........',
    'kwwpppPPpppwysk..........',
    'kWwpppPPpppwysk..........',
    '.kkkwpPPpppwyk...........',
    '...kCwppppwkk............',
    '....kCwwwwkkk............',
    '....kCCccsccckkk.........',
    '.....kkCsskkkccckk.......',
    '.......kkk...kkkcsk......',
    '................kk.......',
  ],
  // duende de fiesta con gorro amarillo y barritas luminosas: los dos brazos arriba
  bailarinAmarillo: [
    '.............kkkk........',
    '.......kkk.kkoseek.......',
    '.....kkOsskookkkk........',
    '....kOOoosokk............',
    '....kOwwwwk..............',
    '...kOwyyyywk.............',
    '.kkkwyYYyyywk............',
    'kwwyyyYYyyywsk...........',
    'kWwyyyYYyyywsk...........',
    '.kkkwyYYyyywk............',
    '...kOwyyyywk.............',
    '....kOwwwwk..............',
    '....kOOoosokk............',
    '.....kkOsskookkkk........',
    '.......kkk.kkoseek.......',
    '.............kkkk........',
  ],
  // duende de fiesta amarillo señalando hacia delante con un brazo
  bailarinAmarillo2: [
    '................kkkek....',
    '.......kkk...kkkosek.....',
    '.....kkOsskkkoookkk......',
    '....kOOoosoookkk.........',
    '....kOwwwwkkk............',
    '...kOwyyyywk.............',
    '.kkkwyYYyyywk............',
    'kwwyyyYYyyywsk...........',
    'kWwyyyYYyyywsk...........',
    '.kkkwyYYyyywk............',
    '...kOwyyyywksk...........',
    '....kOwwwwook............',
    '....kOOooskk.............',
    '.....kkOssk..............',
    '.......kkk...............',
    '.........................',
  ],
  // duende de fiesta amarillo señalando con el otro brazo
  bailarinAmarillo3: [
    '.........................',
    '.......kkk...............',
    '.....kkOssk..............',
    '....kOOooskk.............',
    '....kOwwwwook............',
    '...kOwyyyywksk...........',
    '.kkkwyYYyyywk............',
    'kwwyyyYYyyywsk...........',
    'kWwyyyYYyyywsk...........',
    '.kkkwyYYyyywk............',
    '...kOwyyyywk.............',
    '....kOwwwwkkk............',
    '....kOOoosoookkk.........',
    '.....kkOsskkkoookkk......',
    '.......kkk...kkkosek.....',
    '................kkkek....',
  ],
};

function crearSprite(dibujo, paso = 0) {
  const sombras = [];
  dibujo.forEach((fila, y) => {
    [...fila].forEach((letra, x) => {
      const esPie = letra === '1' || letra === '2';
      if (letra === '.' || (esPie && letra !== String(paso))) {
        return; // píxel transparente o pie de otro paso
      }
      const color = esPie ? PALETA['n'] : PALETA[letra];
      // En em: 1em = un píxel del sprite. El 0.06em de más tapa las rayitas que a veces quedan entre píxeles
      sombras.push(`${x}em ${y}em 0 0.06em ${color}`);
    });
  });
  return sombras.join(', ');
}

// Guarda cada sprite en una variable CSS de :root (--sprite-duende, --sprite-duende-paso1…)
function prepararSprites() {
  const raiz = document.documentElement.style;
  for (const [nombre, dibujo] of Object.entries(SPRITES)) {
    raiz.setProperty(`--sprite-${nombre}`, crearSprite(dibujo));
  }
  // Los que andan tienen además dos fotogramas con los pies
  for (const nombre of ['duende', 'vigilante']) {
    raiz.setProperty(`--sprite-${nombre}-paso1`, crearSprite(SPRITES[nombre], 1));
    raiz.setProperty(`--sprite-${nombre}-paso2`, crearSprite(SPRITES[nombre], 2));
  }
}


/* ---------- 3. Configuración ---------- */

// Duende
const VELOCIDAD_JUGADOR = 4.5; // casillas por segundo
const RADIO_JUGADOR = 0.28;    // medio lado de la caja de choque del duende, en casillas
const SUELOS_SOLIDOS = ['exterior', 'muro', 'ventana'];

// Bolas de nieve
const MAX_BOLAS = 3;           // bolas de nieve que caben en el lanzador
const TIEMPO_RECARGA = 1.5;    // segundos que tarda en rellenarse cada bola
const ESPERA_DISPARO = 0.25;   // segundos mínimos entre dos disparos
const VELOCIDAD_BOLA = 12;     // casillas por segundo
const ALCANCE_BOLA = 16;       // casillas que recorre como mucho
const RADIO_IMPACTO = 0.4;     // distancia a la que una bola le da a un vigilante

// Vigilantes
const VELOCIDAD_PATRULLA = 1.6;    // casillas por segundo
const VELOCIDAD_PERSECUCION = 3.6; // casillas por segundo (el duende va a 4,5: se les puede escapar)
const VELOCIDAD_GIRO = 5;          // radianes por segundo
const RADIO_VIGILANTE = 0.3;       // medio lado de la caja de choque de los vigilantes, en casillas
const PASILLO_MAXIMO = 5;          // casillas que mide como mucho cada mitad de una ruta de patrulla
const PAUSA_EXTREMO = 1;           // segundos que se para en cada extremo de su ruta
const TIEMPO_MIRADA = 1.5;         // segundos que mira hacia cada lado cuando vigila sin moverse
const TIEMPO_ATASCO = 0.8;         // segundos sin avanzar para dar por llegado a un vigilante atascado
const ALCANCE_VISION = 8;          // hasta dónde llega la luz de la linterna, en casillas
const ANGULO_VISION = 0.61;        // media apertura de la luz, en radianes (unos 35°)
const RAYOS_LUZ = 24;              // en cuántos trozos se divide la luz para dibujarla
const TIEMPO_REACCION = 0.4;       // segundos que tarda en salir corriendo cuando te ve
const TIEMPO_OLVIDO = 0.5;         // segundos sin verte que aguanta antes de darte por perdido
const DISTANCIA_ALCANCE = 0.7;     // a esta distancia un vigilante que te persigue te pilla
const ALTURA_AVISO = 0.9;          // casillas por encima del vigilante a las que sale el «!» o el «?»
const TIEMPO_VIGILANCIA = 4;       // segundos que mira a su alrededor donde te perdió antes de volver a su puesto
const DISTANCIA_PERSONAL = 0.8;    // si un vigilante quieto tiene a otro más cerca que esto, se aparta (así no se amontonan)
const VELOCIDAD_APARTARSE = 0.8;   // casillas por segundo a las que se apartan (menos que andando: así se les adelanta)
const DISTANCIA_COMPANERO = 10;    // casillas: a esta distancia o menos, y sin paredes en medio, ve caer a un compañero

// Disparos de los vigilantes
const VELOCIDAD_BOLA_VIGILANTE = 7;   // casillas por segundo (las del duende van a 12): se pueden esquivar
const TIEMPO_PUNTERIA = 0.5;          // segundos que te apunta con el láser antes de cada disparo
const ESPERA_DISPARO_VIGILANTE = 1.8; // segundos que pasan como mínimo entre dos disparos del mismo vigilante
const ALCANCE_DISPARO = 9;            // casillas: si estás más lejos, no dispara
const PRECISION_PUNTERIA = 0.15;      // radianes (unos 9°): para apuntarte tiene que mirarte casi de frente
const RADIO_IMPACTO_DUENDE = 0.35;    // distancia a la que una bola de un vigilante le da al duende

// Alarma
const TIEMPO_RADIO = 1;               // segundos que tarda en avisar por radio: si lo dejas KO antes, no hay alarma
const DURACION_ALARMA = 12;           // segundos que dura la alarma desde la última vez que alguien te vio

// Puntos
const PUNTOS_KO = 100;             // por cada KO, multiplicados por el combo
const PUNTOS_SIGILO = 50;          // extra si el vigilante no te estaba persiguiendo ni sonaba la alarma
const PUNTOS_PLANTA = 500;         // por superar una planta
const PUNTOS_VIDA = 300;           // por cada vida que te quede al escapar
const VENTANA_COMBO = 5;           // segundos que tienes para el siguiente KO del combo
const CLAVE_RECORD = 'polo-neon-record'; // nombre con el que se guarda el récord en localStorage

// Música
const VOLUMEN_MUSICA = 0.4;        // de 0 a 1: la canción está masterizada muy alta
const VOLUMEN_PILLADO = 0.35;      // al pillarte, la música baja a esta parte de su volumen
const CLAVE_SILENCIO = 'polo-neon-silencio'; // en localStorage se guarda si la quieres silenciada

// Ritmo de la canción. La analicé con librosa (una librería de Python para analizar audio):
// va a 136 golpes por minuto todo el rato y el primer golpe suena a los 0,042 s.
// Con eso y musica.currentTime sabemos en qué golpe va la canción en cada momento
const GOLPES_POR_MINUTO = 136;
const PRIMER_GOLPE = 0.042;        // segundos
// Partes de la canción: [golpe en el que empieza, intensidad]. Intensidad: 0 tranquila, 1 media, 2 drop
// y -1 el silencio de justo antes de cada drop (las luces se apagan para que el drop entre con más fuerza)
const PARTES_CANCION = [
  [0, 0],     // intro (0 s)
  [72, 1],    // entran los platillos (31,8 s)
  [160, -1],  // silencio (70,6 s)
  [162, 2],   // primer drop (71,5 s)
  [226, 0],   // parte tranquila (99,8 s)
  [266, 1],   // vuelve a subir (117,4 s)
  [350, -1],  // parón (154,5 s)
  [356, 2],   // segundo drop (157,1 s)
  [486, 1],   // baja un poco (214,5 s)
  [530, 0],   // final (233,9 s)
];

// Luces de la planta
const TONOS_LUZ = [310, 185, 45, 145, 265]; // colores en la rueda de color (HSL): rosa, cian, amarillo, verde y morado
const TONO_ALARMA = 350;                    // rojo: con la alarma sonando, todas las luces se ponen rojas
const GOLPES_POR_COLOR = [8, 4, 1];         // cada cuántos golpes cambia de color: tranquila, media y drop
const FUERZA_LUZ = [0.12, 0.16, 0.2];      // opacidad de la luz (de 0 a 1): tranquila, media y drop

// Vidas y salida
const VIDAS = 3;                   // vidas para toda la partida
const ESPERA_AVISO_SALIDA = 2;     // segundos entre dos «Faltan N vigilantes»
const ESPERA_DERROTA = 2.5;        // segundos que se ve «¡Pillado!» antes de la pantalla de derrota

// Teclas de cada dirección. event.code indica la tecla física, así que no depende del idioma del teclado
const TECLAS = {
  arriba: ['KeyW', 'ArrowUp'],
  abajo: ['KeyS', 'ArrowDown'],
  izquierda: ['KeyA', 'ArrowLeft'],
  derecha: ['KeyD', 'ArrowRight'],
};


/* ---------- 4. Elementos de la página ---------- */

const pantallas = document.querySelectorAll('.pantalla');
const pantallaJuego = document.getElementById('pantalla-juego');
const capaMapa = document.getElementById('mapa');
const capaDecoracion = document.getElementById('decoracion');
const capaEntidades = document.getElementById('entidades');
const zonaJuego = document.getElementById('zona-juego');
const contadorBolas = document.querySelector('.bolas');
const bolasMarcador = document.querySelectorAll('.bola');
const mira = document.getElementById('mira');
const textoPlanta = document.getElementById('planta-actual');
const cartelPlanta = document.getElementById('cartel-planta');
const textoCartelNumero = document.getElementById('cartel-numero');
const textoCartelNombre = document.getElementById('cartel-nombre');
const textoPuntos = document.getElementById('puntos');
const textoCombo = document.getElementById('combo');
const textoTiempo = document.getElementById('tiempo');               // reloj del marcador
const textoTiempoPlanta = document.getElementById('tiempo-planta');  // en el aviso «¡Planta superada!»
const textoTiempoTotal = document.getElementById('tiempo-total');    // en la pantalla de victoria
const corazones = document.querySelectorAll('.corazon');
const avisoPillado = document.getElementById('aviso-pillado');
const textoVidasRestantes = document.getElementById('vidas-restantes');
const pistaReintentar = document.getElementById('pista-reintentar');
const textoPuntosPerdidos = document.getElementById('puntos-perdidos');
const avisoPlanta = document.getElementById('aviso-planta');
const textoPuntosPlanta = document.getElementById('puntos-planta');
const textoPuntosTotal = document.getElementById('puntos-total');
const textoPuntosVictoria = document.getElementById('puntos-victoria');
const textoResumenPlantas = document.getElementById('resumen-plantas');
const textoBonusVidas = document.getElementById('bonus-vidas');
const textoPlantasSuperadas = document.getElementById('plantas-superadas');
const textoPuntosDerrota = document.getElementById('puntos-derrota');
const textosRecord = document.querySelectorAll('.record-actual');    // portada y pantallas finales
const avisosNuevoRecord = document.querySelectorAll('.nuevo-record'); // en las pantallas finales
const lineasRecord = document.querySelectorAll('.record-final');      // «Récord: N puntos» al terminar
const botonSiguiente = document.getElementById('boton-siguiente');
const botonJugar = document.getElementById('boton-jugar');
const botonesRepetir = document.querySelectorAll('#boton-repetir-victoria, #boton-repetir-derrota');
const musica = document.getElementById('musica');
const botonMusica = document.getElementById('boton-musica');
const luces = document.getElementById('luces');


/* ---------- 5. Estado de la partida ---------- */

const partida = {
  enMarcha: false,
  planta: 0,       // posición de la planta actual en PLANTAS (0, 1 o 2)
  vidas: VIDAS,    // vidas que quedan para toda la partida
  puntos: 0,       // puntos de las plantas ya superadas
  puntosPlanta: 0, // puntos de la planta actual (se pierden si te pillan)
  combo: 0,        // KO seguidos
  tiempoCombo: 0,  // segundos que quedan para seguir el combo
  tiempoPlanta: 0, // segundos jugados en la planta actual (sigue contando aunque reintentes)
  tiempoTotal: 0,  // segundos de las plantas ya superadas
  pillado: false,  // true mientras se ve el aviso «¡Pillado!»: entonces la R reintenta la planta
  salida: null,    // { x, y }: centro de la salida, para escribir mensajes encima
  salidaAbierta: false,
  esperaAvisoSalida: 0, // segundos que faltan para poder repetir el «Faltan N vigilantes»
  columnas: 0,
  solidas: [],   // solidas[fila][columna] vale true si en esa casilla no se puede entrar
  jugador: null, // { x, y, angulo, ficha }: x e y son el centro del duende, en casillas
  vigilantes: [], // { x, y, angulo, ko, ficha, estado, puesto, ruta, destino… } (ver crearVigilante)
  // Bolas de nieve en vuelo: { x, y, dx, dy, velocidad, recorrido, tirador, elemento }.
  // tirador es el vigilante que la ha lanzado (null si la ha lanzado el duende)
  proyectiles: [],
  bolas: MAX_BOLAS, // bolas que quedan en el lanzador
  recarga: 0,      // segundos acumulados para la siguiente bola
  esperaDisparo: 0, // segundos que faltan para poder volver a disparar
  alarma: 0,       // segundos que le quedan a la alarma (0: apagada)
  dj: null,        // ficha del duende DJ de la sala de disco
  bailarines: [],  // fichas de los duendes que bailan en la pista
  altavoces: [],   // altavoces de la sala de disco
  pista: [],       // baldosas de la pista de baile
  pasoPista: null, // combinación de colores que tiene ahora la pista (de 0 a 3)
  distancias: new Map(), // mapas de distancias ya calculados en esta planta (ver distanciasHasta)
};

const teclas = new Set();     // códigos de las teclas que están pulsadas ahora mismo
const raton = { x: 0, y: 0 }; // posición del ratón dentro de la zona de juego, en casillas


/* ---------- 6. Pantallas ---------- */

// Deja activa solo la pantalla con ese id; el CSS se encarga del fundido
function mostrarPantalla(id) {
  pantallas.forEach((pantalla) => {
    pantalla.classList.toggle('activa', pantalla.id === id);
  });
}


/* ---------- 7. Efectos y animaciones ---------- */

// Pasa una posición en casillas (y, si se indica, un ángulo en radianes) al CSS,
// que es quien coloca y gira el elemento con transform
function situar(elemento, x, y, angulo = null) {
  elemento.style.setProperty('--x', x);
  elemento.style.setProperty('--y', y);
  if (angulo !== null) {
    elemento.style.setProperty('--angulo', angulo + 'rad');
  }
}

// Lanza una animación CSS de una sola vez poniendo una clase, y la quita al terminar.
// Si la animación todavía no había terminado, para que vuelva a empezar hay que quitar la clase y obligar
// al navegador a darse cuenta antes de ponerla otra vez (leer offsetWidth recalcula la página).
// Recalcular la página en mitad de un fotograma es lento, así que solo lo hacemos cuando hace falta
function animarUnaVez(elemento, clase) {
  if (elemento.classList.contains(clase)) {
    elemento.classList.remove(clase);
    void elemento.offsetWidth;
  }
  elemento.classList.add(clase);
  elemento.addEventListener('animationend', function alTerminar(evento) {
    if (evento.target === elemento) {
      elemento.classList.remove(clase);
      elemento.removeEventListener('animationend', alTerminar);
    }
  });
}

// Crea un elemento con su sprite en la capa de personajes, en la posición (x, y) en casillas
function crearEnCapa(clase, x, y) {
  const elemento = document.createElement('div');
  elemento.className = clase;
  situar(elemento, x, y);
  capaEntidades.appendChild(elemento);
  return elemento;
}

// Efectos que se borran solos cuando acaba su animación
function crearEfecto(clase, x, y) {
  const efecto = crearEnCapa(clase, x, y);
  efecto.addEventListener('animationend', () => efecto.remove());
  return efecto;
}

// «extra» es una clase opcional para cambiar el estilo (por ejemplo, 'largo')
function mostrarTexto(texto, x, y, extra = '') {
  crearEfecto(`texto-flotante ${extra}`, x, y).textContent = texto;
}


/* ---------- 8. Mapa: dibujo y choques ---------- */

const DIRECCIONES = {
  arriba: [-1, 0],
  abajo: [1, 0],
  izquierda: [0, -1],
  derecha: [0, 1],
};

// Las ventanas se unen a los muros como si fueran muro
function familia(tipo) {
  return tipo === 'ventana' ? 'muro' : tipo;
}

// Devuelve el tipo de una casilla y avisa si la letra no está en el diccionario
function leerTipo(capa, diccionario, fila, columna) {
  const letra = capa[fila][columna];
  if (!(letra in diccionario)) {
    console.warn(`Letra desconocida «${letra}» en la fila ${fila}, columna ${columna}`);
  }
  return diccionario[letra];
}

// Variante 0, 1 o 2 según la posición: da variedad (manchas, colores…) sin usar azar
function variante(fila, columna) {
  return 'v' + ((fila * 7 + columna * 3) % 3);
}

// Añade con-arriba, con-abajo, con-izquierda o con-derecha si la vecina es de la misma familia.
// El CSS usa esas clases para unir los muros y poner bordes solo por fuera.
function marcarVecinas(elemento, capa, diccionario, fila, columna) {
  const propia = familia(diccionario[capa[fila][columna]]);
  for (const [lado, [df, dc]] of Object.entries(DIRECCIONES)) {
    const letra = capa[fila + df]?.[columna + dc]; // undefined si nos salimos del mapa
    if (letra !== undefined && familia(diccionario[letra]) === propia) {
      elemento.classList.add('con-' + lado);
    }
  }
}

// En esquinas, cruces y extremos el muro lleva un poste
function ponerPoste(casilla) {
  const tiene = (lado) => casilla.classList.contains('con-' + lado);
  const tramoHorizontal = tiene('izquierda') && tiene('derecha') && !tiene('arriba') && !tiene('abajo');
  const tramoVertical = tiene('arriba') && tiene('abajo') && !tiene('izquierda') && !tiene('derecha');
  if (!tramoHorizontal && !tramoVertical) {
    casilla.classList.add('poste');
  }
}

// Las mayúsculas son objetos sólidos, salvo J y V, que solo marcan dónde empiezan los personajes
function esObjetoSolido(letra) {
  return /[A-Z]/.test(letra) && letra !== 'J' && letra !== 'V';
}

// Tabla de casillas sólidas (muros, ventanas, nieve de fuera y objetos) para los choques
function calcularSolidas(planta) {
  const solidas = [];
  for (let fila = 0; fila < planta.suelo.length; fila++) {
    solidas.push([]);
    for (let columna = 0; columna < planta.suelo[fila].length; columna++) {
      const sueloSolido = SUELOS_SOLIDOS.includes(SUELOS[planta.suelo[fila][columna]]);
      const objetoSolido = esObjetoSolido(planta.objetos[fila][columna]);
      solidas[fila].push(sueloSolido || objetoSolido);
    }
  }
  return solidas;
}

// Centro de la salida: la media de las posiciones de sus casillas
function buscarSalida(planta) {
  let sumaX = 0;
  let sumaY = 0;
  let casillas = 0;
  for (let fila = 0; fila < planta.suelo.length; fila++) {
    for (let columna = 0; columna < planta.suelo[fila].length; columna++) {
      if (SUELOS[planta.suelo[fila][columna]] === 'salida') {
        sumaX += columna + 0.5;
        sumaY += fila + 0.5;
        casillas++;
      }
    }
  }
  return { x: sumaX / casillas, y: sumaY / casillas };
}

function dibujarSuelo(planta) {
  const filas = planta.suelo.length;
  const columnas = planta.suelo[0].length;

  for (let fila = 0; fila < filas; fila++) {
    for (let columna = 0; columna < columnas; columna++) {
      const suelo = leerTipo(planta.suelo, SUELOS, fila, columna);
      const casilla = document.createElement('div');
      casilla.className = `casilla ${suelo || 'negra'} ${variante(fila, columna)}`;
      marcarVecinas(casilla, planta.suelo, SUELOS, fila, columna);
      if (familia(suelo) === 'muro') {
        ponerPoste(casilla);
      }
      capaMapa.appendChild(casilla);
    }
  }
}

/* --- Choques: qué casillas se pueden pisar y qué hay en línea recta --- */

// Fuera del mapa también cuenta como sólido
function esSolida(fila, columna) {
  return partida.solidas[fila]?.[columna] ?? true;
}

// ¿Chocaría una caja de choque centrada en (x, y)? Miramos todas las casillas que pisaría
function chocaria(x, y, radio) {
  for (let fila = Math.floor(y - radio); fila <= Math.floor(y + radio); fila++) {
    for (let columna = Math.floor(x - radio); columna <= Math.floor(x + radio); columna++) {
      if (esSolida(fila, columna)) {
        return true;
      }
    }
  }
  return false;
}

// Avanza desde (x, y) en la dirección de un ángulo, a pasitos de 0,05 casillas, hasta chocar con algo sólido.
// Devuelve la distancia que ha podido recorrer (como mucho, «maximo»).
// La usan la luz (para saber dónde se corta) y la vista (para saber si hay algo en medio).
function distanciaLibre(x, y, angulo, maximo) {
  const dx = Math.cos(angulo);
  const dy = Math.sin(angulo);
  for (let distancia = 0; distancia < maximo; distancia += 0.05) {
    if (esSolida(Math.floor(y + dy * distancia), Math.floor(x + dx * distancia))) {
      return distancia;
    }
  }
  return maximo;
}

// Mueve a un personaje (el duende o un vigilante) dx y dy casillas sin atravesar nada sólido.
// Cada eje se mueve por separado: si uno choca, el otro sigue y el personaje resbala por la pared
function moverConChoques(personaje, dx, dy, radio) {
  if (!chocaria(personaje.x + dx, personaje.y, radio)) {
    personaje.x += dx;
  }
  if (!chocaria(personaje.x, personaje.y + dy, radio)) {
    personaje.y += dy;
  }
}

// ¿Puede ir en línea recta de (x1, y1) a (x2, y2) sin rozar nada? Lanzamos tres rayos:
// uno por el centro y uno por cada lado, separados lo que mide el personaje de ancho
function caminoLibre(x1, y1, x2, y2, radio) {
  const distancia = Math.hypot(x2 - x1, y2 - y1);
  const angulo = Math.atan2(y2 - y1, x2 - x1);
  const ladoX = -Math.sin(angulo) * radio;
  const ladoY = Math.cos(angulo) * radio;
  return [0, 1, -1].every((lado) =>
    distanciaLibre(x1 + ladoX * lado, y1 + ladoY * lado, angulo, distancia) >= distancia);
}

/* --- Caminos: el mapa de distancias --- */
/* Para ir a por ti desde otra sala, un vigilante no puede andar en línea recta: se chocaría con las paredes.
   Por eso usamos un «mapa de distancias»: una tabla con los pasos que hay desde cada casilla hasta el objetivo.
   Se rellena con una búsqueda en anchura (BFS, en inglés): el objetivo vale 0, sus vecinas libres valen 1,
   las vecinas de esas valen 2… como una mancha de tinta que se extiende por los pasillos sin atravesar paredes.
   Para llegar, basta con ir siempre a la casilla vecina con el número más pequeño. */

const DIAGONALES = [[-1, -1], [-1, 1], [1, -1], [1, 1]];

function calcularDistancias(filaObjetivo, columnaObjetivo) {
  const distancias = partida.solidas.map((fila) => fila.map(() => Infinity));
  distancias[filaObjetivo][columnaObjetivo] = 0;
  const cola = [[filaObjetivo, columnaObjetivo]];
  // Recorremos la cola con un índice en vez de sacar elementos con shift(), que es más lento
  for (let i = 0; i < cola.length; i++) {
    const [fila, columna] = cola[i];
    for (const [df, dc] of Object.values(DIRECCIONES)) {
      const f = fila + df;
      const c = columna + dc;
      if (!esSolida(f, c) && distancias[f][c] === Infinity) {
        distancias[f][c] = distancias[fila][columna] + 1;
        cola.push([f, c]);
      }
    }
  }
  return distancias;
}

// Cada mapa se calcula una sola vez por casilla objetivo y se guarda: así, si varios vigilantes
// van al mismo sitio, no se repite el trabajo
function distanciasHasta(x, y) {
  const fila = Math.floor(y);
  const columna = Math.floor(x);
  const clave = `${fila},${columna}`;
  if (!partida.distancias.has(clave)) {
    partida.distancias.set(clave, calcularDistancias(fila, columna));
  }
  return partida.distancias.get(clave);
}

// Centro de la casilla vecina a la que tiene que ir el personaje para acercarse a (x, y).
// En diagonal solo si las dos casillas de los lados están libres: así no se come las esquinas.
// Devuelve null si ya está en la casilla del objetivo o si no hay camino.
function siguienteCasilla(personaje, x, y) {
  const distancias = distanciasHasta(x, y);
  const fila = Math.floor(personaje.y);
  const columna = Math.floor(personaje.x);
  let mejor = null;
  let menor = distancias[fila]?.[columna] ?? Infinity;
  for (const [df, dc] of [...Object.values(DIRECCIONES), ...DIAGONALES]) {
    const diagonal = df !== 0 && dc !== 0;
    if (diagonal && (esSolida(fila + df, columna) || esSolida(fila, columna + dc))) {
      continue;
    }
    const distancia = distancias[fila + df]?.[columna + dc] ?? Infinity;
    if (distancia < menor) {
      menor = distancia;
      mejor = { x: columna + dc + 0.5, y: fila + df + 0.5 };
    }
  }
  return mejor;
}


/* ---------- 9. Decoración y personajes ---------- */

// Coloca un elemento en la cuadrícula de decoración ocupando alto × ancho casillas
function colocar(elemento, fila, columna, alto, ancho) {
  elemento.style.gridArea = `${fila + 1} / ${columna + 1} / span ${alto} / span ${ancho}`;
  elemento.style.setProperty('--alto', alto);
  elemento.style.setProperty('--ancho', ancho);
  if (alto > ancho) {
    elemento.classList.add('vertical');
  }
  capaDecoracion.appendChild(elemento);
}

// Busca hasta dónde llega un objeto unible: primero a la derecha y luego hacia abajo
function medirRectangulo(capa, fila, columna) {
  const letra = capa[fila][columna];
  let ancho = 1;
  while (capa[fila][columna + ancho] === letra) {
    ancho++;
  }
  let alto = 1;
  while (fila + alto < capa.length && capa[fila + alto].slice(columna, columna + ancho) === letra.repeat(ancho)) {
    alto++;
  }
  return { alto, ancho };
}

// Ficha de un personaje, centrada en su casilla (por eso sumamos 0.5)
function crearFicha(tipo, fila, columna, angulo = 0) {
  const ficha = document.createElement('div');
  ficha.className = 'sprite ficha ' + tipo;
  situar(ficha, columna + 0.5, fila + 0.5, angulo);
  capaEntidades.appendChild(ficha);
  return ficha;
}

function dibujarAlfombras(planta) {
  for (const alfombra of planta.alfombras) {
    const elemento = document.createElement('div');
    elemento.className = 'alfombrilla ' + alfombra.estilo;
    colocar(elemento, alfombra.fila, alfombra.columna, alfombra.alto, alfombra.ancho);
  }
}

function dibujarObjetos(planta) {
  const capa = planta.objetos;
  const ocupadas = new Set(); // casillas que ya forman parte de un objeto unible

  for (let fila = 0; fila < capa.length; fila++) {
    for (let columna = 0; columna < capa[fila].length; columna++) {
      const tipo = leerTipo(capa, OBJETOS, fila, columna);
      if (!tipo || ocupadas.has(`${fila},${columna}`)) {
        continue;
      }
      if (tipo === 'jugador') {
        const ficha = crearFicha(tipo, fila, columna);
        partida.jugador = { x: columna + 0.5, y: fila + 0.5, angulo: 0, ficha };
        continue;
      }
      if (tipo === 'vigilante') {
        partida.vigilantes.push(crearVigilante(fila, columna, partida.vigilantes.length));
        continue;
      }
      if (tipo === 'dj') {
        partida.dj = crearFicha('dj', fila, columna, Math.PI / 2); // mira hacia abajo, a la pista
        continue;
      }
      if (tipo.startsWith('bailarin')) {
        // Clases «bailarin» (lo común a los dos) y «bailarin-rosa» o «bailarin-amarillo». Miran hacia arriba, al DJ
        partida.bailarines.push(crearFicha(`bailarin ${tipo}`, fila, columna, -Math.PI / 2));
        continue;
      }

      let medida = { alto: 1, ancho: 1 };
      if (UNIBLES.includes(tipo)) {
        medida = medirRectangulo(capa, fila, columna);
        for (let f = fila; f < fila + medida.alto; f++) {
          for (let c = columna; c < columna + medida.ancho; c++) {
            ocupadas.add(`${f},${c}`);
          }
        }
      }

      const pieza = document.createElement('div');
      const clase = esObjetoSolido(capa[fila][columna]) ? 'solido' : 'decorado';
      pieza.className = `pieza ${tipo} ${clase} ${variante(fila, columna)}`;
      colocar(pieza, fila, columna, medida.alto, medida.ancho);
    }
  }
}

function dibujarMapa(planta) {
  // El CSS usa estas variables para montar las cuadrículas y calcular su tamaño
  pantallaJuego.style.setProperty('--columnas', planta.suelo[0].length);
  pantallaJuego.style.setProperty('--filas', planta.suelo.length);
  capaMapa.className = 'mapa ' + planta.tema; // cada planta tiene sus propios colores
  partida.columnas = planta.suelo[0].length;
  partida.solidas = calcularSolidas(planta);
  partida.salida = buscarSalida(planta);
  partida.vigilantes = [];
  partida.proyectiles = [];
  partida.distancias = new Map(); // los mapas de distancias de la planta anterior ya no sirven
  partida.dj = null;
  partida.bailarines = [];

  // Borramos la planta anterior, si la había
  capaMapa.innerHTML = '';
  capaDecoracion.innerHTML = '';
  capaEntidades.innerHTML = '';

  dibujarSuelo(planta);
  dibujarAlfombras(planta);
  dibujarObjetos(planta);
  prepararLuces(planta);
  prepararDisco();
}


/* ---------- 10. Controles: teclado y ratón ---------- */

const TECLAS_DEL_JUEGO = Object.values(TECLAS).flat();

document.addEventListener('keydown', (evento) => {
  teclas.add(evento.code);
  // Durante la partida, las flechas no deben mover la página
  if (partida.enMarcha && TECLAS_DEL_JUEGO.includes(evento.code)) {
    evento.preventDefault();
  }
  // Tras un «¡Pillado!», la R vuelve a empezar la planta.
  // evento.repeat es true si la tecla se ha quedado pulsada: así solo cuenta la primera pulsación
  if (evento.code === 'KeyR' && partida.pillado && !evento.repeat) {
    reintentarPlanta();
  }
  // La M silencia la música o la vuelve a activar, en cualquier pantalla
  if (evento.code === 'KeyM' && !evento.repeat) {
    alternarMusica();
  }
});

document.addEventListener('keyup', (evento) => {
  teclas.delete(evento.code);
});

// Si la ventana pierde el foco, olvidamos las teclas para que el duende no siga andando solo
window.addEventListener('blur', () => teclas.clear());

// Pasamos la posición del ratón de píxeles a casillas, igual que la del duende
function seguirRaton(evento) {
  const caja = zonaJuego.getBoundingClientRect();
  const pixelesPorCasilla = caja.width / partida.columnas;
  raton.x = (evento.clientX - caja.left) / pixelesPorCasilla;
  raton.y = (evento.clientY - caja.top) / pixelesPorCasilla;
  situar(mira, raton.x, raton.y);
}

zonaJuego.addEventListener('mousemove', seguirRaton);

// Al entrar también colocamos la mira: si el mapa aparece bajo el ratón, no debe salir en la esquina
zonaJuego.addEventListener('mouseenter', (evento) => {
  seguirRaton(evento);
  mira.classList.add('visible');
});

zonaJuego.addEventListener('mouseleave', () => mira.classList.remove('visible'));

// Clic izquierdo: disparar. preventDefault evita que el navegador empiece a seleccionar cosas
zonaJuego.addEventListener('mousedown', (evento) => {
  if (evento.button === 0 && partida.enMarcha) {
    evento.preventDefault();
    disparar();
  }
});


/* ---------- 11. Jugador ---------- */

function pulsada(direccion) {
  return TECLAS[direccion].some((codigo) => teclas.has(codigo));
}

function moverJugador(dt) {
  const jugador = partida.jugador;
  let dx = 0;
  let dy = 0;
  if (pulsada('izquierda')) { dx -= 1; }
  if (pulsada('derecha')) { dx += 1; }
  if (pulsada('arriba')) { dy -= 1; }
  if (pulsada('abajo')) { dy += 1; }

  // En diagonal multiplicamos por 1/√2 para no ir más rápido que en línea recta
  if (dx !== 0 && dy !== 0) {
    dx *= Math.SQRT1_2;
    dy *= Math.SQRT1_2;
  }

  const paso = VELOCIDAD_JUGADOR * dt;
  moverConChoques(jugador, dx * paso, dy * paso, RADIO_JUGADOR);

  jugador.ficha.classList.toggle('andando', dx !== 0 || dy !== 0);
}

// El duende mira hacia el ratón: Math.atan2 da el ángulo de la flecha que va del duende al ratón
function apuntar() {
  const jugador = partida.jugador;
  jugador.angulo = Math.atan2(raton.y - jugador.y, raton.x - jugador.x);
}

function dibujarJugador() {
  const { x, y, angulo, ficha } = partida.jugador;
  situar(ficha, x, y, angulo);
}


/* ---------- 12. Bolas de nieve e impactos ---------- */

function disparar() {
  if (partida.esperaDisparo > 0) {
    return;
  }
  if (partida.bolas === 0) {
    animarUnaVez(contadorBolas, 'sin-municion'); // el marcador tiembla: no quedan bolas
    return;
  }
  partida.bolas--;
  partida.esperaDisparo = ESPERA_DISPARO;

  // La bola sale del centro del duende por debajo del dibujo, así parece que sale por la boca del lanzador
  const { x, y, angulo, ficha } = partida.jugador;
  const elemento = crearEnCapa('sprite bola-nieve', x, y);
  partida.proyectiles.push({
    x, y, dx: Math.cos(angulo), dy: Math.sin(angulo), velocidad: VELOCIDAD_BOLA, recorrido: 0, tirador: null, elemento,
  });
  animarUnaVez(ficha, 'disparando'); // retroceso y fogonazo de nieve
}

// Cada TIEMPO_RECARGA segundos el lanzador recupera una bola (hasta MAX_BOLAS)
function recargar(dt) {
  partida.esperaDisparo = Math.max(0, partida.esperaDisparo - dt);
  if (partida.bolas === MAX_BOLAS) {
    partida.recarga = 0;
    return;
  }
  partida.recarga += dt;
  if (partida.recarga >= TIEMPO_RECARGA) {
    partida.recarga = 0;
    partida.bolas++;
    animarUnaVez(partida.jugador.ficha, 'recargando'); // destello del duende al recargar
  }
}

// Marcador: bolas llenas, la que se está rellenando (con su progreso en --carga) y las vacías
function dibujarMarcadorBolas() {
  bolasMarcador.forEach((bola, i) => {
    bola.classList.toggle('cargada', i < partida.bolas);
    bola.classList.toggle('recargando', i === partida.bolas);
  });
  contadorBolas.style.setProperty('--carga', partida.recarga / TIEMPO_RECARGA);
}

function vigilanteTocado(x, y) {
  return partida.vigilantes.find((v) => !v.ko && Math.hypot(v.x - x, v.y - y) < RADIO_IMPACTO);
}

function duendeTocado(x, y) {
  return Math.hypot(partida.jugador.x - x, partida.jugador.y - y) < RADIO_IMPACTO_DUENDE;
}

function dejarKO(vigilante, bola) {
  vigilante.ko = true;
  // Se gira hacia el lado del que venía la bola y el CSS lo hace caer de espaldas
  vigilante.angulo = Math.atan2(-bola.dy, -bola.dx);
  situar(vigilante.ficha, vigilante.x, vigilante.y, vigilante.angulo);
  vigilante.ficha.classList.remove('andando', 'alerta', 'buscando', 'sospecha', 'apuntando');
  vigilante.ficha.classList.add('ko');
  vigilante.radio = 0; // si estaba avisando por radio, ya no llega a dar la alarma
  avisarCompaneros(vigilante);
  puntuarKO(vigilante);
  animarUnaVez(zonaJuego, 'temblor');
  if (quedanVigilantes() === 0) {
    apagarAlarma();
    abrirSalida();
  }
}

function quitarBola(bola) {
  bola.elemento.remove();
  partida.proyectiles.splice(partida.proyectiles.indexOf(bola), 1);
}

function moverBolas(dt) {
  // Recorremos una copia porque quitarBola() borra elementos de la lista original
  for (const bola of [...partida.proyectiles]) {
    const anteriorX = bola.x;
    const anteriorY = bola.y;
    const paso = bola.velocidad * dt;
    bola.x += bola.dx * paso;
    bola.y += bola.dy * paso;
    bola.recorrido += paso;

    // Las bolas del duende dejan KO a los vigilantes y las de los vigilantes pillan al duende
    // (las de un vigilante no le hacen nada a otro vigilante: pasan de largo)
    const vigilante = bola.tirador ? null : vigilanteTocado(bola.x, bola.y);
    if (vigilante) {
      dejarKO(vigilante, bola);
      crearEfecto('sprite salpicadura', bola.x, bola.y);
      quitarBola(bola);
    } else if (bola.tirador && duendeTocado(bola.x, bola.y)) {
      crearEfecto('sprite salpicadura', bola.x, bola.y);
      quitarBola(bola);
      pillar(bola.tirador, true);
      return; // la partida se ha detenido: las demás bolas se quedan donde están
    } else if (esSolida(Math.floor(bola.y), Math.floor(bola.x))) {
      crearEfecto('sprite salpicadura', anteriorX, anteriorY); // salpica justo antes del muro
      quitarBola(bola);
    } else if (bola.recorrido > ALCANCE_BOLA) {
      quitarBola(bola);
    } else {
      situar(bola.elemento, bola.x, bola.y);
    }
  }
}


/* ---------- 13. Vigilantes: patrulla, linterna, persecución, disparos y alarma ---------- */

/* --- Creación: ruta de patrulla y hacia dónde mira al empezar --- */

// Cuántas casillas libres hay en línea recta en una dirección (como mucho PASILLO_MAXIMO)
function medirPasillo(fila, columna, df, dc) {
  let pasos = 0;
  while (pasos < PASILLO_MAXIMO && !esSolida(fila + df * (pasos + 1), columna + dc * (pasos + 1))) {
    pasos++;
  }
  return pasos;
}

// Ruta de patrulla: ida y vuelta por la dirección (horizontal o vertical) donde haya más sitio.
// Si no hay sitio para andar, devuelve null y el vigilante vigila sin moverse.
function crearRuta(fila, columna) {
  const izquierda = medirPasillo(fila, columna, 0, -1);
  const derecha = medirPasillo(fila, columna, 0, 1);
  const arriba = medirPasillo(fila, columna, -1, 0);
  const abajo = medirPasillo(fila, columna, 1, 0);
  const x = columna + 0.5;
  const y = fila + 0.5;
  if (Math.max(izquierda + derecha, arriba + abajo) < 2) {
    return null;
  }
  if (izquierda + derecha >= arriba + abajo) {
    return { a: { x: x - izquierda, y }, b: { x: x + derecha, y } };
  }
  return { a: { x, y: y - arriba }, b: { x, y: y + abajo } };
}

// Ángulo del pasillo más largo que sale de una casilla (hacia ahí mira un vigilante sin ruta)
function direccionMasLibre(fila, columna) {
  const direcciones = [
    { angulo: 0, casillas: medirPasillo(fila, columna, 0, 1) },
    { angulo: Math.PI / 2, casillas: medirPasillo(fila, columna, 1, 0) },
    { angulo: Math.PI, casillas: medirPasillo(fila, columna, 0, -1) },
    { angulo: -Math.PI / 2, casillas: medirPasillo(fila, columna, -1, 0) },
  ];
  direcciones.sort((a, b) => b.casillas - a.casillas);
  return direcciones[0].angulo;
}

function crearVigilante(fila, columna, numero) {
  const x = columna + 0.5;
  const y = fila + 0.5;
  const ruta = crearRuta(fila, columna);
  // Para que no vayan todos a la vez como robots, los vigilantes pares empiezan yendo hacia
  // un extremo de su ruta y los impares hacia el otro
  const destino = numero % 2 === 0 ? 'b' : 'a';
  // Empieza mirando hacia su destino o, si no tiene ruta, hacia donde haya más sitio
  const angulo = ruta ? Math.atan2(ruta[destino].y - y, ruta[destino].x - x) : direccionMasLibre(fila, columna);
  const ficha = crearFicha('vigilante', fila, columna, angulo);
  // Láser de puntería: va dentro de la ficha, así se mueve y gira con el vigilante
  const laser = document.createElement('span');
  laser.className = 'laser';
  ficha.appendChild(laser);
  return {
    x,
    y,
    angulo,
    ficha,
    ko: false,
    estado: 'patrulla',   // 'patrulla', 'persecucion', 'busqueda', 'vigilancia' o 'vuelta'
    puesto: { x, y, ruta, angulo }, // dónde empieza: es adonde vuelve cuando deja de buscarte
    ruta,                 // null si vigila sin moverse
    destino,              // extremo de la ruta hacia el que camina ('a' o 'b')
    espera: (numero % 3) * 0.5, // segundos parado (al empezar, 0, 0,5 o 1 para no ir sincronizados)
    anguloBase: angulo,   // hacia dónde vigila cuando no tiene ruta
    mirada: 0,            // 0 al frente, 1 a un lado, 2 al frente, 3 al otro lado
    reaccion: 0,          // segundos que le quedan para salir corriendo después de verte
    ultimaVista: null,    // dónde vio al duende por última vez (o adónde va a mirar)
    tiempoVigilancia: 0,  // segundos que le quedan mirando a su alrededor antes de volver a su puesto
    sospecha: false,      // true si ha visto caer a un compañero: luz naranja y mira también detrás de él
    cuerposVistos: new Set(), // compañeros KO que ya ha visto (cada cuerpo lo investiga una sola vez)
    tiempoSinVerte: 0,    // segundos que lleva persiguiéndote sin verte
    atascado: 0,          // segundos que lleva sin poder avanzar
    radio: 0,             // segundos que le quedan para dar la alarma por radio (0: no está avisando)
    punteria: 0,          // segundos que lleva apuntándote con el láser
    esperaDisparo: 0,     // segundos que le faltan para poder volver a disparar
    aviso: null,          // el «!» o el «?» que tiene encima
    forma: '',            // forma de la luz en el último fotograma
  };
}

/* --- Comportamiento --- */

// Diferencia entre dos ángulos, siempre entre -π y π.
// Sin esto, para ir de 170° a -170° daría la vuelta larga (340°) en vez de girar 20°.
function diferenciaAngulos(a, b) {
  const diferencia = a - b;
  return Math.atan2(Math.sin(diferencia), Math.cos(diferencia));
}

// Gira poco a poco hacia un ángulo, como mucho «velocidad» radianes por segundo
function girarHacia(vigilante, objetivo, velocidad, dt) {
  const diferencia = diferenciaAngulos(objetivo, vigilante.angulo);
  const maximo = velocidad * dt;
  vigilante.angulo += Math.max(-maximo, Math.min(maximo, diferencia));
}

// Camina hacia (x, y) sin atravesar nada, con moverConChoques() igual que el duende.
// Devuelve true cuando está a «parada» casillas o menos (o si lleva un rato atascado).
function caminarHacia(vigilante, x, y, velocidad, dt, parada = 0.05) {
  const dx = x - vigilante.x;
  const dy = y - vigilante.y;
  const distancia = Math.hypot(dx, dy);
  if (distancia <= parada + 0.01) {
    vigilante.ficha.classList.remove('andando');
    vigilante.atascado = 0;
    return true;
  }
  const paso = Math.min(velocidad * dt, distancia - parada);
  const antesX = vigilante.x;
  const antesY = vigilante.y;
  moverConChoques(vigilante, (dx / distancia) * paso, (dy / distancia) * paso, RADIO_VIGILANTE);
  vigilante.ficha.classList.add('andando');

  // Si casi no ha avanzado es que hay algo en medio: pasado TIEMPO_ATASCO lo damos por llegado
  const avance = Math.hypot(vigilante.x - antesX, vigilante.y - antesY);
  vigilante.atascado = avance < paso / 5 ? vigilante.atascado + dt : 0;
  if (vigilante.atascado > TIEMPO_ATASCO) {
    vigilante.atascado = 0;
    vigilante.ficha.classList.remove('andando');
    return true;
  }
  return false;
}

// Punto hacia el que tiene que andar para llegar a (x, y): el propio (x, y) si puede ir en línea recta
// o, si hay algo en medio, el centro de la siguiente casilla del camino más corto (directo: false)
function siguientePaso(vigilante, x, y) {
  if (!caminoLibre(vigilante.x, vigilante.y, x, y, RADIO_VIGILANTE)) {
    const casilla = siguienteCasilla(vigilante, x, y);
    if (casilla) {
      return { ...casilla, directo: false };
    }
  }
  return { x, y, directo: true };
}

function distanciaAlDuende(vigilante) {
  return Math.hypot(partida.jugador.x - vigilante.x, partida.jugador.y - vigilante.y);
}

// Ve al duende si está a su alcance, dentro de la luz y sin nada en medio.
// Mientras lo persigue no hace falta que esté dentro de la luz y lo ve desde el doble de lejos:
// para escaparte tienes que esconderte detrás de algo o alejarte mucho.
function puedeVerAlJugador(vigilante) {
  const { x, y } = partida.jugador;
  const distancia = distanciaAlDuende(vigilante);
  const angulo = Math.atan2(y - vigilante.y, x - vigilante.x);
  const persiguiendo = vigilante.estado === 'persecucion';
  // Si estás pegado a él, te nota aunque estés a su espalda
  if (distancia < DISTANCIA_ALCANCE) {
    return true;
  }
  if (distancia > (persiguiendo ? ALCANCE_VISION * 2 : ALCANCE_VISION)) {
    return false;
  }
  if (!persiguiendo && Math.abs(diferenciaAngulos(angulo, vigilante.angulo)) > ANGULO_VISION) {
    return false;
  }
  return distanciaLibre(vigilante.x, vigilante.y, angulo, distancia) >= distancia;
}

// Forma de la luz para el clip-path del CSS. Lanzamos RAYOS_LUZ + 1 rayos repartidos por el ángulo
// de visión y cada uno se corta en la primera pared o mueble que encuentra.
// Los puntos van en % de la caja de la luz, que en el CSS mide ALCANCE_VISION de largo.
function formaDeLuz(vigilante) {
  const alto = 2 * ALCANCE_VISION * Math.tan(ANGULO_VISION);
  const puntos = ['0% 50%']; // el vértice está en el centro del vigilante
  for (let i = 0; i <= RAYOS_LUZ; i++) {
    const giro = -ANGULO_VISION + (2 * ANGULO_VISION * i) / RAYOS_LUZ;
    const largo = distanciaLibre(vigilante.x, vigilante.y, vigilante.angulo + giro, ALCANCE_VISION);
    const x = (largo * Math.cos(giro)) / ALCANCE_VISION;
    const y = 0.5 + (largo * Math.sin(giro)) / alto;
    puntos.push(`${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%`);
  }
  return `polygon(${puntos.join(', ')})`;
}

// Saca un «!» o un «?» encima del vigilante (si aún tenía otro, lo quita)
function avisar(vigilante, tipo) {
  vigilante.aviso?.remove();
  vigilante.aviso = crearEfecto('sprite ' + tipo, vigilante.x, vigilante.y - ALTURA_AVISO);
}

// Vigila sin moverse mirando al frente, a un lado, al frente y al otro lado.
// Si sospecha algo (ha visto caer a un compañero), mira también detrás de él y el doble de rápido:
// la luz da la vuelta completa, así que no hay ningún lado seguro
function vigilar(vigilante, dt) {
  vigilante.ficha.classList.remove('andando');
  const deprisa = vigilante.sospecha;
  vigilante.espera += dt;
  if (vigilante.espera > (deprisa ? TIEMPO_MIRADA / 2 : TIEMPO_MIRADA)) {
    vigilante.espera = 0;
    vigilante.mirada = (vigilante.mirada + 1) % 4;
  }
  const giros = deprisa ? [0, Math.PI / 2, Math.PI, -Math.PI / 2] : [0, Math.PI / 2, 0, -Math.PI / 2];
  girarHacia(vigilante, vigilante.anguloBase + giros[vigilante.mirada], deprisa ? VELOCIDAD_GIRO : VELOCIDAD_GIRO / 2, dt);
}

// Patrulla: va y viene por su ruta y en cada extremo se para PAUSA_EXTREMO segundos mientras se da la vuelta
function patrullar(vigilante, dt) {
  if (!vigilante.ruta) {
    vigilar(vigilante, dt);
    return;
  }
  const destino = vigilante.ruta[vigilante.destino];
  girarHacia(vigilante, Math.atan2(destino.y - vigilante.y, destino.x - vigilante.x), VELOCIDAD_GIRO, dt);
  if (vigilante.espera > 0) {
    vigilante.espera -= dt;
    return;
  }
  if (caminarHacia(vigilante, destino.x, destino.y, VELOCIDAD_PATRULLA, dt)) {
    vigilante.destino = vigilante.destino === 'a' ? 'b' : 'a';
    vigilante.espera = PAUSA_EXTREMO;
  }
}

// Persecución: tras un instante de sorpresa corre hacia el último sitio donde te vio
// (mientras te ve, ese sitio es justo donde estás). Siempre te mira, para poder apuntarte,
// aunque tenga que dar un rodeo para llegar hasta ti
function perseguir(vigilante, dt) {
  const { x, y } = vigilante.ultimaVista;
  girarHacia(vigilante, Math.atan2(y - vigilante.y, x - vigilante.x), VELOCIDAD_GIRO * 2, dt);
  if (vigilante.reaccion > 0) {
    vigilante.reaccion -= dt;
    vigilante.ficha.classList.remove('andando');
    return;
  }
  const paso = siguientePaso(vigilante, x, y);
  caminarHacia(vigilante, paso.x, paso.y, VELOCIDAD_PERSECUCION, dt, paso.directo ? DISTANCIA_ALCANCE : 0.05);
}

// Búsqueda: va hasta donde te vio por última vez (con la alarma sonando, corriendo y aunque esté en otra sala)
// mirando hacia donde anda. Se da por llegado a media casilla del sitio: si van varios al mismo punto,
// así no se pelean por pisar justo el centro (ver separarVigilantes)
function buscar(vigilante, dt) {
  const { x, y } = vigilante.ultimaVista;
  const paso = siguientePaso(vigilante, x, y);
  girarHacia(vigilante, Math.atan2(paso.y - vigilante.y, paso.x - vigilante.x), VELOCIDAD_GIRO * 2, dt);
  const velocidad = partida.alarma > 0 ? VELOCIDAD_PERSECUCION : VELOCIDAD_PATRULLA * 1.5;
  if (caminarHacia(vigilante, paso.x, paso.y, velocidad, dt, paso.directo ? 0.5 : 0.05) && paso.directo) {
    vigilante.estado = 'vigilancia';
    vigilante.tiempoVigilancia = TIEMPO_VIGILANCIA;
    vigilante.anguloBase = vigilante.angulo;
    vigilante.mirada = 1; // lo primero que hace es mirar a un lado
    vigilante.espera = 0;
  }
}

// Vigilancia: ya ha llegado y mira a su alrededor. Pasados TIEMPO_VIGILANCIA segundos vuelve a su puesto.
// Con la alarma sonando no se va: espera a que se acabe y vuelven todos a la vez (ver ordenarVuelta)
function vigilarZona(vigilante, dt) {
  vigilar(vigilante, dt);
  if (partida.alarma > 0) {
    return;
  }
  vigilante.tiempoVigilancia -= dt;
  if (vigilante.tiempoVigilancia <= 0) {
    vigilante.estado = 'vuelta';
  }
}

// Vuelta: anda tranquilo hasta su puesto (con el mapa de distancias, como en la búsqueda)
// y, al llegar, sigue patrullando como al principio de la planta
function volver(vigilante, dt) {
  const { x, y } = vigilante.puesto;
  const paso = siguientePaso(vigilante, x, y);
  girarHacia(vigilante, Math.atan2(paso.y - vigilante.y, paso.x - vigilante.x), VELOCIDAD_GIRO, dt);
  if (caminarHacia(vigilante, paso.x, paso.y, VELOCIDAD_PATRULLA, dt, paso.directo ? 0.2 : 0.05) && paso.directo) {
    vigilante.estado = 'patrulla';
    vigilante.ruta = vigilante.puesto.ruta;
    vigilante.anguloBase = vigilante.puesto.angulo;
    vigilante.mirada = 0;
    vigilante.espera = 0;
    vigilante.sospecha = false;
  }
}

// Los vigilantes que están vigilando (quietos) se apartan de cualquier compañero que tengan demasiado cerca
// (con moverConChoques, así nadie se mete en una pared). Sin esto se amontonan en la misma casilla,
// por ejemplo cuando llegan todos a la vez a donde sonó la alarma.
// Los que andan no se apartan: si los que ya han llegado empujaran al que llega, este nunca
// alcanzaría el sitio. Al revés sí: los que ya están quietos le dejan paso
function separarVigilantes(dt) {
  const enPie = partida.vigilantes.filter((v) => !v.ko);
  enPie.forEach((quieto, numero) => {
    if (quieto.estado !== 'vigilancia') {
      return;
    }
    for (const otro of enPie) {
      const distancia = Math.hypot(quieto.x - otro.x, quieto.y - otro.y);
      if (otro === quieto || distancia >= DISTANCIA_PERSONAL) {
        continue;
      }
      // Se aleja del otro. Si están justo en el mismo punto no hay hacia dónde: vale un ángulo cualquiera
      const angulo = distancia > 0 ? Math.atan2(quieto.y - otro.y, quieto.x - otro.x) : numero;
      const paso = Math.min((DISTANCIA_PERSONAL - distancia) / 2, VELOCIDAD_APARTARSE * dt);
      moverConChoques(quieto, Math.cos(angulo) * paso, Math.sin(angulo) * paso, RADIO_VIGILANTE);
    }
  });
}

// Se huele algo: le sale un «?», su luz se vuelve naranja y va corriendo a ver el cuerpo.
// Al llegar mira hacia todos los lados (ver vigilar). Si por el camino o al llegar te ve,
// te persigue y da la alarma como siempre
function sospechar(vigilante, cuerpo) {
  vigilante.sospecha = true;
  vigilante.estado = 'busqueda';
  vigilante.ultimaVista = { x: cuerpo.x, y: cuerpo.y };
  avisar(vigilante, 'duda');
}

// ¿Está el punto (x, y) dentro de la luz del vigilante? Es lo mismo que dibuja la linterna:
// a ALCANCE_VISION casillas como mucho, dentro del ángulo de visión y sin paredes ni muebles en medio
function dentroDeLaLuz(vigilante, x, y) {
  const distancia = Math.hypot(x - vigilante.x, y - vigilante.y);
  const angulo = Math.atan2(y - vigilante.y, x - vigilante.x);
  return distancia <= ALCANCE_VISION
    && Math.abs(diferenciaAngulos(angulo, vigilante.angulo)) <= ANGULO_VISION
    && distanciaLibre(vigilante.x, vigilante.y, angulo, distancia) >= distancia;
}

// Compañero caído: los vigilantes que están cerca y sin paredes en medio lo ven caer (aunque miren a otro lado)
// y se apuntan el cuerpo como ya visto. Van a mirar los que no te están persiguiendo, y solo si no suena
// la alarma: con la alarma ya saben que estás ahí y van a por ti
function avisarCompaneros(caido) {
  for (const otro of partida.vigilantes) {
    const distancia = Math.hypot(caido.x - otro.x, caido.y - otro.y);
    const angulo = Math.atan2(caido.y - otro.y, caido.x - otro.x);
    if (otro.ko || distancia > DISTANCIA_COMPANERO || distanciaLibre(otro.x, otro.y, angulo, distancia) < distancia) {
      continue;
    }
    otro.cuerposVistos.add(caido);
    if (partida.alarma === 0 && otro.estado !== 'persecucion') {
      sospechar(otro, caido);
    }
  }
}

// Cuerpos en el suelo: si un compañero KO queda dentro de la luz de un vigilante, lo descubre aunque
// no lo viera caer y va a mirar, igual que si lo hubiera visto caer.
// Cada vigilante investiga cada cuerpo una sola vez: si no, cada vuelta de su patrulla por delante
// del cuerpo (o al llegar junto al que va a investigar) empezaría otra investigación
function buscarCuerpos(vigilante) {
  for (const cuerpo of partida.vigilantes) {
    if (!cuerpo.ko || vigilante.cuerposVistos.has(cuerpo) || !dentroDeLaLuz(vigilante, cuerpo.x, cuerpo.y)) {
      continue;
    }
    vigilante.cuerposVistos.add(cuerpo);
    if (partida.alarma === 0 && vigilante.estado !== 'persecucion') {
      sospechar(vigilante, cuerpo);
    }
  }
}

function dibujarVigilante(vigilante) {
  const { ficha } = vigilante;
  situar(ficha, vigilante.x, vigilante.y, vigilante.angulo);
  // Si te está viendo, luz roja que parpadea. Con la alarma, los demás llevan la luz roja fija.
  // Sin alarma, si ha visto caer a un compañero, luz naranja
  const teVe = vigilante.estado === 'persecucion';
  ficha.classList.toggle('alerta', teVe);
  ficha.classList.toggle('buscando', partida.alarma > 0 && !teVe);
  ficha.classList.toggle('sospecha', partida.alarma === 0 && !teVe && vigilante.sospecha);
  // La luz solo se vuelve a recortar si ha cambiado su forma (así el navegador trabaja menos)
  const forma = formaDeLuz(vigilante);
  if (forma !== vigilante.forma) {
    ficha.style.setProperty('--forma-luz', forma);
    vigilante.forma = forma;
  }
  // El «!» o el «?» lo sigue mientras dura su animación
  if (vigilante.aviso?.isConnected) {
    situar(vigilante.aviso, vigilante.x, vigilante.y - ALTURA_AVISO);
  }
}

/* --- Disparos --- */

// Mientras te ve, te apunta con el láser. Si te tiene TIEMPO_PUNTERIA segundos en el punto de mira
// (y ya ha pasado la espera desde su último disparo), dispara. --laser es la distancia hasta ti:
// el CSS la usa para que el láser llegue justo hasta el duende
function apuntarYDisparar(vigilante, teVe, dt) {
  vigilante.esperaDisparo = Math.max(0, vigilante.esperaDisparo - dt);
  const distancia = distanciaAlDuende(vigilante);
  const haciaTi = Math.atan2(partida.jugador.y - vigilante.y, partida.jugador.x - vigilante.x);
  const apuntando = teVe && vigilante.reaccion <= 0 && vigilante.esperaDisparo === 0
    && distancia <= ALCANCE_DISPARO
    && Math.abs(diferenciaAngulos(haciaTi, vigilante.angulo)) < PRECISION_PUNTERIA;
  vigilante.punteria = apuntando ? vigilante.punteria + dt : 0;
  vigilante.ficha.classList.toggle('apuntando', apuntando);
  if (apuntando) {
    vigilante.ficha.style.setProperty('--laser', distancia.toFixed(2));
  }
  if (vigilante.punteria >= TIEMPO_PUNTERIA) {
    dispararVigilante(vigilante);
  }
}

// Como las del duende, la bola sale del centro por debajo del dibujo y asoma por la boca del lanzanieves
function dispararVigilante(vigilante) {
  vigilante.punteria = 0;
  vigilante.esperaDisparo = ESPERA_DISPARO_VIGILANTE;
  vigilante.ficha.classList.remove('apuntando');
  const { x, y, angulo } = vigilante;
  const elemento = crearEnCapa('sprite bola-nieve enemiga', x, y);
  partida.proyectiles.push({
    x, y, dx: Math.cos(angulo), dy: Math.sin(angulo),
    velocidad: VELOCIDAD_BOLA_VIGILANTE, recorrido: 0, tirador: vigilante, elemento,
  });
  animarUnaVez(vigilante.ficha, 'disparando');
}

/* --- Radio y alarma --- */

// El vigilante que te ve cuando no suena la alarma empieza a avisar por radio (tarda TIEMPO_RADIO segundos)
function empezarRadio(vigilante) {
  if (partida.alarma === 0 && vigilante.radio === 0) {
    vigilante.radio = TIEMPO_RADIO;
  }
}

// Cuenta atrás de la radio: si llega a 0 (y no lo has dejado KO antes), suena la alarma
function usarRadio(vigilante, dt) {
  if (vigilante.radio === 0) {
    return;
  }
  vigilante.radio = Math.max(0, vigilante.radio - dt);
  if (vigilante.radio === 0 && partida.alarma === 0) {
    darAlarma(vigilante);
  }
}

function darAlarma(vigilante) {
  zonaJuego.classList.add('en-alarma');
  mostrarTexto('¡Alarma!', vigilante.x, vigilante.y - 1.3, 'largo texto-alarma');
  seguirAlarma(vigilante.ultimaVista, true);
}

// Con la alarma sonando, cada vez que un vigilante te ve se lo dice a los demás por radio:
// los que no te ven van corriendo hasta donde estás, aunque estén en otra sala (con el mapa de distancias).
// Mientras alguien te vea, la alarma no se apaga: vuelve a durar DURACION_ALARMA segundos
function seguirAlarma(sitio, primeraVez = false) {
  partida.alarma = DURACION_ALARMA;
  for (const otro of partida.vigilantes) {
    if (otro.ko || otro.estado === 'persecucion') {
      continue;
    }
    if (primeraVez) {
      avisar(otro, 'alarma');
    }
    otro.estado = 'busqueda';
    otro.ultimaVista = { x: sitio.x, y: sitio.y };
  }
}

// Si pasan DURACION_ALARMA segundos sin que nadie te vea, la alarma se apaga
// y llega por radio la orden de volver cada uno a su puesto
function actualizarAlarma(dt) {
  if (partida.alarma === 0) {
    return;
  }
  partida.alarma = Math.max(0, partida.alarma - dt);
  if (partida.alarma === 0) {
    apagarAlarma();
    ordenarVuelta();
  }
}

// La orden de vuelta: todos los vigilantes que siguen en pie vuelven a su puesto y, al llegar, patrullan
// como al principio. Sin ella se quedaban para siempre amontonados donde te vieron por última vez
function ordenarVuelta() {
  for (const vigilante of partida.vigilantes) {
    if (!vigilante.ko && vigilante.estado !== 'persecucion') {
      vigilante.estado = 'vuelta';
    }
  }
  mostrarTexto('Fin de la alarma', partida.jugador.x, partida.jugador.y - 1, 'largo');
}

function apagarAlarma() {
  partida.alarma = 0;
  zonaJuego.classList.remove('en-alarma');
}

/* --- Cada fotograma --- */

function actualizarVigilantes(dt) {
  if (!partida.enMarcha) {
    return; // te ha dado una bola en este mismo fotograma: los vigilantes se quedan quietos
  }
  separarVigilantes(dt);
  for (const vigilante of partida.vigilantes) {
    if (vigilante.ko) {
      continue;
    }

    // ¿Te ve? Si te acaba de ver sale un «!» y empieza a avisar por radio; si lleva un rato sin verte, un «?»
    const teVe = puedeVerAlJugador(vigilante);
    if (teVe) {
      if (vigilante.estado !== 'persecucion') {
        vigilante.estado = 'persecucion';
        vigilante.reaccion = TIEMPO_REACCION;
        avisar(vigilante, 'alarma');
        empezarRadio(vigilante);
      }
      vigilante.ultimaVista = { x: partida.jugador.x, y: partida.jugador.y };
      vigilante.tiempoSinVerte = 0;
      if (partida.alarma > 0) {
        seguirAlarma(vigilante.ultimaVista);
      }
    } else if (vigilante.estado === 'persecucion') {
      vigilante.tiempoSinVerte += dt;
      if (vigilante.tiempoSinVerte > TIEMPO_OLVIDO) {
        vigilante.estado = 'busqueda';
        avisar(vigilante, 'duda');
      }
    }
    usarRadio(vigilante, dt);

    if (vigilante.estado === 'persecucion') {
      perseguir(vigilante, dt);
    } else if (vigilante.estado === 'busqueda') {
      buscar(vigilante, dt);
    } else if (vigilante.estado === 'vigilancia') {
      vigilarZona(vigilante, dt);
    } else if (vigilante.estado === 'vuelta') {
      volver(vigilante, dt);
    } else {
      patrullar(vigilante, dt);
    }
    apuntarYDisparar(vigilante, teVe, dt);
    buscarCuerpos(vigilante);
    dibujarVigilante(vigilante);

    // Si te persigue, ya ha reaccionado y te tiene al alcance, te pilla
    if (vigilante.estado === 'persecucion' && vigilante.reaccion <= 0
        && distanciaAlDuende(vigilante) <= DISTANCIA_ALCANCE + 0.02) {
      pillar(vigilante);
      return; // la partida se detiene: los demás vigilantes ya no se mueven
    }
  }
}


/* ---------- 14. Puntos, combos, tiempo y récord ---------- */

// Marcador: los puntos de las plantas superadas más los de la planta actual
function dibujarPuntos() {
  textoPuntos.textContent = partida.puntos + partida.puntosPlanta;
}

// El combo solo se ve a partir de x2. --tiempo-combo (de 1 a 0) es la barra que se va vaciando
function dibujarCombo() {
  const activo = partida.combo >= 2;
  textoCombo.classList.toggle('activo', activo);
  if (activo) {
    textoCombo.textContent = `Combo x${partida.combo}`; // al apagarse conserva el último número
  }
  textoCombo.style.setProperty('--tiempo-combo', partida.tiempoCombo / VENTANA_COMBO);
}

// Puntos por un KO: PUNTOS_KO por el combo, y PUNTOS_SIGILO más si no te estaba persiguiendo
// ni sonaba la alarma (con la alarma, todos saben que estás ahí)
function puntuarKO(vigilante) {
  // Si el KO anterior fue hace menos de VENTANA_COMBO segundos, el combo sube; si no, vuelve a 1
  partida.combo = partida.tiempoCombo > 0 ? partida.combo + 1 : 1;
  partida.tiempoCombo = VENTANA_COMBO;
  const sigilo = vigilante.estado !== 'persecucion' && partida.alarma === 0;
  const puntos = PUNTOS_KO * partida.combo + (sigilo ? PUNTOS_SIGILO : 0);
  partida.puntosPlanta += puntos;

  mostrarTexto(`+${puntos}`, vigilante.x, vigilante.y - 0.6);
  if (sigilo) {
    mostrarTexto('¡Sigilo!', vigilante.x, vigilante.y - 1.3, 'sigilo'); // encima de los puntos
  }
  dibujarPuntos();
  animarUnaVez(textoPuntos, 'sube');
  dibujarCombo();
  if (partida.combo >= 2) {
    animarUnaVez(textoCombo, 'sube');
  }
}

// Cuenta atrás del combo: cuando llega a 0, el combo se acaba
function actualizarCombo(dt) {
  if (partida.combo === 0) {
    return;
  }
  partida.tiempoCombo = Math.max(0, partida.tiempoCombo - dt);
  if (partida.tiempoCombo === 0) {
    partida.combo = 0;
  }
  dibujarCombo();
}

// Al superar una planta, sus puntos (con el bonus) pasan al total y ya no se pueden perder
function guardarPuntosPlanta() {
  partida.puntosPlanta += PUNTOS_PLANTA;
  textoPuntosPlanta.textContent = partida.puntosPlanta;
  partida.puntos += partida.puntosPlanta;
  partida.puntosPlanta = 0;
  textoPuntosTotal.textContent = partida.puntos;
  partida.combo = 0;
  partida.tiempoCombo = 0;
  dibujarPuntos();
  dibujarCombo();
}


/* --- Tiempo: cuánto tardas en superar cada planta, contando los reintentos --- */

// 83,47 segundos → «1:23,4» (minutos:segundos,décimas). Contamos en décimas enteras: así no hay
// problemas con los decimales y el reloj nunca marca un tiempo que todavía no ha pasado
function formatearTiempo(segundos) {
  const decimas = Math.floor(segundos * 10);
  const minutos = Math.floor(decimas / 600);
  const segundosEnteros = Math.floor(decimas / 10) % 60;
  return `${minutos}:${String(segundosEnteros).padStart(2, '0')},${decimas % 10}`;
}

// Reloj del marcador. Solo cambiamos el texto cuando cambia la décima: 10 veces por segundo en vez de 60
function dibujarTiempo() {
  const texto = formatearTiempo(partida.tiempoPlanta);
  if (textoTiempo.textContent !== texto) {
    textoTiempo.textContent = texto;
  }
}

// Al superar una planta, su tiempo (con todos los reintentos) sale en el aviso y se suma al total
function guardarTiempoPlanta() {
  textoTiempoPlanta.textContent = formatearTiempo(partida.tiempoPlanta);
  partida.tiempoTotal += partida.tiempoPlanta;
}


/* --- Récord: se guarda en el navegador con localStorage, así sigue ahí aunque cierres la página --- */

// localStorage solo guarda textos: Number() lo convierte en número (si no hay nada guardado, da 0).
// Va dentro de try porque algunos navegadores bloquean localStorage (por ejemplo, en modo privado)
function leerRecord() {
  try {
    return Number(localStorage.getItem(CLAVE_RECORD)) || 0;
  } catch {
    return 0;
  }
}

function guardarRecord(puntos) {
  try {
    localStorage.setItem(CLAVE_RECORD, puntos);
  } catch {
    // si no se puede guardar, el juego sigue funcionando igual, solo que sin récord
  }
}

// Escribe el récord en la portada y en las pantallas finales
function dibujarRecord() {
  const record = leerRecord();
  textosRecord.forEach((texto) => {
    texto.textContent = record;
  });
}

// Al terminar la partida: si has superado el récord, lo guarda y enseña «¡Nuevo récord!»;
// si no, enseña el récord que hay que batir
function comprobarRecord(puntos) {
  const nuevoRecord = puntos > leerRecord();
  if (nuevoRecord) {
    guardarRecord(puntos);
  }
  avisosNuevoRecord.forEach((aviso) => {
    aviso.hidden = !nuevoRecord;
  });
  lineasRecord.forEach((linea) => {
    linea.hidden = nuevoRecord;
  });
  dibujarRecord();
}


/* ---------- 15. Música y luces al ritmo ---------- */

// Los navegadores no dejan que una página haga sonar nada hasta que el jugador hace clic o pulsa
// una tecla: por eso la música empieza al pulsar «Jugar» y no al cargar la página.
// play() devuelve una promesa; si el navegador no deja reproducir, catch evita un error en la consola
function reproducirMusica() {
  musica.volume = VOLUMEN_MUSICA;
  musica.play().catch(() => {});
}

// Cuando te pillan, la música baja de volumen hasta que vuelves a intentarlo
function bajarMusica(bajar) {
  musica.volume = bajar ? VOLUMEN_MUSICA * VOLUMEN_PILLADO : VOLUMEN_MUSICA;
}

// Silencia la música (o la vuelve a activar) y se acuerda de tu elección con localStorage, como el récord.
// aria-pressed="true" en el botón indica a los lectores de pantalla (y al CSS) que está silenciada
function ponerSilencio(silencio) {
  musica.muted = silencio;
  botonMusica.setAttribute('aria-pressed', silencio);
  try {
    localStorage.setItem(CLAVE_SILENCIO, silencio);
  } catch {
    // sin localStorage, el silencio solo dura hasta que cierres la página
  }
}

function alternarMusica() {
  ponerSilencio(!musica.muted);
}

function leerSilencio() {
  try {
    return localStorage.getItem(CLAVE_SILENCIO) === 'true';
  } catch {
    return false;
  }
}

/* --- Luces al ritmo de la música --- */

// En qué punto del ritmo está la canción en un segundo concreto: número de golpe, fase dentro del golpe
// (0 justo cuando suena, casi 1 justo antes del siguiente) y la parte de la canción en la que estamos
function puntoDelRitmo(segundo) {
  const golpes = ((segundo - PRIMER_GOLPE) * GOLPES_POR_MINUTO) / 60;
  const golpe = Math.floor(golpes);
  // La parte es la última de la lista que ya ha empezado (antes del primer golpe, la primera)
  const parte = PARTES_CANCION.findLast(([inicio]) => golpe >= inicio) ?? PARTES_CANCION[0];
  return { golpe, fase: golpes - golpe, inicioParte: parte[0], intensidad: parte[1] };
}

// La capa de luces solo tiene que teñir el edificio, no la nieve de fuera. Le ponemos una máscara:
// un dibujo SVG con un rectángulo por cada tramo de casillas de dentro (se calcula una vez por planta)
function prepararLuces(planta) {
  const rectangulos = [];
  planta.suelo.forEach((fila, f) => {
    let inicio = null;
    // El '*' del final cierra el último tramo de la fila
    [...fila, '*'].forEach((letra, columna) => {
      const dentro = SUELOS[letra] !== 'exterior';
      if (dentro && inicio === null) {
        inicio = columna;
      } else if (!dentro && inicio !== null) {
        rectangulos.push(`<rect x="${inicio}" y="${f}" width="${columna - inicio}" height="1"/>`);
        inicio = null;
      }
    });
  });
  const ancho = planta.suelo[0].length;
  const alto = planta.suelo.length;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ancho} ${alto}" preserveAspectRatio="none">`
    + `${rectangulos.join('')}</svg>`;
  luces.style.setProperty('--mascara', `url("data:image/svg+xml,${encodeURIComponent(svg)}")`);
}

// Cada fotograma mira en qué golpe va la canción y, si toca, cambia el color de la capa de luces.
// JavaScript solo calcula números y se los pasa al CSS en variables: --tono (el color) y --fuerza
// (lo fuerte que es la luz en esa parte de la canción). El CSS es quien pinta
function dibujarLuces() {
  // Sin música (por ejemplo, si el navegador no la ha dejado sonar) no hay luces
  luces.classList.toggle('encendidas', !musica.paused);
  if (musica.paused) {
    return;
  }
  const { golpe, inicioParte, intensidad } = puntoDelRitmo(musica.currentTime);
  // En el silencio de antes de un drop, la sala se oscurece
  luces.classList.toggle('apagon', intensidad === -1);
  if (intensidad === -1) {
    return;
  }
  // Cuántas veces ha cambiado de color desde que empezó esta parte: en los drops, en cada golpe
  const cambiosDeColor = Math.floor((golpe - inicioParte) / GOLPES_POR_COLOR[intensidad]);
  const tono = partida.alarma > 0 ? TONO_ALARMA : TONOS_LUZ[cambiosDeColor % TONOS_LUZ.length];
  luces.style.setProperty('--tono', tono);
  luces.style.setProperty('--fuerza', FUERZA_LUZ[intensidad]);
}

/* --- Sala de disco --- */

// Guarda los altavoces y las baldosas de la pista para no tener que buscarlos en cada fotograma
function prepararDisco() {
  partida.altavoces = [...capaDecoracion.querySelectorAll('.altavoz')];
  partida.pista = [...capaMapa.querySelectorAll('.baile')];
  partida.pasoPista = null;
}

// En cada compás de 4 golpes, el DJ pone las manos en los platos, lleva la derecha al mezclador,
// vuelve a los platos y lleva la izquierda: así parece que está mezclando
const POSTURAS_DJ = [1, 2, 1, 3];
// Los bailarines alternan los brazos arriba con señalar a un lado y al otro, cada uno al revés que el otro
const POSTURAS_BAILARINES = [[1, 2, 1, 3], [1, 3, 1, 2]];
const GIRO_BAILE = 18; // grados que gira cada bailarín a un lado y al otro, un golpe sí y otro no

// La sala de disco también va al ritmo: en cada golpe el DJ cambia de postura y cabecea, los bailarines
// cambian de paso y giran, los altavoces laten y la pista de baile cambia de colores.
// En el silencio de antes de un drop se para todo.
// --bote vale 1 justo al sonar el golpe y baja hasta 0 antes del siguiente: el CSS lo usa para el cabeceo y el latido
function animarDisco() {
  if (!partida.dj) {
    return;
  }
  const { golpe, fase, intensidad } = puntoDelRitmo(musica.currentTime);
  const bailando = !musica.paused && intensidad !== -1;
  // Número de golpe dentro del compás, de 0 a 3. El «+ 4» evita un resto negativo antes del primer golpe
  // (en JavaScript, -1 % 4 vale -1)
  const paso = ((golpe % 4) + 4) % 4;
  const bote = bailando ? ((1 - fase) ** 2).toFixed(3) : 0;
  const postura = bailando ? POSTURAS_DJ[paso] : 1;
  partida.dj.style.setProperty('--bote', bote);
  partida.dj.classList.toggle('postura-2', postura === 2);
  partida.dj.classList.toggle('postura-3', postura === 3);
  partida.bailarines.forEach((bailarin, numero) => {
    const posturaBailarin = bailando ? POSTURAS_BAILARINES[numero % 2][paso] : 1;
    // Un golpe giran a un lado y el siguiente al otro; el segundo bailarín, al revés que el primero
    const giro = bailando ? ((paso + numero) % 2 === 0 ? GIRO_BAILE : -GIRO_BAILE) : 0;
    bailarin.classList.toggle('postura-2', posturaBailarin === 2);
    bailarin.classList.toggle('postura-3', posturaBailarin === 3);
    bailarin.style.setProperty('--giro', `${giro}deg`);
    bailarin.style.setProperty('--bote', bote);
  });
  for (const altavoz of partida.altavoces) {
    altavoz.style.setProperty('--bote', bote);
  }
  // La pista tiene 4 combinaciones de colores y pasa a la siguiente en cada golpe
  if (bailando && paso !== partida.pasoPista) {
    partida.pasoPista = paso;
    for (const baldosa of partida.pista) {
      baldosa.style.setProperty('--paso', paso);
    }
  }
}


/* ---------- 16. Vidas, salida y paso de planta ---------- */

// Corazones del marcador: los de las vidas perdidas se quedan apagados
function dibujarVidas() {
  corazones.forEach((corazon, i) => {
    corazon.classList.toggle('perdida', i >= partida.vidas);
  });
}

// Para el bucle, deja quietos a todos los personajes y esconde la mira
function detenerPartida() {
  partida.enMarcha = false;
  capaEntidades.querySelectorAll('.andando').forEach((ficha) => ficha.classList.remove('andando'));
  zonaJuego.classList.add('detenida');
}

// Un vigilante te ha alcanzado (o te ha dado con una bola): pierdes una vida
function pillar(vigilante, conBola = false) {
  if (!partida.enMarcha) {
    return; // ya te habían pillado en este mismo fotograma: no se pierden dos vidas a la vez
  }
  detenerPartida();
  bajarMusica(true);
  partida.vidas--;
  dibujarVidas();
  partida.jugador.ficha.classList.add('pillado');
  if (!conBola) {
    animarUnaVez(vigilante.ficha, 'pillando'); // el placaje, solo si te ha alcanzado corriendo
  }
  animarUnaVez(zonaJuego, 'temblor');
  textoPuntosPerdidos.textContent = `Pierdes los ${partida.puntosPlanta} puntos de esta planta`;
  textoPuntosPerdidos.hidden = partida.puntosPlanta === 0;

  if (partida.vidas > 0) {
    textoVidasRestantes.textContent = partida.vidas === 1 ? 'Te queda 1 vida' : `Te quedan ${partida.vidas} vidas`;
    pistaReintentar.hidden = false;
    partida.pillado = true; // a partir de ahora, la R reintenta la planta
  } else {
    textoVidasRestantes.textContent = 'No te quedan vidas';
    pistaReintentar.hidden = true;
    setTimeout(() => terminarPartida(false), ESPERA_DERROTA * 1000); // setTimeout va en milisegundos
  }
  avisoPillado.classList.add('visible');
}

function quedanVigilantes() {
  return partida.vigilantes.filter((vigilante) => !vigilante.ko).length;
}

// Con todos los vigilantes KO se abre la salida (el CSS la pasa de roja a verde)
function abrirSalida() {
  partida.salidaAbierta = true;
  zonaJuego.classList.add('salida-abierta');
  mostrarTexto('¡Salida abierta!', partida.jugador.x, partida.jugador.y - 1, 'largo');
}

// ¿Está el centro del duende encima de una casilla de salida?
function enLaSalida() {
  const { x, y } = partida.jugador;
  const letra = PLANTAS[partida.planta].suelo[Math.floor(y)][Math.floor(x)];
  return SUELOS[letra] === 'salida';
}

// Si pisas la salida abierta, superas la planta. Si sigue cerrada, te recuerda cuántos vigilantes
// faltan (como mucho una vez cada ESPERA_AVISO_SALIDA segundos, para no llenar la pantalla de mensajes)
function comprobarSalida(dt) {
  partida.esperaAvisoSalida = Math.max(0, partida.esperaAvisoSalida - dt);
  if (!partida.enMarcha || !enLaSalida()) {
    return;
  }
  if (partida.salidaAbierta) {
    superarPlanta();
  } else if (partida.esperaAvisoSalida === 0) {
    const quedan = quedanVigilantes();
    mostrarTexto(quedan === 1 ? 'Falta 1 vigilante' : `Faltan ${quedan} vigilantes`, partida.salida.x, partida.salida.y - 1);
    partida.esperaAvisoSalida = ESPERA_AVISO_SALIDA;
  }
}

function superarPlanta() {
  detenerPartida();
  guardarPuntosPlanta();
  guardarTiempoPlanta();
  const esLaUltima = partida.planta === PLANTAS.length - 1;
  botonSiguiente.textContent = esLaUltima ? 'Subir al trineo' : 'Siguiente planta';
  avisoPlanta.classList.add('visible');
}

// Botón del aviso: pasa a la siguiente planta o, después de la última, a la pantalla de victoria
function continuar() {
  if (!avisoPlanta.classList.contains('visible')) {
    return; // si el aviso ya no está (por ejemplo, con un doble clic), no hacemos nada
  }
  botonSiguiente.blur(); // así un Espacio o un Intro no lo vuelve a pulsar sin querer
  if (partida.planta < PLANTAS.length - 1) {
    entrarEnPlanta(partida.planta + 1);
  } else {
    avisoPlanta.classList.remove('visible');
    huirEnTrineo();
  }
}

// Huida final: el duende salta dentro del trineo, que arranca y sale volando del hangar.
// Todo lo mueve el CSS; cuando termina la animación «despegar», pasamos a la pantalla de victoria
function huirEnTrineo() {
  const trineo = capaDecoracion.querySelector('.trineo');
  if (!trineo) {
    terminarPartida(true); // por si la última planta no tuviera trineo
    return;
  }
  partida.jugador.ficha.classList.add('subiendo');
  // El pasajero es otro sprite del duende metido dentro del trineo, así vuela con él.
  // Sus --x y --y cuentan desde la esquina del trineo: (2.2, 0.9) es el asiento
  const pasajero = document.createElement('div');
  pasajero.className = 'sprite ficha jugador pasajero';
  situar(pasajero, 2.2, 0.9, 0);
  trineo.appendChild(pasajero);
  trineo.classList.add('despegando');
  animarUnaVez(zonaJuego, 'temblor');
  trineo.addEventListener('animationend', (evento) => {
    if (evento.animationName === 'despegar') {
      terminarPartida(true);
    }
  });
}

// Pantallas finales con el resumen de la partida.
// Si escapas, cada vida que te quede suma PUNTOS_VIDA. Si pierdes, solo cuentan las plantas superadas:
// los puntos de la planta en la que te pillan se pierden
function terminarPartida(victoria) {
  partida.enMarcha = false;
  if (victoria) {
    const bonus = partida.vidas * PUNTOS_VIDA;
    textoTiempoTotal.textContent = formatearTiempo(partida.tiempoTotal);
    textoResumenPlantas.textContent = partida.puntos;
    textoBonusVidas.textContent = `${partida.vidas} × ${PUNTOS_VIDA} = ${bonus}`;
    partida.puntos += bonus;
  } else {
    textoPlantasSuperadas.textContent = `${partida.planta} de ${PLANTAS.length}`;
  }
  textoPuntosVictoria.textContent = partida.puntos;
  textoPuntosDerrota.textContent = partida.puntos;
  comprobarRecord(partida.puntos);
  mostrarPantalla(victoria ? 'pantalla-victoria' : 'pantalla-derrota');
}


/* ---------- 17. Bucle principal ---------- */
/* requestAnimationFrame llama a fotograma() antes de cada fotograma (unas 60 veces por segundo).
   dt son los segundos desde el fotograma anterior: al multiplicar la velocidad por dt,
   el duende va igual de rápido en un ordenador lento que en uno rápido. */

let instanteAnterior = 0;
let idFotograma = 0; // número que devuelve requestAnimationFrame: sirve para cancelar el fotograma pedido

function fotograma(instante) {
  if (!partida.enMarcha) {
    return;
  }
  // Como mucho 0,05 s: si la pestaña se queda parada, el duende no da un salto enorme al volver
  const dt = Math.min((instante - instanteAnterior) / 1000, 0.05);
  instanteAnterior = instante;

  // El reloj solo avanza mientras juegas: con el aviso de «¡Mogged!» o de planta superada,
  // o con la pestaña escondida, no hay fotogramas y se queda parado
  partida.tiempoPlanta += dt;
  dibujarTiempo();
  moverJugador(dt);
  apuntar();
  dibujarJugador();
  recargar(dt);
  moverBolas(dt);
  dibujarMarcadorBolas();
  actualizarVigilantes(dt);
  actualizarAlarma(dt);
  dibujarLuces();
  animarDisco();
  actualizarCombo(dt);
  comprobarSalida(dt);

  // Si te han pillado o has superado la planta, ya no pedimos más fotogramas
  if (partida.enMarcha) {
    idFotograma = requestAnimationFrame(fotograma);
  }
}

// Antes de arrancar cancelamos el fotograma que hubiera pedido: así nunca hay dos bucles a la vez
// (con un doble clic en «Jugar» se arrancaban dos y el juego hacía todo el trabajo dos veces)
function arrancarBucle() {
  cancelAnimationFrame(idFotograma);
  partida.enMarcha = true;
  instanteAnterior = performance.now();
  idFotograma = requestAnimationFrame(fotograma);
}


/* ---------- 18. Arranque ---------- */

// Para probar una planta concreta, abre la página con ?planta=2 o ?planta=3 al final de la dirección
function plantaElegida() {
  const numero = Number(new URLSearchParams(location.search).get('planta'));
  return numero >= 1 && numero <= PLANTAS.length ? numero - 1 : 0;
}

// Prepara una planta desde cero y pone el bucle en marcha.
// Sirve para empezar, para reintentar después de un «¡Pillado!» y para pasar a la siguiente.
// El reloj de la planta no se pone a 0 aquí, sino en entrarEnPlanta: al reintentar sigue contando
function empezarPlanta(indice) {
  partida.planta = indice;
  textoPlanta.textContent = indice + 1;
  dibujarMapa(PLANTAS[indice]);
  partida.bolas = MAX_BOLAS;
  partida.recarga = 0;
  partida.esperaDisparo = 0;
  partida.puntosPlanta = 0; // al reintentar, los puntos de la planta vuelven a 0
  partida.combo = 0;
  partida.tiempoCombo = 0;
  dibujarPuntos();
  dibujarCombo();
  dibujarTiempo();
  partida.pillado = false;
  partida.salidaAbierta = false;
  partida.esperaAvisoSalida = 0;
  apagarAlarma();
  zonaJuego.classList.remove('detenida', 'salida-abierta');
  bajarMusica(false);
  avisoPillado.classList.remove('visible');
  avisoPlanta.classList.remove('visible');
  arrancarBucle();
}

// Cartel con el número y el nombre de la planta. Sale al entrar en una planta, pero no al reintentarla
function presentarPlanta() {
  textoCartelNumero.textContent = partida.planta + 1;
  textoCartelNombre.textContent = PLANTAS[partida.planta].nombre;
  animarUnaVez(cartelPlanta, 'visible');
}

// Entrar en una planta nueva (al empezar la partida o al pasar de planta, no al reintentar):
// el reloj de la planta vuelve a 0 y sale el cartel con su nombre
function entrarEnPlanta(indice) {
  partida.tiempoPlanta = 0;
  empezarPlanta(indice);
  presentarPlanta();
}

// Al reintentar, la imagen da un tirón como una cinta de vídeo al rebobinarse
function reintentarPlanta() {
  empezarPlanta(partida.planta);
  animarUnaVez(zonaJuego, 'rebobinando');
}

function empezarPartida() {
  partida.vidas = VIDAS;
  partida.puntos = 0;
  partida.tiempoTotal = 0;
  dibujarVidas();
  mostrarPantalla('pantalla-juego');
  entrarEnPlanta(plantaElegida());
  reproducirMusica();
  // Hasta que se mueva el ratón, el duende mira hacia la derecha
  raton.x = partida.jugador.x + 1;
  raton.y = partida.jugador.y;
}

prepararSprites();
dibujarRecord(); // la portada enseña el récord guardado de otras partidas
// La caja de la luz en el CSS tiene que medir lo mismo que los rayos de formaDeLuz()
capaEntidades.style.setProperty('--alcance', ALCANCE_VISION);
capaEntidades.style.setProperty('--apertura', Math.tan(ANGULO_VISION));
// El láser de puntería tarda en encenderse lo mismo que tarda el vigilante en disparar
capaEntidades.style.setProperty('--tiempo-punteria', TIEMPO_PUNTERIA + 's');
botonJugar.addEventListener('click', empezarPartida);
botonSiguiente.addEventListener('click', continuar);
botonesRepetir.forEach((boton) => boton.addEventListener('click', empezarPartida));
botonMusica.addEventListener('click', alternarMusica);
ponerSilencio(leerSilencio()); // si la última vez la silenciaste, sigue silenciada
