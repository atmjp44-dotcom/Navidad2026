
// =========================================
// REPRODUCTOR MUSICAL - NAVIDAD 2026
// =========================================

const audio = document.getElementById("audio");

const tarjetas = document.querySelectorAll(".tarjeta-cancion");

const tituloActual = document.getElementById("tituloActual");
const artistaActual = document.getElementById("artistaActual");
const portadaActual = document.getElementById("portadaActual");

const botonReproducirPausar = document.getElementById("reproducirPausar");
const botonAnterior = document.getElementById("anterior");
const botonSiguiente = document.getElementById("siguiente");

const progreso = document.getElementById("progreso");
const tiempoActual = document.getElementById("tiempoActual");
const duracion = document.getElementById("duracion");

const controlVolumen = document.getElementById("controlVolumen");

let cancionSeleccionada = -1;


// FORMATO DE TIEMPO

function formatoTiempo(segundos) {

    if (!Number.isFinite(segundos)) {
        return "0:00";
    }

    const minutos = Math.floor(segundos / 60);
    const segundosRestantes = Math.floor(segundos % 60);

    return minutos + ":" + String(segundosRestantes).padStart(2, "0");
}


// ACTUALIZAR TARJETAS

function actualizarTarjetas() {

    tarjetas.forEach((tarjeta, indice) => {

        const boton = tarjeta.querySelector(".boton-reproducir");

        if (indice === cancionSeleccionada) {

            tarjeta.classList.add("activa");

            boton.textContent = audio.paused ? "▶" : "Ⅱ";

        } else {

            tarjeta.classList.remove("activa");

            boton.textContent = "▶";
        }
    });
}


// REPRODUCIR CANCIÓN

function reproducirCancion(indice) {

    if (indice < 0 || indice >= tarjetas.length) {
        return;
    }

    const tarjeta = tarjetas[indice];

    const titulo = tarjeta.dataset.titulo;
    const artista = tarjeta.dataset.artista;
    const archivoAudio = tarjeta.dataset.audio;
    const portada = tarjeta.dataset.portada;

    cancionSeleccionada = indice;

    audio.src = archivoAudio;

    tituloActual.textContent = titulo;
    artistaActual.textContent = artista;
    portadaActual.src = portada;

    tiempoActual.textContent = "0:00";
    duracion.textContent = "0:00";
    progreso.value = 0;

    actualizarTarjetas();

    audio.play()
        .then(() => {
            botonReproducirPausar.textContent = "Ⅱ";
            actualizarTarjetas();
        })
        .catch(() => {
            botonReproducirPausar.textContent = "▶";
            actualizarTarjetas();
            alert("No se ha podido reproducir esta canción. Comprueba que el archivo MP3 existe y que su nombre es correcto.");
        });
}


// SELECCIONAR CANCIONES

tarjetas.forEach((tarjeta, indice) => {

    tarjeta.addEventListener("click", () => {

        if (cancionSeleccionada === indice && !audio.paused) {

            audio.pause();

        } else {

            reproducirCancion(indice);
        }
    });
});


// BOTÓN REPRODUCIR / PAUSAR

botonReproducirPausar.addEventListener("click", () => {

    if (cancionSeleccionada === -1) {

        reproducirCancion(0);

        return;
    }

    if (audio.paused) {

        audio.play();

    } else {

        audio.pause();
    }
});


// CANCIÓN ANTERIOR

botonAnterior.addEventListener("click", () => {

    if (cancionSeleccionada === -1) {
        reproducirCancion(0);
        return;
    }

    const anterior = (cancionSeleccionada - 1 + tarjetas.length) % tarjetas.length;

    reproducirCancion(anterior);
});


// CANCIÓN SIGUIENTE

botonSiguiente.addEventListener("click", () => {

    if (cancionSeleccionada === -1) {
        reproducirCancion(0);
        return;
    }

    const siguiente = (cancionSeleccionada + 1) % tarjetas.length;

    reproducirCancion(siguiente);
});


// ACTUALIZAR BOTONES CUANDO SE PAUSA O REPRODUCE

audio.addEventListener("play", () => {

    botonReproducirPausar.textContent = "Ⅱ";

    actualizarTarjetas();
});

audio.addEventListener("pause", () => {

    botonReproducirPausar.textContent = "▶";

    actualizarTarjetas();
});


// ACTUALIZAR DURACIÓN

audio.addEventListener("loadedmetadata", () => {

    duracion.textContent = formatoTiempo(audio.duration);
});


// ACTUALIZAR BARRA DE PROGRESO

audio.addEventListener("timeupdate", () => {

    tiempoActual.textContent = formatoTiempo(audio.currentTime);

    if (Number.isFinite(audio.duration) && audio.duration > 0) {

        progreso.value = (audio.currentTime / audio.duration) * 100;
    }
});


// MOVERSE POR LA CANCIÓN

progreso.addEventListener("input", () => {

    if (Number.isFinite(audio.duration) && audio.duration > 0) {

        audio.currentTime = (progreso.value / 100) * audio.duration;
    }
});


// CONTROL DEL VOLUMEN

audio.volume = Number(controlVolumen.value);

controlVolumen.addEventListener("input", () => {

    audio.volume = Number(controlVolumen.value);
});


// AL TERMINAR UNA CANCIÓN, REPRODUCIR LA SIGUIENTE

audio.addEventListener("ended", () => {

    const siguiente = (cancionSeleccionada + 1) % tarjetas.length;

    reproducirCancion(siguiente);
});


// SI HAY UN ERROR DE AUDIO

audio.addEventListener("error", () => {

    botonReproducirPausar.textContent = "▶";

    actualizarTarjetas();
});
