let inputTarefa = document.getElementById("inputTarefa")
let btnAdicionar = document.getElementById("btnAdicionar")
let listaTarefas = document.getElementById("listaTarefas")
let mensagem = document.getElementById("mensagem");



btnAdicionar.addEventListener("click", () => {

    const itemText = inputTarefa.value

    if (itemText == "") {


        mensagem.innerText = `Insira uma tarefa no campo!`;
        mensagem.className = 'text-danger fw-bold bg-danger-subtle p-4';
    }

    if (itemText) {

        const novoItem = document.createElement('li');
        novoItem.className = ' list-group-item d-flex justify-content-between align-items-center'

        const tarefa = document.createElement('tarefa');
        tarefa.textContent = itemText;

        const btnRemoverTarefa = document.createElement('button')
        btnRemoverTarefa.type = 'button';
        btnRemoverTarefa.className = 'btn btn-sm btn-danger';
        btnRemoverTarefa.textContent = 'REMOVER'

        btnRemoverTarefa.addEventListener('click', () => {
            listaTarefas.removeChild(novoItem)

        })

        novoItem.appendChild(tarefa);
        novoItem.appendChild(btnRemoverTarefa);
        listaTarefas.appendChild(novoItem)

        inputTarefa.value = "";
        mensagem.innerText = `Tarefa adicionada!`;
        mensagem.className = 'text-success fw-bold bg-success-subtle p-4';
    }


})