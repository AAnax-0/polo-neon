# 🎄 Polo Neón · Fuga de la fábrica de Papá Noel

Videojuego navideño para navegador con vista desde arriba, inspirado en *Hotline Miami*. Eres un duende harto de hacer horas extra que intenta escapar de la fábrica de Papá Noel sin que lo pillen los vigilantes.

Proyecto para la **Jornada de Interciclo** del ciclo de Desarrollo de Aplicaciones Multiplataforma (DAM).

> 🚧 En desarrollo

## Tecnologías

- HTML5
- CSS3: animaciones con `@keyframes`, transiciones, Flexbox y Grid
- JavaScript sin librerías ni frameworks

## Cómo ejecutarlo

1. Descarga o clona este repositorio.
2. Abre `index.html` en un navegador actualizado (Chrome, Firefox o Edge).

Para probar una planta concreta, añade `?planta=2` o `?planta=3` al final de la dirección (por ejemplo, `index.html?planta=3`).

## Uso de IA

Estoy desarrollando este proyecto con la ayuda de Claude (IA de Anthropic) como tutor. Aquí apunto en qué partes la he usado:

- **Idea:** la IA me propuso cinco ideas de juego. Preferí una idea propia, un juego al estilo *Hotline Miami* en la fábrica de Papá Noel, y la IA me ayudó a adaptarla.
- **Planificación:** la IA me ayudó a definir las mecánicas, las reglas, la puntuación y la lista de tareas, teniendo en cuenta la rúbrica.
- **Estructura HTML (tarea 1):** la IA creó los archivos en mi ordenador y me explicó el código; yo lo he revisado y probado.
- **Estilos de la pantalla de inicio (tarea 2):** la IA escribió el CSS (colores, tipografías, transiciones y animaciones) y me lo explicó; yo lo he revisado y probado.
- **Pantalla de juego y mapa (tarea 3):** la IA escribió el código que dibuja la planta a partir de un array con CSS Grid y me lo explicó; yo lo he revisado y probado.
- **Diseño de las plantas:** tomé como referencia unos mapas de estilo *Hotline Miami* que generé yo y pedí que las plantas tuvieran el máximo detalle. La IA diseñó las tres plantas siguiendo su estilo y su composición (suelos, alfombras, muebles, objetos navideños y detalles del suelo, todo dibujado con CSS) y me explicó el código: las capas de suelo y objetos, los muros que se unen con sus vecinos y la cuadrícula de decoración donde un mueble puede ocupar varias casillas.
- **Movimiento y apuntado (tarea 4):** la IA escribió el bucle del juego, el movimiento con choques contra muros y muebles y el giro hacia el ratón, y me lo explicó; yo lo he revisado y probado.
- **Personajes en pixel art:** a partir de una captura de *Hotline Miami* que le pasé como referencia, la IA dibujó en pixel art al duende con su lanzador de bolas de nieve, a los vigilantes y la mira, y escribió la función que convierte esos dibujos de texto en sombras CSS.
- **Bolas de nieve y animaciones (tarea 5):** a petición mía, la IA programó los disparos, la munición con recarga y los impactos, y las animaciones de retroceso, fogonazo, recarga, salpicadura, vigilante fuera de combate con estrellitas, texto «¡KO!» y temblor de pantalla, y me lo explicó; yo lo he revisado y probado.
- **Vigilantes (tarea 6):** la IA programó la inteligencia de los vigilantes (patrulla de ida y vuelta, vigilancia girando, persecución con un instante de reacción y búsqueda cuando te pierden), la luz de la linterna recortada con rayos y `clip-path` para que se corte en paredes y muebles, y los avisos «!» y «?» en pixel art, y me lo explicó; yo lo he revisado y probado.
- **Vidas, salida y paso de planta (tarea 7):** la IA programó las vidas con corazones en el marcador, el aviso «¡Pillado!» con su animación, reintentar con la tecla R, la salida que se abre (de rojo a verde) al dejar KO a todos los vigilantes, el aviso de planta superada y el paso a la siguiente planta, con pantallas finales provisionales. También detectó que la fuente Monoton dibuja la «¡» igual que la «!» y que su espacio es muy estrecho, y lo corrigió con CSS. Me lo explicó y yo lo he revisado y probado.
- **Repaso y orden del código (tarea 8):** la IA analizó el código con ESLint y Stylelint, juntó en funciones el código que se repetía (`situar`, `moverConChoques` y `distanciaAlDuende`), puso nombre a los números sueltos con constantes, reordenó las secciones de `script.js` y corrigió los avisos de Stylelint (un selector repetido y reglas en un orden confuso). Para comprobar que el juego seguía igual, comparó capturas de pantalla píxel a píxel y simuló 15 segundos de partida fotograma a fotograma con la versión de antes y la de después. Me lo explicó y yo lo he revisado y probado.
- **Puntos y combos (tarea 9, primera parte):** la IA programó la puntuación (100 puntos por KO multiplicados por el combo, 50 más por sigilo y 500 por superar una planta), el combo con su barra de tiempo en el marcador, los textos flotantes y que los puntos de la planta se pierdan si te pillan. También acortó las reglas de la portada para que siguiera cabiendo en pantallas de 1280×720. Me lo explicó y yo lo he revisado y probado.
- **Récord (tarea 9, segunda parte):** la IA programó el récord guardado con `localStorage`: se ve en la portada, se guarda al terminar la partida si lo superas (con el aviso «¡Nuevo récord!») y el juego sigue funcionando aunque el navegador bloquee `localStorage`. Me lo explicó y yo lo he revisado y probado.
- **Huida en trineo y pantallas finales (tarea 10):** la IA dibujó en pixel art un trineo visto de lado con el duende saludando y programó el despegue en el hangar: el duende salta dentro y el trineo sale volando con una estela. También hizo la escena de la victoria (cielo de noche con luna, estrellas que titilan y nieve, todo con CSS), el resumen de la partida con un bonus de 300 puntos por cada vida que te quede y el título de la derrota con efecto de neón roto. Me lo explicó y yo lo he revisado y probado.
- **Repaso visual (tarea 11):** la IA hizo un recorrido con capturas por todo el juego y detectó que la luz de las linternas casi no se veía sobre los suelos claros. Comparó varias soluciones con capturas y la reforzó con más luz y un borde brillante. También añadió el cartel con el nombre de cada planta al entrar, el efecto de «rebobinado» al reintentar con R y que, si el sistema tiene activado «reducir movimiento», se quiten los parpadeos y los temblores. Me lo explicó y yo lo he revisado y probado.
- **Música de fondo:** la canción la aporté yo. La IA la convirtió de WAV (49 MB) a MP3 (3,9 MB) quitando el silencio del final para que el bucle no se corte, y programó que suene al pulsar «Jugar», el botón y la tecla M para silenciarla (la elección se guarda con `localStorage`) y que baje de volumen cuando te pillan. Me lo explicó y yo lo he revisado y probado.
- **Vigilantes armados y alarma (fase 1 de las novedades):** le pedí que los vigilantes también dispararan, que vieran desde más lejos y que, si te detectan, dieran la alarma y fueran todos a por ti. La IA dibujó a los vigilantes con un lanzanieves y programó la puntería con láser, sus bolas (más lentas que las tuyas, para que se puedan esquivar), el aviso por radio de 1 segundo (si dejas KO al vigilante antes, no hay alarma), la alarma con luces rojas y el camino más corto hasta ti con un mapa de distancias (búsqueda en anchura, BFS). Al probarlo detectó que, con el alcance nuevo, te veían si te quedabas quieto en la salida de la planta 1, y movió esa salida dos casillas. Me lo explicó y yo lo he revisado y probado.
- **Luces al ritmo de la música (fase 2 de las novedades):** le pedí que la sala cambiara de color con el ritmo y el drop de la música. La IA analizó la canción con librosa (una librería de Python para analizar audio): va a 136 golpes por minuto todo el rato, el primer golpe suena a los 0,042 s y tiene dos drops (a los 71,5 s y a los 157,1 s) con un silencio justo antes. Con esos datos programó una capa de luz encima del suelo que, según `musica.currentTime`, cambia de color al ritmo (cada 8 golpes en las partes tranquilas, cada 4 en las medias y en cada golpe en los drops), se oscurece en el silencio de antes de cada drop y se pone roja con la alarma. Al principio también daba un destello en cada golpe, pero le pedí quitarlo y dejar solo el cambio de color. Probó un modo de mezcla más vistoso (`soft-light`) y lo descartó porque, en ordenadores sin tarjeta gráfica, hacía que el juego fuera más lento. Me lo explicó y yo lo he revisado y probado.
- **Sala de disco con el duende DJ (fase 3 de las novedades):** le pedí una sala de disco cerrada en un extremo de cada planta, con un duende DJ animado que pinchara discos. La IA aprovechó una esquina de fuera de cada planta para construir la sala sin puertas (no se puede entrar) y dibujó en pixel art al duende DJ con cascos, en tres posturas. Con CSS hizo la cabina con dos platos que giran, los altavoces, la bola de discoteca y la pista de baile. Lo animó con el mismo reloj del ritmo de la fase 2: en cada golpe el DJ cambia de postura (como si mezclara) y cabecea, los altavoces laten y la pista cambia de colores; en el silencio de antes de cada drop se para todo. Comprobó con el mapa de distancias que, desde donde empiezas, no se puede llegar a ninguna casilla de la sala. Me lo explicó y yo lo he revisado y probado.
- **Aviso «¡Mogged!»:** cambié yo el texto del aviso que sale cuando te pillan. Al hacerlo cambié también, sin darme cuenta, el `id` que usa el JavaScript para encontrar el aviso, y el juego dejó de arrancar. La IA localizó el error en la consola (`getElementById` devolvía `null`), devolvió el `id` original y dejó mi texto nuevo. Me lo explicó y yo lo he revisado y probado.

## Créditos

- Tipografías [Monoton](https://fonts.google.com/specimen/Monoton) (Vernon Adams) y [VT323](https://fonts.google.com/specimen/VT323) (Peter Hull), con licencia SIL Open Font License 1.1. Las licencias están en `assets/fuentes/`.
- Música de fondo: «R4D4R», de PK5 (`assets/audio/musica-fondo.mp3`).
