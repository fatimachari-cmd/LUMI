// ==========================================
// SALA DE ESPERA (pantalla 3)
// ==========================================
// Usa: socket (conexion.js) y pantallaOpciones, tituloOpciones,
// nombreJugador (navegacion.js). Por eso se carga después de ambos.
// Los datos de la sala (código y jugadores) los envía el servidor.


// ----- Reglas del juego (para mostrarlas) -----
const MAX_JUGADORES = 4;
const MIN_JUGADORES = 2;


// ----- Elementos del HTML -----
const pantallaLobby = document.getElementById("pantalla-lobby");
const tituloLobby = document.getElementById("tituloLobby");
const subtituloLobby = document.getElementById("subtituloLobby");

const btnCrearSala = document.getElementById("btnCrearSala");

const panelCodigo = document.getElementById("panelCodigo");
const panelPublico = document.getElementById("panelPublico");

const codigoGenerado = document.getElementById("codigoGenerado");
const btnCopiarCodigo = document.getElementById("btnCopiarCodigo");
const mensajeCopiado = document.getElementById("mensajeCopiado");

const tituloJugadores = document.getElementById("tituloJugadores");
const listaJugadores = document.getElementById("listaJugadores");
const mensajeLobby = document.getElementById("mensajeLobby");

const btnVolverLobby = document.getElementById("btnVolverLobby");
const btnIniciarPartida = document.getElementById("btnIniciarPartida");


// ----- Estado de la sala (copia de lo que dice el servidor) -----
let jugadores = [];        // Lista de jugadores: { id, nombre, anfitrion }
let codigoActual = "";     // Código de la sala privada ("" en las públicas)
let esAnfitrion = false;   // ¿Este jugador es el anfitrión?
let salaPublica = false;   // false = privada (con código), true = pública
let partidaEmpezada = false; // ¿El anfitrión ya ha iniciado la partida?
let finCuentaAtras = 0;      // Salas públicas: hora a la que empieza sola (0 = sin cuenta atrás)
let relojCuentaAtras = null;


// ==========================================
// FUNCIONES
// ==========================================

// Cambia los textos y el panel según el tipo de sala
function actualizarTipoSala() {
    if (salaPublica) {
        tituloLobby.textContent = "Partida pública";
        subtituloLobby.textContent = "Esperando a otros jugadores para empezar";
        panelCodigo.hidden = true;
        panelPublico.hidden = false;
    } else {
        tituloLobby.textContent = "Sala de espera";
        subtituloLobby.textContent = "Invita a tus amigos a jugar contigo";
        panelCodigo.hidden = false;
        panelPublico.hidden = true;
    }
}


// Vuelve a dibujar la lista y el estado de los botones
function actualizarLobby() {

    // 1. Título con el contador
    tituloJugadores.textContent =
        "Jugadores (" + jugadores.length + "/" + MAX_JUGADORES + ")";

    // 2. Lista: siempre 4 huecos
    listaJugadores.innerHTML = "";

    for (let i = 0; i < MAX_JUGADORES; i++) {
        const hueco = document.createElement("li");
        hueco.classList.add("hueco-jugador");

        const jugador = jugadores[i];

        if (jugador) {
            hueco.classList.add("ocupado");
            hueco.textContent = "Jugador " + (i + 1) + ": " + jugador.nombre;

            if (jugador.anfitrion) {
                const etiqueta = document.createElement("span");
                etiqueta.classList.add("etiqueta-anfitrion");
                etiqueta.textContent = "Anfitrión";
                hueco.appendChild(etiqueta);
            }
        } else {
            hueco.classList.add("libre");
            hueco.textContent = "Esperando jugador...";
        }

        listaJugadores.appendChild(hueco);
    }

    // 3. Botón Iniciar partida
    const hayJugadoresSuficientes = jugadores.length >= MIN_JUGADORES;

    // Solo el anfitrión ve el botón (en las públicas no hace falta: empieza sola)
    btnIniciarPartida.hidden = !esAnfitrion || salaPublica;

    // Y solo puede pulsarlo si hay 2 jugadores o más
    // (y nunca si la partida ya ha empezado)
    btnIniciarPartida.disabled = !(esAnfitrion && hayJugadoresSuficientes) || partidaEmpezada;

    // 4. Mensaje explicativo
    if (partidaEmpezada) {
        mensajeLobby.textContent = "¡La partida va a comenzar!";
    } else if (salaPublica) {
        if (finCuentaAtras > 0) {
            const segundos = Math.max(1, Math.ceil((finCuentaAtras - Date.now()) / 1000));
            mensajeLobby.textContent = "¡La partida empieza en " + segundos + " s!";
        } else {
            mensajeLobby.textContent = "Esperando a otro jugador para empezar...";
        }
    } else if (!esAnfitrion) {
        mensajeLobby.textContent = "Esperando a que el anfitrión inicie la partida...";
    } else if (!hayJugadoresSuficientes) {
        mensajeLobby.textContent = "Se necesitan al menos 2 jugadores para empezar.";
    } else {
        mensajeLobby.textContent = "¡Todo listo! Ya puedes iniciar la partida.";
    }
}


// Cambia de la pantalla 2 a la sala de espera
function mostrarLobby() {
    socket.emit("listoEnSala");   // salas públicas: ya estoy en la sala de espera
    mensajeCopiado.textContent = "";
    pantallaOpciones.hidden = true;
    pantallaLobby.hidden = false;
    tituloLobby.focus();
}


// ==========================================
// MENSAJES DEL SERVIDOR
// ==========================================

// Cada vez que alguien entra o sale, el servidor envía la sala a todos
socket.on("salaActualizada", function(datos) {
    salaPublica = datos.publica;
    codigoActual = datos.codigo;
    partidaEmpezada = datos.empezada;
    jugadores = datos.jugadores;

    // Soy anfitrión si el servidor lo dice
    const yo = jugadores.find(function(j) { return j.id === socket.id; });
    esAnfitrion = yo ? yo.anfitrion : false;

    codigoGenerado.textContent = codigoActual;

    // Cuenta atrás de las salas públicas: se actualiza cada segundo
    clearInterval(relojCuentaAtras);
    if (typeof datos.cuentaAtras === "number") {
        finCuentaAtras = Date.now() + datos.cuentaAtras;
        relojCuentaAtras = setInterval(actualizarLobby, 250);
    } else {
        finCuentaAtras = 0;
    }

    actualizarTipoSala();
    actualizarLobby();
});


// El anfitrión ha iniciado la partida (le llega a todos)
socket.on("partidaIniciada", function() {
    clearInterval(relojCuentaAtras);
    finCuentaAtras = 0;
    partidaEmpezada = true;
    btnIniciarPartida.disabled = true;
    mensajeLobby.textContent = "¡La partida va a comenzar!";
    // juego.js se encarga de mostrar la pantalla del juego
});


// ==========================================
// EVENTOS
// ==========================================

// Pulsar «Crear sala» (pantalla 2): sala privada
btnCrearSala.addEventListener("click", function() {
    if (!socket.connected) {
        alert("No hay conexión con el servidor.");
        return;
    }

    btnCrearSala.disabled = true;

    socket.emit("crearSala", nombreJugador.value.trim(), function(respuesta) {
        btnCrearSala.disabled = false;

        if (respuesta.ok) {
            mostrarLobby();
        } else {
            alert(respuesta.mensaje);
        }
    });
});


// Pulsar «Copiar código»
btnCopiarCodigo.addEventListener("click", function() {
    navigator.clipboard.writeText(codigoActual)
        .then(function() {
            mensajeCopiado.textContent = "Código copiado.";
        })
        .catch(function() {
            mensajeCopiado.textContent =
                "No se ha podido copiar. El código es " + codigoActual + ".";
        });
});


// Pulsar «Volver»: salimos de la sala y volvemos a la pantalla 2
btnVolverLobby.addEventListener("click", function() {
    socket.emit("salirSala");
    clearInterval(relojCuentaAtras);
    finCuentaAtras = 0;

    jugadores = [];
    codigoActual = "";
    esAnfitrion = false;
    salaPublica = false;
    partidaEmpezada = false;

    pantallaLobby.hidden = true;
    pantallaOpciones.hidden = false;
    tituloOpciones.focus();
});


// Pulsar «Iniciar partida»: el servidor comprueba las reglas
btnIniciarPartida.addEventListener("click", function() {
    if (!esAnfitrion || jugadores.length < MIN_JUGADORES) {
        return;
    }

    socket.emit("iniciarPartida");
});
