# Lista de Tarefas

Aplicação de lista de tarefas (to-do list) desenvolvida como projeto de estudo, aplicando na prática os fundamentos de HTML, CSS e JavaScript.

## Sobre o projeto
Uma página única (single page) que permite adicionar, concluir e remover tarefas, com o estado gerenciado em JavaScript puro e persistido no `localStorage` do navegador — sem frameworks, bibliotecas ou dependências externas.

Mais do que uma lista de tarefas, este projeto é um registro prático de tudo que venho estudando nos últimos dias: manipulação do DOM, arrays, callbacks, eventos, formulários e um layout responsivo construído com mobile-first e flexbox.

### Funcionalidades
- Adição de novas tarefas via formulário;
- Marcação e desmarcação de tarefas como concluídas;
- Exclusão de tarefas individuais, com confirmação do usuário;
- Persistência das tarefas em `localStorage`, mantendo a lista após atualizar ou fechar a página;
- Validação de campo vazio, com feedback visual de erro;
- Exibição de mensagem quando a lista está vazia;
- Layout responsivo, adaptado para telas mobile e desktop.

## Tecnologias utilizadas
- HTML5
- CSS3
- JavaScript (ES6+)

## Estrutura do projeto
A organização do repositório está dividida da seguinte forma:

```text
To-do-List/
├── index.html
├── README.md
├── assets/
│   ├── script.js
│   └── style.css
└── docs/
    └── plan.md
```

- `index.html`: contém a estrutura principal da interface da aplicação;
- `assets/style.css`: armazena os estilos, responsividade e animações visuais;
- `assets/script.js`: reúne a lógica da aplicação, incluindo adição, conclusão, remoção e persistência das tarefas no `localStorage`;
- `docs/plan.md`: documento com o planejamento ou anotações do projeto.

## O que estudei e apliquei neste projeto

### HTML e CSS
- Estruturação semântica da página com `main`, `section`, `form`, `ul` e `li`;
- Abordagem **mobile-first**, pensando primeiro no layout para telas pequenas e depois ajustando para telas maiores;
- **Flexbox** para organizar o formulário, os cards e os itens da lista, tanto no eixo principal quanto no alinhamento entre eles;
- **Responsividade** com `media queries`, adaptando espaçamentos e a disposição do formulário conforme o tamanho da tela;
- Estados visuais de foco (`:focus`), hover (`:hover`) e o seletor `:has()` para estilizar um card conforme o conteúdo que ele possui;
- Uso de `@keyframes` para uma pequena animação de erro no campo de texto.

### JavaScript
- **Manipulação de conteúdo e atributos** do DOM: criação de elementos com `createElement`, inserção com `append`, alteração de texto com `textContent` e de atributos como `checked` e `type`;
- **Arrays**: armazenamento das tarefas em um array de objetos e uso dos métodos `push`, `forEach`, `find` e `filter` para adicionar, renderizar, localizar e remover itens;
- **Callbacks**: funções passadas como argumento para `addEventListener` e `forEach`, controlando o comportamento de cada tarefa e cada interação;
- **Criação e manipulação de eventos**: uso de `addEventListener` (em vez de eventos inline no HTML) para tratar `submit`, `click`, `change`, `input`, `invalid` e `animationend`;
- **Manipulação de formulários**: captura e validação da entrada do usuário, uso de `.trim()` para evitar textos em branco, mensagens de validação personalizadas com `setCustomValidity` e limpeza/foco automático do campo após o envio;
- **Manipulação de classes** com `classList.add` e `classList.remove` para alternar estilos (tarefa concluída, campo com erro, etc);
- **Persistência com `localStorage`**: uso de `getItem`/`setItem` para salvar e recuperar dados entre sessões, com `JSON.stringify`/`JSON.parse` para converter o array de tarefas em string e vice-versa, e tratamento do caso de não haver nada salvo (primeira visita) ou de dados corrompidos.

## Arquitetura do projeto
O projeto segue uma separação clara entre estrutura, estilo e comportamento:
- `index.html`: marcação semântica da página;
- `assets/style.css`: regras de estilo, responsividade e interações visuais;
- `assets/script.js`: gerenciamento do estado interno e manipulação do DOM.

### Organização do JavaScript
- Um array `tarefas` guarda o estado da lista em memória, sincronizado com o `localStorage`;
- Cada tarefa é um objeto com `id`, `texto` e `concluida`;
- Funções específicas para cada ação:
  - `renderizar()` atualiza a interface a partir do array de tarefas;
  - `adicionarTarefa()` cria uma nova tarefa;
  - `alternarTarefa()` alterna o estado de conclusão;
  - `excluirTarefa()` remove a tarefa selecionada, após confirmação do usuário;
  - `salvarTarefas()` grava o array atual no `localStorage` (via `JSON.stringify`), chamada sempre que `tarefas` muda;
  - `carregarTarefas()` lê o `localStorage` (via `JSON.parse`) ao abrir a página, tratando a ausência de dados salvos e conteúdo inválido sem gerar erro;
- Interações são tratadas com `addEventListener` em vez de eventos inline;
- Validação do formulário com `.trim()` evita entradas em branco;
- Um pequeno feedback visual (borda e animação) informa o usuário quando a tarefa não pode ser adicionada.

## Como visualizar
1. Clone ou baixe este repositório;
2. Abra a pasta do projeto no editor;
3. Abra `index.html` em qualquer navegador moderno.

> O projeto não depende de servidor, pois roda apenas no front-end.

## Melhorias futuras
- Filtro por status de tarefa (todas, concluídas, pendentes);
- Edição de tarefas existentes;
- Feedback visual de confirmação no próprio layout, sem `window.confirm`;
- Melhorias de acessibilidade, com `label`/`aria-label` explícitos para leitores de tela.

## Autor
*Desenvolvido por ***Luís Gustavo Carvalho Barbosa**
