
/* =========================================================
   NAVIDAD 2026 · KM DEL AÑO
   Página de viajes y recorridos
========================================================= */

/* ---------------------------------------------------------
   1. DATOS DE LOS VIAJES

   kmIda: kilómetros aproximados de ida.
   salidas: número de desplazamientos de ida y vuelta.
   kmTotalEspecial: total de una ruta con varias paradas.
--------------------------------------------------------- */

const viajes = [
    {
        nombre: "AJP Valencia",
        ciudad: "Valencia",
        fecha: "8 de febrero",
        kmIda: 180,
        salidas: 1,
        descripcion: "La primera competición del año y una medalla de oro muy especial."
    },
    {
        nombre: "AJP Sevilla",
        ciudad: "Sevilla",
        fecha: "14 de marzo",
        kmIda: 600,
        salidas: 1,
        descripcion: "Un viaje con compañeros del equipo y una experiencia que nos hizo seguir aprendiendo."
    },
    {
        nombre: "AJP Barcelona",
        ciudad: "Barcelona",
        fecha: "5 de abril",
        kmIda: 510,
        salidas: 1,
        descripcion: "Volvimos a Barcelona para competir y disfrutar de otro fin de semana juntos."
    },
    {
        nombre: "Valencia Cup",
        ciudad: "Valencia",
        fecha: "18 de abril",
        kmIda: 180,
        salidas: 1,
        descripcion: "Otro día de competición en La Malvarrosa."
    },
    {
        nombre: "Kimura Cup Alicante",
        ciudad: "Mutxamel",
        fecha: "9 de mayo",
        kmIda: 5,
        salidas: 1,
        descripcion: "Una competición muy cerca de casa, en el Polideportivo Los Olmos."
    },
    {
        nombre: "AJP Alicante",
        ciudad: "La Nucía",
        fecha: "24 de mayo",
        kmIda: 55,
        salidas: 1,
        descripcion: "Fuimos hasta La Nucía para competir, aunque finalmente no hubo combate."
    },
    {
        nombre: "AJP West Europe",
        ciudad: "Barcelona",
        fecha: "7 de junio",
        kmIda: 510,
        salidas: 1,
        descripcion: "Una nueva competición y otra oportunidad para aprender."
    },
    {
        nombre: "Submission Nation Torrevieja",
        ciudad: "Torrevieja",
        fecha: "13 de junio",
        kmIda: 60,
        salidas: 2,
        descripcion: "Dos desplazamientos: uno para el pesaje y otro para competir. Esta vez volvimos a conseguir el oro."
    },
    {
        nombre: "World Cup",
        ciudad: "La Nucía",
        fecha: "27 de junio",
        kmIda: 55,
        salidas: 2,
        descripcion: "Fuimos para el pesaje y volvimos al día siguiente para competir."
    },
    {
        nombre: "Viaje a Toledo",
        ciudad: "Toledo",
        fecha: "26–28 de agosto",
        kmIda: 0,
        salidas: 0,
        kmTotalEspecial: 880,
        descripcion: "Tres días en familia: Puy du Fou, Toledo y una parada en Alcalá del Júcar durante el regreso."
    },
    {
        nombre: "Open Águilas",
        ciudad: "Águilas",
        fecha: "19 de septiembre",
        kmIda: 170,
        salidas: 1,
        descripcion: "Madrugón, carretera y otra jornada de competición en Murcia."
    },
    {
        nombre: "AJP Europe Continental",
        ciudad: "Madrid",
        fecha: "27 de septiembre",
        kmIda: 430,
        salidas: 1,
        descripcion: "Un fin de semana de competición en Madrid y una final muy especial."
    },
    {
        nombre: "Southeast Bigastro",
        ciudad: "Bigastro",
        fecha: "3 de octubre",
        kmIda: 55,
        salidas: 2,
        descripcion: "Dos desplazamientos: pesaje y competición. Un día que terminó con dos oros."
    },
    {
        nombre: "AJP Spain National",
        ciudad: "Tarragona",
        fecha: "18 de octubre",
        kmIda: 430,
        salidas: 1,
        descripcion: "Salimos el sábado, hicimos el pesaje, dormimos allí y competimos al día siguiente."
    },
    {
        nombre: "Open Muro de Alcoy",
        ciudad: "Muro de Alcoy",
        fecha: "24 de octubre",
        kmIda: 65,
        salidas: 1,
        descripcion: "Una competición en categoría adulta que terminó con una medalla de oro."
    },
    {
        nombre: "Europe Cup",
        ciudad: "Valencia",
        fecha: "21 de noviembre",
        kmIda: 180,
        salidas: 1,
        descripcion: "La última competición del año, otra vez en Valencia."
    }
];


/* ---------------------------------------------------------
   2. POSICIONES DE LAS CIUDADES EN EL MAPA

   Coordenadas visuales provisionales. Se pueden ajustar
   posteriormente sin modificar el resto del programa.
--------------------------------------------------------- */

const ciudades = {
    "Barcelona": {
        x: 585, y: 242,
        labelX: 575, labelY: 230,
        anchor: "end"
    },
    "Tarragona": {
        x: 562, y: 275,
        labelX: 550, labelY: 270,
        anchor: "end"
    },
    "Madrid": {
        x: 380, y: 333,
        labelX: 380, labelY: 318,
        anchor: "middle"
    },
    "Toledo": {
        x: 390, y: 352,
        labelX: 405, labelY: 355,
        anchor: "start"
    },
    "Valencia": {
        x: 520, y: 365,
        labelX: 535, labelY: 358,
        anchor: "start"
    },
    "Muro de Alcoy": {
        x: 520, y: 380,
        labelX: 505, labelY: 372,
        anchor: "end"
    },
    "La Nucía": {
        x: 525, y: 393,
        labelX: 510, labelY: 392,
        anchor: "end"
    },
    "Mutxamel": {
        x: 530, y: 405,
        labelX: 545, labelY: 407,
        anchor: "start"
    },
    "Bigastro": {
        x: 510, y: 420,
        labelX: 495, labelY: 420,
        anchor: "end"
    },
    "Torrevieja": {
        x: 525, y: 427,
        labelX: 540, labelY: 438,
        anchor: "start"
    },
    "Águilas": {
        x: 490, y: 440,
        labelX: 475, labelY: 452,
        anchor: "end"
    },
    "Sevilla": {
        x: 315, y: 430,
        labelX: 300, labelY: 423,
        anchor: "end"
    }
};


/* ---------------------------------------------------------
   3. VARIABLES GENERALES
--------------------------------------------------------- */

let indiceViajeSeleccionado = null;
let animacionActiva = false;

const espacioSVG = "http://www.w3.org/2000/svg";

const puntoOrigen = {
    x: ciudades["Mutxamel"].x,
    y: ciudades["Mutxamel"].y
};

const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* ---------------------------------------------------------
   4. FUNCIONES AUXILIARES
--------------------------------------------------------- */

function obtenerKilometros(viaje) {
    if (viaje.kmTotalEspecial) {
        return viaje.kmTotalEspecial;
    }

    return viaje.kmIda * 2 * viaje.salidas;
}

function formatearKilometros(valor) {
    return `${valor.toLocaleString("es-ES")} km`;
}

function crearElementoSVG(etiqueta, atributos = {}) {
    const elemento = document.createElementNS(espacioSVG, etiqueta);

    Object.entries(atributos).forEach(([nombre, valor]) => {
        elemento.setAttribute(nombre, valor);
    });

    return elemento;
}


/* ---------------------------------------------------------
   5. CALCULAR LOS KILÓMETROS TOTALES
--------------------------------------------------------- */

function calcularTotal() {
    return viajes.reduce((total, viaje) => {
        return total + obtenerKilometros(viaje);
    }, 0);
}


/* ---------------------------------------------------------
   6. ANIMAR EL CONTADOR PRINCIPAL
--------------------------------------------------------- */

function animarContador() {
    const elemento = document.getElementById("total-km");

    if (!elemento) return;

    const total = calcularTotal();

    if (movimientoReducido) {
        elemento.textContent = total.toLocaleString("es-ES");
        return;
    }

    const duracion = 1800;
    const inicio = performance.now();

    function actualizar(tiempoActual) {
        const progreso = Math.min(
            (tiempoActual - inicio) / duracion,
            1
        );

        const suavizado = 1 - Math.pow(1 - progreso, 4);
        const valor = Math.round(total * suavizado);

        elemento.textContent = valor.toLocaleString("es-ES");

        if (progreso < 1) {
            requestAnimationFrame(actualizar);
        }
    }

    requestAnimationFrame(actualizar);
}


/* ---------------------------------------------------------
   7. CREAR LA LISTA DE DESTINOS
--------------------------------------------------------- */

function mostrarLista() {
    const lista = document.getElementById("lista-destinos");
    const contador = document.getElementById("numero-destinos");

    if (!lista || !contador) return;

    lista.innerHTML = "";
    contador.textContent = `${viajes.length} viajes`;

    viajes.forEach((viaje, indice) => {
        const boton = document.createElement("button");

        boton.type = "button";
        boton.className = "destino";
        boton.setAttribute("aria-pressed", "false");

        const contenido = document.createElement("span");

        const nombre = document.createElement("span");
        nombre.className = "destino-nombre";
        nombre.textContent = viaje.nombre;

        const fecha = document.createElement("span");
        fecha.className = "destino-fecha";
        fecha.textContent = viaje.fecha;

        const flecha = document.createElement("span");
        flecha.className = "destino-flecha";
        flecha.textContent = "›";
        flecha.setAttribute("aria-hidden", "true");

        contenido.appendChild(nombre);
        contenido.appendChild(fecha);

        boton.appendChild(contenido);
        boton.appendChild(flecha);

        boton.addEventListener("click", () => {
            seleccionarViaje(indice);
        });

        lista.appendChild(boton);
    });
}


/* ---------------------------------------------------------
   8. DIBUJAR LOS PUNTOS DEL MAPA
--------------------------------------------------------- */

function mostrarPuntos() {
    const grupo = document.getElementById("puntos-mapa");

    if (!grupo) return;

    grupo.innerHTML = "";

    Object.entries(ciudades).forEach(([ciudad, posicion]) => {
        const punto = crearElementoSVG("g", {
            class: "punto-mapa",
            "data-ciudad": ciudad,
            role: "button",
            tabindex: "0",
            "aria-label": `Ver viajes a ${ciudad}`
        });

        const linea = crearElementoSVG("line", {
            x1: posicion.x,
            y1: posicion.y,
            x2: posicion.labelX,
            y2: posicion.labelY - 4
        });

        const circulo = crearElementoSVG("circle", {
            cx: posicion.x,
            cy: posicion.y,
            r: 4.5
        });

        const texto = crearElementoSVG("text", {
            x: posicion.labelX,
            y: posicion.labelY,
            "text-anchor": posicion.anchor
        });

        texto.textContent = ciudad;

        punto.appendChild(linea);
        punto.appendChild(circulo);
        punto.appendChild(texto);

        function seleccionarCiudad() {
            const indice = viajes.findIndex(
                viaje => viaje.ciudad === ciudad
            );

            if (indice !== -1) {
                seleccionarViaje(indice);
            }
        }

        punto.addEventListener("click", seleccionarCiudad);

        punto.addEventListener("keydown", evento => {
            if (evento.key === "Enter" || evento.key === " ") {
                evento.preventDefault();
                seleccionarCiudad();
            }
        });

        grupo.appendChild(punto);
    });
}


/* ---------------------------------------------------------
   9. SELECCIONAR UN VIAJE
--------------------------------------------------------- */

function seleccionarViaje(indice) {
    const viaje = viajes[indice];

    if (!viaje) return;

    // No cambiar el viaje mientras el coche está en movimiento.
    if (animacionActiva) return;

    indiceViajeSeleccionado = indice;

    const nombre = document.getElementById("nombre-destino");
    const descripcion = document.getElementById("descripcion-destino");
    const kmIdaElemento = document.getElementById("km-ida");
    const kmVueltaElemento = document.getElementById("km-vuelta");
    const kmTotalElemento = document.getElementById("km-viaje");
    const boton = document.getElementById("boton-recorrido");
    const mensaje = document.getElementById("mensaje-recorrido");

    if (nombre) {
        nombre.textContent = viaje.nombre;
    }

    if (descripcion) {
        descripcion.textContent = viaje.descripcion || "";
    }

    if (kmIdaElemento) {
        kmIdaElemento.textContent = viaje.kmTotalEspecial
            ? "Ruta con paradas"
            : formatearKilometros(viaje.kmIda);
    }

    if (kmVueltaElemento) {
        kmVueltaElemento.textContent = viaje.kmTotalEspecial
            ? "Ruta de regreso"
            : formatearKilometros(viaje.kmIda);
    }

    if (kmTotalElemento) {
        kmTotalElemento.textContent = formatearKilometros(
            obtenerKilometros(viaje)
        );
    }

    if (boton) {
        boton.disabled = false;
    }

    if (mensaje) {
        mensaje.textContent = "Pulsa para iniciar el recorrido.";
    }

    // Actualizar el destino seleccionado en la lista.
    document.querySelectorAll(".destino").forEach((elemento, i) => {
        const seleccionado = i === indice;

        elemento.classList.toggle("activo", seleccionado);
        elemento.setAttribute("aria-pressed", String(seleccionado));
    });

    // Actualizar el punto seleccionado en el mapa.
    document.querySelectorAll(".punto-mapa").forEach(punto => {
        punto.classList.toggle(
            "activo",
            punto.dataset.ciudad === viaje.ciudad
        );
    });

    // Borrar el recorrido anterior.
    const grupoRuta = document.getElementById("ruta-mapa");

    if (grupoRuta) {
        grupoRuta.innerHTML = "";
    }

    // Mostrar el detalle del destino.
    const detalle = document.getElementById("detalle-viaje");

    if (detalle) {
        detalle.scrollIntoView({
            behavior: movimientoReducido ? "auto" : "smooth",
            block: "center"
        });
    }
}


/* ---------------------------------------------------------
   10. CREAR EL CITROËN C4

   Ilustración vectorial lateral simplificada.
   Color azul grisáceo metalizado.
--------------------------------------------------------- */

function crearCoche() {
    const coche = crearElementoSVG("g", {
        class: "coche-c4"
    });

    coche.innerHTML = `
        <g transform="translate(-18 -10) scale(0.78)">

            <!-- Sombra -->
            <ellipse
                class="sombra-coche"
                cx="23"
                cy="22"
                rx="22"
                ry="5"
            />

            <!-- Ruedas -->
            <g class="rueda-c4">
                <circle cx="9" cy="20" r="5"/>
                <circle cx="9" cy="20" r="2.2"/>
            </g>

            <g class="rueda-c4">
                <circle cx="37" cy="20" r="5"/>
                <circle cx="37" cy="20" r="2.2"/>
            </g>

            <!-- Carrocería -->
            <path
                class="carroceria"
                d="
                    M 2 17
                    L 4 12
                    Q 5 10 9 9
                    L 14 3
                    Q 16 1 20 1
                    L 31 1
                    Q 34 1 36 5
                    L 41 11
                    L 44 13
                    L 45 18
                    Q 45 21 42 21
                    L 3 21
                    Q 1 20 2 17
                    Z
                "
            />

            <!-- Ventanas -->
            <path
                class="ventana-trasera"
                d="M 11 9 L 16 3.5 Q 17 2.5 20 2.5 L 23 2.5 L 23 9 Z"
            />

            <path
                class="ventana-delantera"
                d="M 25 2.5 L 31 2.5 Q 33 2.5 34 5 L 38 9 L 25 9 Z"
            />

            <!-- Detalles de la carrocería -->
            <path
                class="detalle-coche"
                d="M 4 15 L 43 15"
            />

            <path
                class="detalle-coche"
                d="M 23 10 L 23 19"
            />

            <!-- Luces -->
            <path
                class="luz-delantera"
                d="M 42 12 L 45 13 L 44 15 L 41 14 Z"
            />

            <path
                class="luz-trasera"
                d="M 2 13 L 5 12 L 5 15 L 2 16 Z"
            />

        </g>
    `;

    return coche;
}


/* ---------------------------------------------------------
   11. DIBUJAR LA RUTA
--------------------------------------------------------- */

function dibujarRuta(ciudad) {
    const grupo = document.getElementById("ruta-mapa");

    if (!grupo) return null;

    grupo.innerHTML = "";

    const destino = ciudades[ciudad];

    if (!destino) return null;

    const medioX = (puntoOrigen.x + destino.x) / 2;
    const medioY = (puntoOrigen.y + destino.y) / 2;

    const diferenciaX = destino.x - puntoOrigen.x;
    const diferenciaY = destino.y - puntoOrigen.y;

    const controlX = medioX + diferenciaY * 0.18;
    const controlY = medioY - diferenciaX * 0.18;

    const datosRuta = `
        M ${puntoOrigen.x} ${puntoOrigen.y}
        Q ${controlX} ${controlY}
        ${destino.x} ${destino.y}
    `;

    // Línea de recorrido.
    const ruta = crearElementoSVG("path", {
        d: datosRuta,
        class: "ruta-viaje"
    });

    grupo.appendChild(ruta);

    // Línea dorada que acompaña al coche.
    const progreso = crearElementoSVG("path", {
        d: datosRuta,
        class: "ruta-progreso"
    });

    const longitud = ruta.getTotalLength();

    progreso.style.strokeDasharray = longitud;
    progreso.style.strokeDashoffset = longitud;

    grupo.appendChild(progreso);

    // Coche.
    const coche = crearCoche();

    grupo.appendChild(coche);

    return {
        ruta,
        progreso,
        coche,
        longitud
    };
}


/* ---------------------------------------------------------
   12. MOVER EL COCHE
--------------------------------------------------------- */

function moverCoche(elementos, vuelta = false) {
    return new Promise(resolve => {
        const { ruta, progreso, coche, longitud } = elementos;

        const duracion = movimientoReducido ? 50 : 3000;
        const inicio = performance.now();

        function animar(tiempo) {
            const avance = Math.min(
                (tiempo - inicio) / duracion,
                1
            );

            const suavizado = avance * avance * (3 - 2 * avance);

            const distancia = vuelta
                ? longitud * (1 - suavizado)
                : longitud * suavizado;

            const posicion = ruta.getPointAtLength(distancia);

            const siguienteDistancia = vuelta
                ? Math.max(0, distancia - 1)
                : Math.min(longitud, distancia + 1);

            const siguiente = ruta.getPointAtLength(
                siguienteDistancia
            );

            const angulo = Math.atan2(
                siguiente.y - posicion.y,
                siguiente.x - posicion.x
            ) * 180 / Math.PI;

            coche.setAttribute(
                "transform",
                `translate(${posicion.x} ${posicion.y}) rotate(${angulo})`
            );

            progreso.style.strokeDashoffset = vuelta
                ? longitud * suavizado
                : longitud * (1 - suavizado);

            if (avance < 1) {
                requestAnimationFrame(animar);
            } else {
                resolve();
            }
        }

        requestAnimationFrame(animar);
    });
}


/* ---------------------------------------------------------
   13. ANIMACIÓN COMPLETA DE IDA Y VUELTA
--------------------------------------------------------- */

async function animarRecorrido(indice) {
    const viaje = viajes[indice];

    if (!viaje || animacionActiva) return;

    const boton = document.getElementById("boton-recorrido");
    const mensaje = document.getElementById("mensaje-recorrido");

    if (!boton || !mensaje) return;

    animacionActiva = true;
    boton.disabled = true;

    const grupo = document.getElementById("ruta-mapa");

    if (grupo) {
        grupo.innerHTML = "";
    }

    // Viaje que comienza y termina prácticamente en casa.
    if (viaje.ciudad === "Mutxamel") {
        mensaje.textContent = "¡Esta vez competimos prácticamente en casa!";
        boton.disabled = false;
        animacionActiva = false;
        return;
    }

    const elementos = dibujarRuta(viaje.ciudad);

    if (!elementos) {
        mensaje.textContent = "No se ha podido dibujar la ruta.";
        boton.disabled = false;
        animacionActiva = false;
        return;
    }

    try {
        mensaje.textContent = "¡Arrancamos! Salimos de Mutxamel.";

        // Trayecto de ida.
        await moverCoche(elementos);

        mensaje.textContent = `¡Hemos llegado a ${viaje.ciudad}!`;

        if (!movimientoReducido) {
            await new Promise(resolve => setTimeout(resolve, 900));
        }

        // Trayecto de vuelta.
        mensaje.textContent = "Después de otro día de recuerdos, volvemos a casa.";

        await moverCoche(elementos, true);

        if (viaje.salidas > 1) {
            mensaje.textContent =
                `¡Ya estamos en casa! Este destino supuso ${viaje.salidas} desplazamientos de ida y vuelta.`;
        } else if (viaje.kmTotalEspecial) {
            mensaje.textContent =
                "¡Ya estamos en casa! Un viaje con varias paradas para recordar.";
        } else {
            mensaje.textContent =
                "¡Ya estamos en casa! Otro viaje para recordar.";
        }

    } catch (error) {
        console.error("Error durante el recorrido:", error);
        mensaje.textContent = "Ha ocurrido un problema al mostrar el recorrido.";
    } finally {
        boton.disabled = false;
        animacionActiva = false;
    }
}


/* ---------------------------------------------------------
   14. CONFIGURAR EL BOTÓN DE RECORRIDO
--------------------------------------------------------- */

function configurarBotonRecorrido() {
    const boton = document.getElementById("boton-recorrido");

    if (!boton) return;

    boton.addEventListener("click", () => {
        if (indiceViajeSeleccionado !== null && !animacionActiva) {
            animarRecorrido(indiceViajeSeleccionado);
        }
    });
}


/* ---------------------------------------------------------
   15. INICIAR LA PÁGINA
--------------------------------------------------------- */

function iniciarPaginaViajes() {
    animarContador();
    mostrarLista();
    mostrarPuntos();
    configurarBotonRecorrido();
}

iniciarPaginaViajes();
