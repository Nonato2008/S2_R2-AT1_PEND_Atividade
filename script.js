const inputTarefa = document.getElementById("inputTarefa")
const btnAdicionar = document.getElementById("btnAdicionar")
const listaTarefas = document.getElementById("listaTarefas")
const mensagem = document.getElementById("mensagem");



btnAdicionar.addEventListener("click", () => {

    const itemText = inputTarefa.value.trim();

    if (itemText === "") {


        mensagem.innerText = `Insira uma tarefa no campo!`;
        mensagem.className = 'text-danger fw-bold bg-danger-subtle p-4';
    }

    if (itemText) {

        const novoItem = document.createElement('li');
        novoItem.className = ' list-group-item d-flex justify-content-between align-items-center'

        const btnRemoverTarefa = document.createElement('button')
        btnRemoverTarefa.type = 'button';
        btnRemoverTarefa.className = 'btn btn-sm btn-danger';
        btnRemoverTarefa.textContent = 'REMOVER'

        const btnConcluido = document.createElement('input')
        btnConcluido.type = 'checkbox'
        btnConcluido.className = 'form-check-input me-2'

        const tarefaTexto = document.createElement('span');
        tarefaTexto.textContent = itemText

        btnConcluido.addEventListener('change', () => {
            if (btnConcluido.checked) {
                tarefaTexto.classList.add('completed');
            } else {
                tarefaTexto.classList.remove('completed')
            }
        })

        btnRemoverTarefa.addEventListener('click', () => {
        listaTarefas.removeChild(novoItem)
        })

        novoItem.appendChild(btnConcluido)
        novoItem.appendChild(tarefaTexto);
        novoItem.appendChild(btnRemoverTarefa);
        listaTarefas.appendChild(novoItem)

        inputTarefa.value = "";
        mensagem.innerText = `Tarefa adicionada!`;
        mensagem.className = 'text-success fw-bold bg-success-subtle p-4';
    }


})