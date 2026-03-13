let nomeCliente = document.getElementById("nomeCliente");
let btnCadastrar = document.getElementById("btnCadastrar");


btnCadastrar.addEventListener("click", () => {

    if(nomeCliente.value == ""){
        alert("Insira um texto válido")
    }

    if(nomeCliente.value){

        alert(`Olá  ${nomeCliente.value}`);
    }

})