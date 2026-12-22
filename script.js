
const envelope = document.getElementById("envelope");
const botao = document.getElementById("abrir");
const carta = document.getElementById("carta");

botao.addEventListener("click", function () {

    envelope.classList.add("aberto");

    botao.textContent = "Lacre rompido";

    botao.disabled = true;

    setTimeout(function () {

        envelope.hidden = true;
        botao.hidden = true;
        carta.hidden = false;

        carta.scrollIntoView({
            behavior: "smooth"
        });

    }, 1800);

});


const continuar = document.getElementById("continuar");
const cenaFinal = document.getElementById("final");

continuar.addEventListener("click", function () {

    cenaFinal.hidden = false;

    document.body.style.overflow = "hidden";

});


/* Gerador de pétalas */

for (let i = 0; i < 20; i++) {

    const petala = document.createElement("div");

    petala.classList.add("petala");

    petala.style.left = Math.random() * 100 + "%";

    petala.style.animationDuration =
        (Math.random() * 7 + 6) + "s";

    petala.style.animationDelay =
        Math.random() * 10 + "s";

    cenaFinal.appendChild(petala);

}

/* Trilha sonora */

const trilha = document.getElementById("trilha-sonora");
const player = document.getElementById("player");

botao.addEventListener("click", function () {

    trilha.hidden = false;

    player.src =
        "https://www.youtube.com/embed/Q048jwH-Euc?autoplay=1&loop=1&playlist=Q048jwH-Euc";

});
