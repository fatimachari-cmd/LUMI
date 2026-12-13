# BITÁCORA DEL PROYECTO LUMI

## 1. Presentación del proyecto

LUMI es un videojuego multijugador que he desarrollado para el DevChallenge 3.

La idea principal es crear un juego en el que varias personas puedan jugar desde sus propios ordenadores y competir entre ellas.

El juego está ambientado en un bosque mágico durante la noche. Cada jugador controla a un explorador que tiene que recorrer el mapa y recoger luces para conseguir puntos. Las partidas duran tres minutos y pueden participar hasta cuatro jugadores.

Desde el principio quería que LUMI tuviera una identidad propia. No quería hacer solamente un juego en el que los personajes recogieran objetos. Quería crear un ambiente especial, con un bosque oscuro, caminos, cristales, luces y diferentes zonas para explorar.

También pensé en añadir habilidades y objetos especiales para que las partidas fueran más interesantes.

Durante el desarrollo he trabajado tanto en las ideas y el diseño como en la organización del proyecto y las pruebas. Para la parte de programación he utilizado Claude Code como ayuda, pero las ideas sobre cómo quería que fuera el juego, el diseño de las pantallas y muchas de las decisiones las he ido definiendo yo.

## 2. Cómo nació la idea de LUMI

Antes de empezar a programar, estuve pensando en diferentes ideas para el DevChallenge.

Quería hacer un videojuego multijugador que cumpliera los requisitos de la actividad y que también me permitiera trabajar en algo creativo.

Después de pensar en varias posibilidades, decidí crear un juego de exploración en un bosque mágico.

Me gustaba la idea de que los jugadores tuvieran que buscar luces en un mapa oscuro. Así podía jugar con los colores, la iluminación y los diferentes elementos del escenario.

También pensé que sería interesante que cada partida tuviera un mapa diferente, para que los jugadores no conocieran siempre el mismo camino.

Poco a poco fui definiendo las características principales:

- Hasta cuatro jugadores.
- Partidas de tres minutos.
- Recoger luces para conseguir puntos.
- Diferentes zonas del bosque.
- Cristales especiales con poderes.
- Una habilidad para interactuar con otros jugadores.
- Una clasificación al terminar la partida.

Cuando tuve clara la idea general, empecé a pensar cómo quería que fuera visualmente y qué pantallas necesitaba.

## 3. Mi trabajo con el diseño de LUMI

### 3.1. La idea visual

Una de las primeras cosas que hice fue imaginar cómo quería que se viera LUMI.

Me imaginaba un bosque durante la noche, con árboles, caminos, luces y lugares misteriosos. Quería que tuviera un ambiente mágico, pero sin parecer un juego de terror.

Pensé en utilizar principalmente colores verdes y azules oscuros. También quería añadir luces amarillas y otros colores para destacar los objetos importantes.

Para mí era importante que el diseño fuera sencillo y moderno. No quería llenar las pantallas de botones ni de información.

Mis ideas principales eran:

- Utilizar colores oscuros para representar la noche.
- Añadir luces para dar vida al bosque.
- Mantener el mismo estilo en todas las pantallas.
- Crear botones fáciles de entender.
- Diferenciar a los jugadores mediante sus personajes y colores.
- Dar más espacio al mapa durante la partida.
- Evitar que la interfaz tapara los elementos importantes.

Antes de pedirle a Claude Code que trabajara en las pantallas, quería tener claro todo esto.

### 3.2. Organización de las cinco pantallas

Decidí dividir el juego en cinco pantallas principales. Antes de empezar a desarrollarlas, pensé qué debía aparecer en cada una y cómo debía navegar el usuario.

#### Pantalla 1: Inicio

Primero pensé en la pantalla que aparecería cuando el jugador abriera LUMI.

Quería que el nombre del juego destacara y que el fondo mostrara el ambiente del bosque mágico.

También pensé en colocar un botón principal para comenzar.

Mi objetivo era que la primera pantalla fuera atractiva y sencilla.

**Captura 1. Pantalla de inicio**

![Pantalla de inicio de LUMI](capturas/01-inicio.png)

En esta pantalla se muestra el título de LUMI, el campo para introducir el nombre, las opciones para jugar y consultar las instrucciones, el control del sonido y el fondo del bosque. No quería poner demasiados elementos que pudieran confundir al usuario.

#### Pantalla 2: Crear o unirse a una partida

Después pensé en cómo los jugadores podrían empezar una partida.

Quería ofrecer dos opciones: crear una sala nueva o unirse a una sala utilizando un código.

Decidí que las dos opciones debían estar bien separadas y ser fáciles de encontrar.

También quería evitar que el jugador tuviera que pasar por muchos pasos para poder jugar.

**Captura 2. Opciones para crear o unirse a una partida**

![Opciones para jugar](capturas/02-crear-unirse.png)

Desde esta pantalla se puede crear una sala, iniciar una partida rápida o unirse a una partida introduciendo un código.

#### Pantalla 3: Lobby o sala de espera

Para esta pantalla pensé en mostrar los jugadores que estaban dentro de la sala antes de empezar.

Quería que cada jugador pudiera ver quién estaba conectado y que la pantalla mantuviera el mismo estilo que el resto del juego.

También pensé en cómo mostrar los espacios disponibles y la información necesaria para comenzar la partida.

**Captura 3. Lobby o sala de espera**

![Lobby de LUMI](capturas/03-lobby.png)

En la sala de espera se muestra el código de la partida, los jugadores conectados y quién es el anfitrión.

#### Pantalla 4: Pantalla principal del juego

Esta era una de las pantallas más importantes porque es donde los jugadores pasan la mayor parte del tiempo.

Quería que el mapa ocupara casi toda la pantalla. Para mí era importante que el jugador pudiera explorar el bosque sin tener demasiados elementos delante.

También pensé dónde colocar la información necesaria:

- El tiempo que queda.
- Los nombres de los jugadores.
- Las puntuaciones.
- Las habilidades disponibles.
- La información de los cristales.

Intenté que todo estuviera bien organizado y que se pudiera consultar fácilmente mientras se juega.

**Captura 4. Partida en funcionamiento**

![Partida de LUMI](capturas/04-partida.png)

La imagen muestra una partida en curso, con el mapa, los personajes, las luces, el temporizador, las puntuaciones y los controles de la interfaz.

#### Pantalla 5: Resultados

Por último, pensé en lo que debía aparecer cuando terminara una partida.

No quería mostrar solamente el nombre del ganador. Quería que los jugadores pudieran ver sus resultados y saber cómo había sido su partida.

Por eso pensé en mostrar las puntuaciones y otras estadísticas, además de reconocimientos para destacar los logros de los jugadores.

**Captura 5. Resultados finales**

![Resultados de LUMI](capturas/06-resultados.png)

Al terminar la partida, LUMI muestra quién ha ganado, la clasificación, las estadísticas de cada jugador y los títulos obtenidos.

### 3.3. Cómo pasé mis ideas a Claude Code

Cuando ya tenía las ideas de las cinco pantallas, preparé un prompt para Claude Code.

No quería pedirle simplemente que hiciera una interfaz bonita. Le expliqué cómo imaginaba cada pantalla, qué elementos debía tener y qué estilo quería utilizar.

También utilicé imágenes de referencia para que pudiera entender mejor mis ideas.

Le expliqué que las imágenes eran ejemplos para entender el estilo, no para copiarlas exactamente.

Otra cosa que le pedí fue que primero analizara el proyecto y me explicara qué cambios iba a realizar. No quería que empezara a modificar archivos sin que yo revisara antes su propuesta.

Después revisaba lo que me presentaba y le explicaba los cambios que quería hacer.

Así pude trabajar en el diseño a partir de mis propias ideas y utilizar Claude Code para llevarlas al proyecto.

## 4. Cómo he trabajado con los prompts y Claude Code

Durante el proyecto he utilizado bastante Claude Code para trabajar con el código.

Pero antes de pedirle cualquier cambio, intentaba tener claro qué quería conseguir.

Por ejemplo, si quería mejorar una pantalla, primero pensaba qué no me gustaba, qué quería cambiar y cómo imaginaba el resultado.

Después preparaba un prompt con las instrucciones.

He aprendido que cuanto mejor explicas una idea, más fácil es conseguir un resultado parecido a lo que tienes en mente.

No es lo mismo escribir:

«Mejora el diseño de la pantalla».

Que explicar los colores que quieres, dónde deben estar los botones, qué información debe aparecer y qué elementos no quieres cambiar.

También he utilizado ChatGPT para organizar mis ideas y preparar algunos prompts antes de enviarlos a Claude Code.

### 4.1. Cómo he utilizado ChatGPT y Claude Code

Durante el desarrollo de LUMI he utilizado ChatGPT y Claude Code como herramientas de apoyo, pero con funciones diferentes.

Mi proceso normalmente empezaba con una idea que tenía en la cabeza. Por ejemplo, podía imaginar cómo quería que fuera una pantalla, dónde quería colocar las tarjetas, qué colores utilizar o cómo organizar los elementos. A veces me costaba explicar estas ideas de forma clara o utilizar palabras más técnicas.

Por eso, primero explicaba a ChatGPT lo que estaba imaginando, incluso con frases sencillas y sin tener todavía un prompt preparado. ChatGPT me ayudaba a ordenar las ideas, reconstruir las frases y convertirlas en instrucciones más claras y detalladas. Después leía el texto, comprobaba que expresara lo que realmente quería y lo ajustaba si era necesario.

Cuando tenía las instrucciones preparadas, las enviaba a Claude Code. Esta herramienta me ayudaba a analizar el proyecto y a trabajar sobre los archivos y el código. Yo revisaba sus propuestas y el resultado, y decidía si era necesario pedir cambios.

Por tanto, ChatGPT me ayudaba principalmente a organizar y comunicar mis ideas, mientras que Claude Code me servía de apoyo para llevar esas instrucciones al proyecto. Las decisiones sobre el concepto del juego, las características que quería, el diseño y los cambios que aceptaba las iba revisando durante el proceso.

### 4.2. Mi forma de trabajar con Claude Code

Normalmente seguía estos pasos:

1. Primero pensaba qué quería conseguir y qué resultado tenía en mente.
2. Explicaba mi idea a ChatGPT con mis propias palabras cuando necesitaba ayuda para organizarla.
3. Revisaba y ajustaba el prompt para asegurarme de que expresaba lo que quería.
4. Enviaba las instrucciones a Claude Code.
5. Le pedía que revisara los archivos relacionados y que explicara los cambios que proponía.
6. Cuando era necesario, esperaba a revisar la propuesta antes de darle permiso para modificar los archivos.
7. Probaba el resultado y comprobaba si se acercaba a mi idea inicial.
8. Si algo no me gustaba o no funcionaba, volvía a explicar los cambios que quería realizar.

Una cosa que he pedido en diferentes ocasiones es que Claude Code analice primero el proyecto, respete el código que ya funciona y no realice cambios hasta que yo revise su propuesta. Esto me permitía controlar mejor el proceso y evitar modificaciones que no había pedido.

### 4.3. Ejemplos de prompts originales utilizados

A continuación incluyo capturas de algunos prompts que preparé para Claude Code durante diferentes etapas del desarrollo. Son ejemplos reales de las instrucciones que utilicé. En ellos se puede ver cómo fui concretando la idea del juego, las reglas, el diseño de las pantallas y algunos requisitos técnicos.

#### P1. Idea inicial del videojuego

En este primer prompt expliqué la idea de LUMI: un juego multijugador de luciérnagas en un bosque mágico. Describí qué haría cada jugador, cómo recogería las luces y qué obstáculos quería añadir. También pedí una opinión sobre si la propuesta era divertida, original y viable para el reto y la fecha de entrega.

![P1. Idea inicial del videojuego](capturas/prompts/P1-idea-del-juego.png)

#### P2. Reglas, duración y puntuación

Después decidí que las partidas duraran tres minutos en lugar de terminar al recoger una cantidad fija de luces. También expliqué que quería luces especiales que dieran más puntos y que durante la partida se mostraran el marcador y el tiempo restante.

![P2. Reglas, duración y puntuación](capturas/prompts/P2-reglas-3-minutos.png)

#### P3. Diseño visual de la segunda pantalla

En este prompt expliqué cómo imaginaba la pantalla para crear o unirse a una partida. Pedí que las dos tarjetas estuvieran centradas y colocadas una al lado de la otra. También indiqué que quería un fondo oscuro ligeramente transparente, esquinas redondeadas y un borde dorado suave. Es un ejemplo de cómo describía la distribución y el aspecto visual que tenía en mente.

![P3. Diseño visual de la segunda pantalla](capturas/prompts/P3-pantalla-opciones.png)

#### P4. Estructura y funcionamiento del lobby

En este caso definí qué información debía aparecer en la sala de espera: el código de la sala, la opción para copiarlo, la lista de jugadores, la identificación del anfitrión y los botones para volver o iniciar la partida. También indiqué las condiciones para comenzar: debía haber al menos dos jugadores y solo el anfitrión podía iniciar la partida.

![P4. Estructura y funcionamiento del lobby](capturas/prompts/P4-lobby.png)

#### P5. Diseño de la pantalla «Cómo se juega»

En este prompt expliqué cómo quería la pantalla de instrucciones «Cómo se juega», tomando como referencia una imagen que adjunté. Describí cómo quería organizar la explicación del juego para que pareciera la pantalla de instrucciones de un videojuego real. También indiqué el estilo visual que quería mantener para que la pantalla encajara con el resto de LUMI.

![P5. Diseño de la pantalla «Cómo se juega»](capturas/prompts/P5-como-se-juega.png)

#### P6. Diseño de la pantalla de juego

En este prompt empecé a desarrollar la pantalla principal del juego: el mapa donde los jugadores se mueven para recoger luces y competir entre ellos. Adjunté una imagen como referencia visual del ambiente que buscaba, pero sin copiarla. Lo incluyo porque muestra cómo expliqué la zona del mapa, la información para el jugador y el estilo visual que quería mantener.

![P6. Diseño de la pantalla de juego](capturas/prompts/P6-pantalla-del-juego.png)

#### P7. Generación aleatoria del mapa

En este prompt expliqué que no quería un mapa fijo. Pedí que cada nueva partida generara una distribución diferente, pero que todos los jugadores de una misma partida recibieran exactamente el mismo mapa. También especifiqué que las zonas importantes debían ser accesibles y que las luces y los cristales tenían que aparecer en posiciones alcanzables.

![P7. Generación aleatoria del mapa](capturas/prompts/P7-mapa-aleatorio.png)

Estos ejemplos muestran cómo fui comunicando mis ideas y concretando los requisitos del proyecto. No siempre tenía preparada desde el principio una instrucción técnica: muchas veces empezaba explicando lo que imaginaba y utilizaba ChatGPT para organizarlo antes de enviarlo a Claude Code. Después revisaba las propuestas y comprobaba el resultado en el propio juego.

## 5. Herramientas y tecnologías utilizadas

Durante el desarrollo he utilizado diferentes herramientas. Cada una tiene una función dentro del proyecto.

Antes de elegirlas, tuve que pensar qué necesitaba LUMI. Quería crear un juego 2D, con movimiento, mapas y varios jugadores conectados al mismo tiempo.

Por eso elegí herramientas que pudieran trabajar juntas.

### 5.1. Visual Studio Code

He utilizado Visual Studio Code como editor principal.

Desde este programa puedo abrir el proyecto, organizar las carpetas, revisar el código y trabajar con los archivos JavaScript, HTML y CSS.

También lo he utilizado junto con Claude Code para revisar y modificar el proyecto.

Lo elegí porque es fácil de utilizar y permite trabajar con diferentes lenguajes y herramientas desde el mismo lugar.

### 5.2. Node.js

Node.js permite ejecutar JavaScript fuera del navegador.

En LUMI lo utilizo principalmente para ejecutar el servidor del juego.

Lo elegí porque quería utilizar JavaScript tanto en la parte del navegador como en el servidor. Así puedo trabajar con el mismo lenguaje en las dos partes.

### 5.3. Express

Express es una herramienta que utilizo junto con Node.js para crear el servidor web.

Su función es ayudar a gestionar el servidor y enviar al navegador los archivos necesarios para abrir el juego.

Por ejemplo, cuando un jugador accede a LUMI, Express permite servir los archivos HTML, CSS, JavaScript y otros recursos del proyecto.

Lo elegí porque funciona bien con Node.js y permite organizar el servidor sin tener que desarrollar todo desde cero.

### 5.4. Socket.IO

Socket.IO es una de las herramientas más importantes de LUMI porque el juego es multijugador.

Necesitaba que los jugadores pudieran conectarse a una misma partida y recibir información de lo que estaban haciendo los demás en tiempo real.

Con Socket.IO, el navegador de cada jugador mantiene una conexión con el servidor. A través de esta conexión se pueden enviar y recibir mensajes sin tener que recargar la página continuamente.

Por ejemplo:

- Cuando un jugador se conecta, el servidor recibe la información.
- Cuando un jugador se mueve, se comunica su movimiento.
- El servidor actualiza la información de la partida.
- Los demás jugadores reciben los cambios.
- Todos pueden ver lo que está pasando en el juego.

Elegí Socket.IO porque facilita la comunicación en tiempo real y funciona con Node.js.

Otra posibilidad habría sido utilizar peticiones HTTP normales para enviar información continuamente. Sin embargo, para un juego donde los personajes se mueven y las puntuaciones cambian constantemente, preferí utilizar una conexión que permita intercambiar mensajes de forma continua.

### 5.5. JavaScript

JavaScript es el lenguaje principal que he utilizado para desarrollar la lógica del juego.

Con él se controlan los movimientos de los personajes, las puntuaciones, los objetos, las habilidades y las diferentes acciones que ocurren durante la partida.

También se utiliza en el servidor para gestionar la información de los jugadores y la comunicación.

Lo elegí porque permite trabajar tanto en el navegador como en el servidor.

### 5.6. HTML y CSS

HTML y CSS se utilizan para crear la parte visual de la aplicación.

HTML permite organizar los elementos de las pantallas, como botones, textos y otros componentes.

CSS permite controlar su apariencia: colores, tamaños, posiciones, márgenes y otros detalles del diseño.

Los he utilizado para crear una interfaz que mantenga el estilo visual de LUMI.

### 5.7. Canvas

Para representar el escenario del juego he utilizado Canvas.

Canvas permite dibujar elementos dentro del navegador utilizando JavaScript.

En LUMI se utiliza para mostrar el mapa, los personajes, los objetos, las luces y otros elementos del escenario.

Elegí Canvas porque necesitaba representar un escenario 2D donde muchos elementos se mueven durante la partida.

Otra opción habría sido crear cada elemento del juego como un elemento HTML independiente. Sin embargo, Canvas me permite dibujar y actualizar el escenario desde JavaScript de una forma más adecuada para este tipo de juego.

## 6. Cómo se conectan los jugadores al servidor

Una parte importante del proyecto es conseguir que varios jugadores puedan participar en una misma partida.

Para entenderlo, hay que saber que el servidor es el punto central del juego. Los jugadores no se conectan directamente entre ellos, sino que cada uno se conecta al servidor.

El funcionamiento general es el siguiente:

1. Primero se inicia el servidor utilizando Node.js.
2. Express permite acceder al juego desde el navegador.
3. Socket.IO establece una conexión entre el navegador y el servidor.
4. Cada jugador entra en una sala de juego.
5. Cuando un jugador realiza una acción, su navegador envía un mensaje al servidor.
6. El servidor procesa la información y actualiza la partida.
7. Después envía los cambios a los demás jugadores.

Por ejemplo, si un jugador se mueve hacia la derecha, su navegador envía esa acción al servidor. El servidor actualiza la información de la partida y comunica el nuevo estado a los demás jugadores.

Así todos pueden ver lo que está pasando.

También es importante que el servidor controle los datos principales de la partida, como las posiciones, las colisiones y los objetos recogidos. De esta manera se evita que cada navegador tenga una versión diferente del juego.

### 6.1. ¿Por qué he elegido esta forma de conexión?

Para LUMI necesitaba una comunicación rápida entre los jugadores.

Una posibilidad era utilizar solamente peticiones HTTP normales. Estas peticiones sirven para enviar y recibir información, pero para un juego con muchos movimientos y cambios constantes necesitaba una comunicación más continua.

Por eso elegí Socket.IO.

También podía haber utilizado otras tecnologías para crear un servidor, pero Node.js, Express y Socket.IO funcionan bien juntos y me permiten utilizar JavaScript en todo el proyecto.

## 7. Recursos gráficos y personajes

### 7.1. Recursos LPC

Una de las decisiones que tuve que tomar fue cómo crear los personajes de LUMI.

Quería utilizar personajes de pixel art que pudieran caminar en diferentes direcciones y tuvieran animaciones.

En lugar de dibujar todos los personajes desde cero, decidí utilizar recursos LPC (Liberated Pixel Cup).

Estos recursos permiten utilizar personajes con diferentes apariencias, partes y animaciones.

También utilicé Universal LPC Sprite Sheet Character Generator para preparar los personajes que necesitaba.

Elegí estos recursos por varios motivos:

- Tienen un estilo pixel art que encaja con LUMI.
- Permiten utilizar personajes con diferentes apariencias.
- Incluyen animaciones de movimiento.
- Tienen diferentes direcciones para representar los movimientos.
- Me permiten ahorrar tiempo y dedicar más trabajo al diseño del juego y sus mecánicas.

Quería que cada jugador pudiera distinguirse fácilmente. Por eso pensé en utilizar diferentes colores para los personajes.

También quería que los nombres aparecieran encima de ellos para reconocer a cada participante durante la partida.

No elegí estos recursos solamente porque ya estaban hechos. Los elegí porque encajaban con el estilo que había imaginado.

También tuve en cuenta sus condiciones de uso y la necesidad de incluir los créditos correspondientes.

### 7.2. Recursos gráficos del escenario

Para el escenario también he utilizado recursos LPC (árboles, terreno, rocas, plantas y ruinas) y otras imágenes generadas mediante inteligencia artificial para el suelo de piedra, las paredes y los cristales.

La idea era mantener una apariencia de pixel art y conseguir que los elementos del escenario combinaran entre ellos.

Antes de utilizar un recurso, tenía que comprobar si encajaba con el estilo de LUMI y si podía utilizarlo según su licencia.

También he preparado y organizado diferentes imágenes para el escenario, como elementos del suelo, paredes, cristales y otros objetos.

### 7.3. Diseño del mapa

Para el mapa no quería utilizar siempre el mismo escenario.

Mi idea era que los jugadores pudieran explorar diferentes zonas del bosque y que cada partida tuviera una distribución distinta.

Por eso se trabajó con un sistema de generación aleatoria de mapas.

El escenario tiene diferentes zonas, como el bosque, el templo, la cripta, la galería de cristales y el jardín abandonado.

También quería que los caminos fueran naturales y que los jugadores pudieran llegar a las diferentes zonas.

Durante el desarrollo revisé varias propuestas porque algunos mapas parecían demasiado cuadrados. Preparé nuevas instrucciones para explicar que quería caminos más irregulares y una distribución más natural.

### 7.4. Música y efectos de sonido

Para la música y los sonidos también busqué recursos que encajaran con el ambiente del juego.

Al principio se probó una música creada mediante código, pero no me gustó el resultado. El sonido resultaba molesto y llegaba a doler la cabeza al escucharlo.

Por eso decidí utilizar música ya preparada.

Para la partida elegí action_02, del paquete Horror Soundtrack, porque tiene un ambiente de suspense que encaja con la exploración del bosque.

Para la pantalla de inicio elegí amb_02, porque quería una música más tranquila.

También se utilizaron sonidos para recoger luces, empezar la partida, avisar de los últimos segundos y mostrar el resultado final.

## 8. Mecánicas del juego

### 8.1. Recoger luces

La mecánica principal de LUMI consiste en recorrer el mapa y recoger luces.

Los jugadores tienen que explorar el bosque y conseguir tantos puntos como puedan antes de que termine el tiempo.

Hay diferentes tipos de luces con diferentes puntuaciones.

### 8.2. Cristales especiales

También quise añadir cristales para que las partidas fueran más variadas.

Definí cuatro tipos:

- Cristal dorado: proporciona puntos adicionales.
- Cristal verde: recupera la energía del destello (rayo).
- Cristal morado: permite recoger luces desde más lejos durante unos segundos.
- Cristal rosa: duplica los puntos durante un tiempo.

Estos cristales aparecen durante la partida y desaparecen si nadie los recoge después de un tiempo.

### 8.3. Habilidad del destello (rayo)

También quería que los jugadores pudieran interactuar entre ellos.

Por eso se trabajó en una habilidad de rayo, que en el juego se llama «Destello», que permite bloquear temporalmente a otro jugador.

El jugador debe acercarse al rival y utilizar la habilidad. Si consigue alcanzarlo, el otro jugador queda bloqueado durante un tiempo.

Para evitar que esta habilidad fuera demasiado fuerte, también pensé en añadir un tiempo de espera antes de poder utilizarla otra vez y una pequeña protección para el jugador que acaba de recuperarse.

### 8.4. Final de la partida

Cuando termina el tiempo, se muestran los resultados de la partida.

Quería que el jugador pudiera consultar quién ha ganado y qué puntuación ha conseguido cada participante.

También pensé en mostrar otras estadísticas y reconocimientos para hacer el final más interesante.

## 9. Por qué he elegido estas herramientas

Antes de empezar el proyecto, necesitaba elegir herramientas que me permitieran crear un juego 2D multijugador.

Esta es la función de cada una:

| Herramienta | Para qué la utilizo | Por qué la elegí |
|---|---|---|
| Visual Studio Code | Trabajar con los archivos | Permite organizar y editar el proyecto. |
| Node.js | Ejecutar el servidor | Permite utilizar JavaScript en el servidor. |
| Express | Servir el juego | Facilita la creación del servidor web. |
| Socket.IO | Conectar a los jugadores | Permite enviar y recibir información en tiempo real. |
| JavaScript | Programar la lógica | Se utiliza en el navegador y en el servidor. |
| HTML | Organizar las pantallas | Permite crear la estructura de la interfaz. |
| CSS | Diseñar las pantallas | Permite controlar los colores y la apariencia. |
| Canvas | Dibujar el juego | Permite representar un escenario 2D con movimiento. |
| Recursos LPC | Crear los personajes | Ofrecen personajes y animaciones de pixel art. |
| Recursos LPC del escenario | Crear el mapa | Ofrecen árboles, terreno y ruinas en el mismo estilo pixel art. |
| Kenney | Efectos de sonido | Ofrece sonidos gratuitos (licencia CC0) que encajan con el juego. |
| ChatGPT | Organizar ideas y preparar prompts | Me ayuda a explicar mejor lo que quiero conseguir. |
| Claude Code | Trabajar con el código | Me ayuda a analizar los archivos y realizar los cambios que le pido. |

No he elegido todas estas herramientas porque fueran las únicas opciones. Las he elegido porque encajaban con las necesidades del proyecto y me permitían trabajar de una forma organizada.

## 10. Problemas encontrados y decisiones tomadas

Durante el desarrollo han aparecido diferentes problemas.

#### El diseño del mapa

Uno de los primeros problemas fue que algunas zonas parecían demasiado cuadradas. Yo quería un bosque más natural, con caminos irregulares y diferentes espacios para explorar.

Por eso preparé nuevas instrucciones y utilicé referencias visuales para explicar mejor lo que buscaba.

**Solución:** el mapa se construye combinando de forma aleatoria módulos diseñados a mano (bosque, templo, cripta, galería de cristales, jardín y pasadizos), con caminos de tierra, arbustos y árboles en los bordes para que las zonas no parezcan habitaciones separadas. Para comprobar que los mapas se podían jugar, se generaron mapas con 1000 semillas diferentes y se comprobó con una búsqueda en anchura (BFS) que todas las zonas importantes eran accesibles. También se preparó una demostración con caminos curvos, pero decidí no integrarla en el juego para no arriesgar el funcionamiento antes de la entrega.

#### Las piezas gráficas

También aparecieron problemas con algunas piezas del suelo. Cuando se colocaban juntas, se podían ver pequeñas uniones entre ellas.

Fue necesario revisar las piezas y probar diferentes combinaciones. Como no se conseguía eliminar del todo estas uniones, decidí mantener la pieza original del suelo y crear variantes a partir de ella, girándola, para que el suelo no pareciera repetitivo.

#### La música

La primera música generada mediante código no me convenció. Decidí no mantenerla simplemente porque ya estaba creada y busqué otras opciones que encajaran mejor con el juego.

**Solución:** escuché las ocho pistas del pack «Horror Soundtrack – The Hangar» de Kenten Fina y elegí action_02 para la partida. Para la pantalla de inicio rechacé varias propuestas con licencia CC0 porque no encajaban con LUMI, y al final elegí amb_02 del mismo pack.

#### El sonido

Durante las pruebas apareció un problema con la reproducción del sonido en varias pestañas del navegador.

Fue necesario revisar cómo se gestionaba el audio y cómo respondía el navegador.

**Solución:** cada pestaña tenía su propia música, así que al bajar el volumen en una pestaña no cambiaba la música que sonaba en la otra. Se hizo que el volumen y el botón de silencio se compartieran entre todas las pestañas del juego del mismo navegador. Además, como Edge bloquea la música hasta que el usuario hace clic, la música empieza con el primer clic o la primera tecla. Si el volumen estaba a 0 y se vuelve a activar el sonido, el volumen pasa al 60 %.

#### Las propuestas de Claude Code

No todas las propuestas que recibí eran exactamente lo que quería.

En algunas ocasiones tuve que explicar de nuevo mi idea, añadir más detalles al prompt o pedir una alternativa.

Algunos ejemplos de cambios que pedí después de probar las propuestas:

- **Correr:** al principio se añadió una habilidad para correr más rápido, pero al probarla casi no se notaba en la pantalla. Pedí otras opciones y elegí sustituirla por el destello, que bloquea a los rivales cercanos.
- **«Jugar ahora»:** en las partidas rápidas los jugadores tenían que esperar a que el anfitrión pulsara «Iniciar partida». Pedí que la partida empezara sola: ahora, cuando hay dos jugadores, aparece una cuenta atrás de 10 segundos.
- **El suelo del templo:** después de verlo en una partida real, pedí que fuera un poco más oscuro para que encajara con la iluminación nocturna.

Esto me enseñó que es importante revisar el resultado y no aceptar automáticamente cualquier cambio.

## 11. Pruebas realizadas

Durante el desarrollo he ido probando diferentes partes del juego para comprobar que funcionaran correctamente.

Entre las pruebas realizadas se encuentran:

- La conexión entre jugadores.
- La creación y entrada en las salas.
- El movimiento de los personajes.
- Las colisiones.
- La recogida de luces.
- Las puntuaciones.
- El temporizador.
- La generación de mapas.
- Los cristales especiales.
- La habilidad del destello (rayo).
- La cámara y el zoom.
- La música y los efectos de sonido.

También se hicieron pruebas con diferentes semillas para comprobar que los mapas fueran válidos y que las zonas importantes fueran accesibles.

Queda documentar una prueba completa con dos ordenadores diferentes conectados a la misma red.

## 12. Recursos y licencias

Para crear LUMI he utilizado diferentes recursos gráficos y de sonido.

Entre ellos:

- Recursos gráficos LPC para los personajes y el escenario.
- Efectos de sonido de Kenney.
- Imágenes generadas mediante inteligencia artificial para el suelo, las paredes y los cristales.
- Recursos de sonido de Kenten Fina.
- Referencias visuales para el diseño.
- Elementos gráficos preparados para el juego.

También he tenido en cuenta las licencias y los créditos de los recursos utilizados.

Es importante revisar las condiciones de cada recurso y mantener sus créditos cuando sea necesario.

| Recurso | Autor | Licencia | Fuente |
|---|---|---|---|
| Personajes (exploradores): cuerpo, cabeza, pelo, ropa, chalecos, botas, gorra y mochila | Varios autores de la Liberated Pixel Cup (lista completa en `public/assets/img/lpc/personajes/CREDITS.md`) | CC-BY-SA 3.0 | https://github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator |
| Escenario: terreno, árboles, rocas, plantas, bosque y ruinas | Lanea Zimmerman (Sharm), bluecarrot16, Hyptosis, Tuomo Untinen, Johann Charlot y otros (lista completa en `public/assets/img/lpc/creditos/`) | CC-BY-SA 3.0 (algunas piezas también CC-BY, CC0 o GPL) | https://opengameart.org/content/liberated-pixel-cup-lpc-base-assets-sprites-map-tiles |
| Música: «Horror Soundtrack (8 Tracks) – The Hangar», pistas action_02 y amb_02 | Kenten Fina | CC-BY 3.0 | https://opengameart.org/content/horror-soundtrack-8-tracks-the-hangar |
| Efectos de sonido: «Digital SFX Set» (6 sonidos) | Kenney (www.kenney.nl) | CC0 1.0 | https://opengameart.org/content/63-digital-sound-effects-lasers-phasers-space-etc |
| Suelo de piedra, paredes y cristales | Imágenes generadas mediante inteligencia artificial y adaptadas para el juego | — | — |

Los créditos completos de cada recurso están en el proyecto, en `public/assets/img/lpc/personajes/CREDITS.md`, `public/assets/img/lpc/creditos/` y `public/assets/sonidos/CREDITS.md`.

## 13. Mi experiencia y lo que he aprendido

Durante este proyecto he aprendido que crear un videojuego no consiste solamente en programar.

Antes de desarrollar una funcionalidad hay que pensar cómo queremos que sea y cómo la vamos a organizar.

Una de las partes en las que más he trabajado ha sido el diseño de las pantallas. He tenido que pensar en los colores, los botones, la distribución y la forma en que el usuario va a utilizar el juego.

También he aprendido a preparar mejores prompts para Claude Code.

Al principio no sabía muy bien cómo explicar algunas ideas, pero poco a poco he aprendido a dar más detalles y a utilizar imágenes de referencia cuando era necesario.

Otra cosa que he aprendido es que no siempre hay que aceptar la primera propuesta. Es importante probar, revisar y pedir cambios cuando algo no funciona como esperamos.

ChatGPT me ha ayudado a organizar mis ideas y preparar instrucciones. Claude Code me ha ayudado con el trabajo de programación.

Lo que más valoro de este proyecto es que he podido desarrollar una idea propia y tomar decisiones durante todo el proceso. He pensado el diseño, he organizado las pantallas y he ido explicando cómo quería que fuera el juego.

También he aprendido a entender mejor cómo se comunican los jugadores con un servidor y qué herramientas se necesitan para crear un juego multijugador.

## 14. Conclusión

LUMI ha sido un proyecto en el que he podido desarrollar mis propias ideas y aprender muchas cosas nuevas.

Durante el desarrollo no solo he trabajado en la programación. También he pensado cómo quería que fuera el juego, he diseñado las pantallas, he elegido los colores y los recursos gráficos y he decidido qué funcionalidades quería añadir.

He aprendido a utilizar herramientas como Claude Code y ChatGPT para organizar mi trabajo y resolver problemas. También he aprendido que es importante explicar bien las ideas mediante prompts, revisar las propuestas y pedir cambios cuando el resultado no es el esperado.

Estoy contenta con el trabajo realizado porque he podido participar en todas las partes del proyecto y ver cómo una idea inicial se ha convertido poco a poco en un videojuego.
