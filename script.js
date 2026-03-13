let itemLista = document.getElementById("itemLista")
let btnAdicionarTarefa = document.getElementById("btnAdicionarTarefa")
let lista = document.getElementById("lista")

btnAdicionarTarefa.addEventListener("click", ()=>{

    const itemText = itemLista.value

    if(itemText == ""){
        alert("insira uma tarefa")
    }

    if(itemText){
        const novoItem = document.createElement('li');
        novoItem.className = 'list-group-item'
        novoItem.textContent = itemText;
    
        lista.appendChild(novoItem);
        itemLista.value = "";
    }


})