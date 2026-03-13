let itemLista = document.getElementById("itemLista")
let btnAdicionar = document.getElementById("btnAdicionar")
let listaTarefas = document.getElementById("listaTarefas")

btnAdicionar.addEventListener("click", ()=>{

    const itemText = itemLista.value

    if(itemText == ""){
        alert("insira uma tarefa")
    }

    if(itemText){
        const novoItem = document.createElement('li');
        novoItem.className = 'list-group-item'
        novoItem.textContent = itemText;
    
        listaTarefas.appendChild(novoItem);
        itemLista.value = "";
    }


})