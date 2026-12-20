
const simbolos = ["❄", "✦", "✧", "❅", "·"];

let ultimoTiempo = 0;

document.addEventListener("mousemove", function(event) {
    const ahora = Date.now();

    if (ahora - ultimoTiempo < 35) return;

    ultimoTiempo = ahora;

    const particula = document.createElement("span");

    particula.classList.add("particula-raton");

    particula.textContent =
        simbolos[Math.floor(Math.random() * simbolos.length)];

    particula.style.left = event.clientX + "px";
    particula.style.top = event.clientY + "px";

    particula.style.fontSize =
        (Math.random() * 12 + 9) + "px";

    particula.style.setProperty(
        "--mov-x",
        (Math.random() * 60 - 30) + "px"
    );

    particula.style.setProperty(
        "--mov-y",
        (Math.random() * -70 - 15) + "px"
    );

    particula.style.color =
        Math.random() > 0.65 ? "#c5a879" : "#ffffff";

    document.body.appendChild(particula);

    setTimeout(() => {
        particula.remove();
    }, 1200);
});
