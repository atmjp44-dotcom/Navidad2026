
/* =========================================
   NAVIDAD 2026 - JP
   JavaScript principal
========================================= */

// Desplazamiento suave al pulsar los enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(enlace => {

    enlace.addEventListener("click", function (evento) {

        const destino = document.querySelector(
            this.getAttribute("href")
        );

        if (destino) {
            evento.preventDefault();

            destino.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});
