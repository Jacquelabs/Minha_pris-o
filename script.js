
const envelope = document.getElementById("envelope");

const botao = document.getElementById("abrir");

botao.addEventListener("click", function () {

    envelope.classList.add("aberto");

    botao.textContent = "Lacre rompido";

    botao.disabled = true;

});


const envelope = document.getElementById("envelope");
const botao = document.getElementById("abrir");
const carta = document.getElementById("carta");

botao.addEventListener("click", function () {

    envelope.classList.add("aberto");

    botao.textContent = "Lacre rompido";

    botao.disable = true;

    setTimeout(function() {

         envelope.hidden = true;
        botao.hidden = true;

        carta.hidden = false;

        carta.scrollIntoView({
            behavior: "smooth"
        });

    }, 1800);

});