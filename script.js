let inputTarefa = document.getElementById("inputTarefa")
let btnAdicionar = document.getElementById("btnAdicionar")
let listaTarefas = document.getElementById("listaTarefas")
let mensagem = document.getElementById("mensagem");



btnAdicionar.addEventListener("click", ()=>{

    const itemText = inputTarefa.value

    if(itemText == ""){


        mensagem.innerText = `Insira uma tarefa no campo!`;
        mensagem.className = 'text-danger fw-bold bg-danger-subtle p-4';
    }

    if(itemText){

        mensagem.innerText = `Tarefa adicionada!`;
        mensagem.className = 'text-success fw-bold bg-success-subtle p-4';

        const novoItem = document.createElement('li');
        novoItem.className = 'list-group-item'
        novoItem.textContent = itemText;
    
        listaTarefas.appendChild(novoItem);
        inputTarefa.value = "";
    }


})