/* ==========================================================
   POLO NEÓN · Fuga de la fábrica de Papá Noel
   Lógica del juego

   1. Plantas (mapas)
   2. Elementos de la página
   3. Pantallas
   4. Mapa
   5. Decoración y personajes
   6. Arranque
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
};

const OBJETOS = {
  '.': null,
  // Personajes
  'J': 'jugador',
  'V': 'vigilante',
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
  // Detalles que se pisan
  'l': 'luz',
  'p': 'papeles',     // papel de regalo y lazos por el suelo
  'f': 'flecha',      // flecha pintada en el suelo
  'h': 'huellas',     // huellas en la nieve
  'g': 'guirnalda',   // guirnalda de luces sobre un muro
};

// Objetos que se dibujan como una sola pieza aunque ocupen varias casillas seguidas
const UNIBLES = ['banco', 'mesa', 'sofa', 'estanteria', 'taquillas', 'litera',
                 'encimera', 'escritorio', 'trineo', 'guirnalda'];

const PLANTAS = [
  {
    nombre: 'Taller de juguetes',
    tema: 'taller',
    suelo: [
      '********************************',
      '*##vv#####vv###vv###************',
      '*#zzzzz#ddddddddddd#************',
      '*#zzzzz#dddddddddddv************',
      '*#zzzzzzdddddddddddv************',
      '*#zzzzz#ddddddddddd#************',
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
      '..ggggg.ggggggggggg......P......',
      '..K..lR.AR.......l....P......P..',
      '..K......TTTT.TTT.....h.N.......',
      '....J.....l..V.......F.h..P.....',
      '..p..OO.R...p..UUUH....h....F.P.',
      '....................ggggggggggg.',
      '..A...........p..........l...A..',
      '.........l.......l..ff.....p....',
      '........gggggggg.........ggggg..',
      '..G...p....RG..l..I..l....RG.A..',
      '...MMM..MMM....E.E...RR..p......',
      '...p...V...l...E.E....R..R......',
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
      '*******#aaaaaaa#dddd#hhhhhhhhh#*',
      '*******vaaaaaaa#dddd#hhhhhhhhhv*',
      '*******vaaaaaaa#dddddhhhhhhhssv*',
      '*******#aaaaaaa#dddd#hhhhhhhss#*',
      '*******###vv#####vv####vv######*',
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
      '..........................gggg..',
      '.....P..EE.p..A.WW.W..II.p.RR...',
      '..P.F.....DDD.........II.lV.....',
      '.P.h.......l.V....l......ff.....',
      '.h..P...OO....R...UU..GG.B......',
      '..N..h..ggggggg.................',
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
      '*#nnnnnnn#hhhhhhhhhhhhhhhhv*****',
      '*vnnnnnnnnhhhhhhhhhhhhhhhhv*****',
      '*vnnnnnnn#hhhhhhhhhhhhhhhh#*****',
      '*#nnnnnnn#hhhhhhhhhhhhhhhh#*****',
      '*###b#######mm#########h###vv##*',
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
      '...DDDD.....V....l..........F.F.',
      '....l......p...MMM...V.......h..',
      '......V.K..GR...........BI.N.P..',
      '..XX....K..RG..................P',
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


/* ---------- 2. Elementos de la página ---------- */

const pantallas = document.querySelectorAll('.pantalla');
const pantallaJuego = document.getElementById('pantalla-juego');
const capaMapa = document.getElementById('mapa');
const capaDecoracion = document.getElementById('decoracion');
const capaEntidades = document.getElementById('entidades');
const textoPlanta = document.getElementById('planta-actual');
const botonJugar = document.getElementById('boton-jugar');


/* ---------- 3. Pantallas ---------- */

// Deja activa solo la pantalla con ese id; el CSS se encarga del fundido
function mostrarPantalla(id) {
  pantallas.forEach((pantalla) => {
    pantalla.classList.toggle('activa', pantalla.id === id);
  });
}


/* ---------- 4. Mapa ---------- */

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


/* ---------- 5. Decoración y personajes ---------- */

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

// Ficha de un personaje; --x y --y son su posición en casillas
function crearFicha(tipo, fila, columna) {
  const ficha = document.createElement('div');
  ficha.className = 'ficha ' + tipo;
  ficha.style.setProperty('--x', columna);
  ficha.style.setProperty('--y', fila);
  capaEntidades.appendChild(ficha);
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
      if (tipo === 'jugador' || tipo === 'vigilante') {
        crearFicha(tipo, fila, columna);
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

      const letra = capa[fila][columna];
      const pieza = document.createElement('div');
      const clase = letra === letra.toUpperCase() ? 'solido' : 'decorado';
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

  // Borramos la planta anterior, si la había
  capaMapa.innerHTML = '';
  capaDecoracion.innerHTML = '';
  capaEntidades.innerHTML = '';

  dibujarSuelo(planta);
  dibujarAlfombras(planta);
  dibujarObjetos(planta);
}


/* ---------- 6. Arranque ---------- */

// Para probar una planta concreta, abre la página con ?planta=2 o ?planta=3 al final de la dirección
function plantaElegida() {
  const numero = Number(new URLSearchParams(location.search).get('planta'));
  return numero >= 1 && numero <= PLANTAS.length ? numero - 1 : 0;
}

function empezarPartida() {
  const indice = plantaElegida();
  textoPlanta.textContent = indice + 1;
  dibujarMapa(PLANTAS[indice]);
  mostrarPantalla('pantalla-juego');
}

botonJugar.addEventListener('click', empezarPartida);
