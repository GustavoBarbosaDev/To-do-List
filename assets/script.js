const formularioTarefa = document.getElementById('formulario-tarefa');
const entradaTarefa = document.getElementById('entrada-tarefa');
const listaTarefas = document.getElementById('lista-tarefas');
const mensagemVazia = document.getElementById('mensagem-vazia');

const CHAVE_ARMAZENAMENTO = 'lista-de-tarefas';

let tarefas = [];

function carregarTarefas() {
  const dadosSalvos = localStorage.getItem(CHAVE_ARMAZENAMENTO);

  if (!dadosSalvos) return [];

  try {
    return JSON.parse(dadosSalvos);
  } catch (erro) {
    console.error('Não foi possível ler as tarefas salvas:', erro);
    return [];
  }
}

function salvarTarefas() {
  localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(tarefas));
}

function renderizar() {
  listaTarefas.innerHTML = '';

  mensagemVazia.style.display = tarefas.length === 0 ? 'block' : 'none';

  tarefas.forEach((tarefa) => {
    const item = document.createElement('li');
    item.className = 'item-tarefa';

    const caixaSelecao = document.createElement('input');
    caixaSelecao.type = 'checkbox';
    caixaSelecao.className = 'caixa-selecao';
    caixaSelecao.checked = tarefa.concluida;
    caixaSelecao.addEventListener('change', () => alternarTarefa(tarefa.id));

    const texto = document.createElement('span');
    texto.className = 'texto-tarefa' + (tarefa.concluida ? ' concluida' : '');
    texto.textContent = tarefa.texto;

    const botaoExcluir = document.createElement('button');
    botaoExcluir.type = 'button';
    botaoExcluir.className = 'btn-excluir';
    botaoExcluir.textContent = '✕';
    botaoExcluir.addEventListener('click', () => excluirTarefa(tarefa.id));

    item.append(caixaSelecao, texto, botaoExcluir);
    listaTarefas.appendChild(item);
  });
}

function adicionarTarefa(texto) {
  tarefas.push({ id: Date.now(), texto, concluida: false });
  salvarTarefas(); 
  renderizar();
}

function alternarTarefa(id) {
  const tarefa = tarefas.find((t) => t.id === id);
  if (tarefa) tarefa.concluida = !tarefa.concluida;
  salvarTarefas();
  renderizar();
}

function excluirTarefa(id) {
  const confirmado = window.confirm('Tem certeza que deseja deletar esta tarefa?');
  if (!confirmado) return;

  tarefas = tarefas.filter((t) => t.id !== id);
  salvarTarefas();
  renderizar();
}

entradaTarefa.addEventListener('invalid', () => {
  entradaTarefa.setCustomValidity('Escreva uma tarefa antes de adicionar.');
});

entradaTarefa.addEventListener('input', () => {
  entradaTarefa.setCustomValidity('');
});

formularioTarefa.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const texto = entradaTarefa.value.trim();
  if (!texto) {
    entradaTarefa.classList.add('erro');
    entradaTarefa.focus();
    return;
  }

  adicionarTarefa(texto);
  entradaTarefa.value = '';
  entradaTarefa.focus();
});

entradaTarefa.addEventListener('animationend', () => {
  entradaTarefa.classList.remove('erro');
});

tarefas = carregarTarefas();

renderizar();
