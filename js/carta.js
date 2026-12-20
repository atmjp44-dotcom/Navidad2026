
const sobre = document.getElementById("sobre");
const botonAbrir = document.getElementById("abrirCarta");
const instrucciones = document.getElementById("instrucciones");

const textoCarta = document.getElementById("textoCarta");
const firma = document.getElementById("firma");
const mensajeFinal = document.getElementById("mensajeFinal");

/* TEXTO ORIGINAL DE LA CARTA */

const mensaje = `Querido Papa Noel,

Soy JP este año te escribo para decirte que gracias por traerme el año pasado lo que quería, me gustaría repetir regalos este año, ya sabes que mis padres me sigan apoyando y queriendo como siempre y así el año que viene poder pedirte lo mismo otra vez.

Ya que estamos me gustaría que les dijeras unas palabras de mi parte:

Papa y Mama, muchas gracias por hacer sobre todo este año que pudiera cumplir mis sueños de hacer el ranking de la AJP y poder competir tantísimo, también os quería dar las gracias porque sois los únicos que siempre están ahí en los días buenos y en los malos apoyándome gane o pierda gracias a vosotros las derrotas se llevan como victorias y sois los únicos con los que quiero celebrar las victorias. Yo se que no os lo digo mucho por no decir nunca pero os quiero muchismo aunque no lo diga y a veces no lo demuestre pero gracias a vosotros soy quien soy, y también gracias a vosotros al final de tanto tiempo conseguí creer en mi para poder ganar y seguir cuando las cosas no salían. Al final lo mejor de competir es ver el video que grabáis escuchando como me animáis ( y también como mama sufre por los pies jajaja ) o incluso cuando la cámara enfoca a la grada y se os ve, e visto mas veces vuestras reacciones de cada pelea que las peleas en si. Se que no podemos elegir donde nacemos ni la familia que nos toca, pero si volviera a nacer os volvería a elegir como Papa y Mama. Espero que os haya gustado la web. Muchísimas gracias por todo el apoyo que me dais siempre y por hacer inolvidable este año, os quiero un montón.

OSSSSAAAAA`;

/* APERTURA Y ESCRITURA */

let iniciado = false;

botonAbrir.addEventListener("click", function () {

    if (iniciado) return;

    iniciado = true;
    botonAbrir.disabled = true;

    sobre.classList.add("abierto");

    instrucciones.querySelector("p").textContent =
        "Preparando una sorpresa para vosotros...";

    botonAbrir.style.display = "none";

    // Esperamos a que se abra el sobre

    setTimeout(() => {

        let posicion = 0;

        // Velocidad de escritura

        const velocidad = 20;

        function escribir() {

            if (posicion < mensaje.length) {

                textoCarta.textContent += mensaje.charAt(posicion);

                posicion++;

                setTimeout(escribir, velocidad);

            } else {

                // Aparece la firma al terminar

                firma.style.opacity = "1";

                mensajeFinal.style.display = "block";

                instrucciones.querySelector("p").textContent =
                    "❤️";
            }
        }

        escribir();

    }, 1700);

});
