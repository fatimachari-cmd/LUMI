// ==========================================
// JUGAR AHORA: búsqueda automática de partida
// ==========================================
// Usa: socket (conexion.js), nombreJugador, pantallaOpciones, tituloOpciones
// (navegacion.js) y jugadores, pantallaLobby, tituloLobby, MIN_JUGADORES (lobby.js).
// lobby.js ya actualiza la sala con «salaActualizada»;
// aquí solo decidimos cuándo pasar de «Buscando partida...» al lobby.


// ----- Elementos del HTML -----
const btnJugarAhora = document.getElementById("btnJugarAhora");
const pantallaBuscando = document.getElementById("pantalla-buscando");
const tituloBuscando = document.getElementById("tituloBuscando");
const textoBuscando = document.getElementById("textoBuscando");
const btnCancelarBusqueda = document.getElementById("btnCancelarBusqueda");

// ¿Estamos en la pantalla «Buscando partida...»?
let buscandoPartida = false;


// Pulsar «Jugar ahora»
btnJugarAhora.addEventListener("click", function() {
    buscandoPartida = true;
    textoBuscando.textContent = "Buscando una sala pública con sitio libre.";

    pantallaOpciones.hidden = true;
    pantallaBuscando.hidden = false;
    tituloBuscando.focus();

    socket.emit("buscarPartida", nombreJugador.value.trim());
});


// Pulsar «Cancelar»
btnCancelarBusqueda.addEventListener("click", function() {
    socket.emit("salirSala");
    buscandoPartida = false;

    pantallaBuscando.hidden = true;
    pantallaOpciones.hidden = false;
    tituloOpciones.focus();
});


// lobby.js ya ha guardado los jugadores; aquí solo cambiamos de pantalla
socket.on("salaActualizada", function() {
    if (!buscandoPartida) return;

    if (jugadores.length >= MIN_JUGADORES) {
        // Ya hay compañía: pasamos al lobby
        buscandoPartida = false;
        pantallaBuscando.hidden = true;
        pantallaLobby.hidden = false;
        tituloLobby.focus();
    } else {
        // Estamos solos en una sala nueva: esperamos aquí
        textoBuscando.textContent =
            "Hemos creado una sala nueva. Esperando a otros jugadores...";
    }
});


// Errores que envía el servidor
socket.on("errorPartida", function(mensaje) {
    textoBuscando.textContent = mensaje;
});

// No se puede conectar con el servidor
socket.on("connect_error", function() {
    textoBuscando.textContent = "No se puede conectar con el servidor.";
});
