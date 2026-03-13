let textoAlterar = document.getElementById("textoAlterar");
let btnAlterar = document.getElementById("btnAlterar");
let btnReset = document.getElementById("btnReset")

btnAlterar.addEventListener("click", () => {

    textoAlterar.textContent = "MELHOR AGORA?";

})

btnReset.addEventListener("click", () => {

    textoAlterar.textContent = "Não gostou deste texto?";

})