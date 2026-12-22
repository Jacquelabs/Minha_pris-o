
const envelope = document.getElementById("envelope");

const botao = document.getElementById("abrir");

botao.addEventListener("click", function () {

    envelope.classList.add("aberto");

    botao.textContent = "Lacre rompido";

    botao.disabled = true;

});
