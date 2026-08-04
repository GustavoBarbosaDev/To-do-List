# Projeto: To-do list simples com HTML, CSS e JavaScript

Este projeto é de tela única, onde na parte superior terá um campo de texto para adicionar uma tarefa nova e um botão de envio.

Ao enviar a tarefa, ela será adicionada ao final de uma lista exibida logo abaixo desse campo de texto.

As tarefas são armazenadas em um array dentro do próprio JavaScript e persistidas no `localStorage` do navegador, sem uso de backend — os dados continuam disponíveis mesmo após atualizar ou fechar a página.

Cada tarefa precisa ter:
- id único (ex: gerado via `Date.now()` ou contador incremental), usado para localizar a tarefa nas ações de marcar/desmarcar e deletar
- texto descritivo
- boolean de confirmação

Ações possíveis para cada tarefa:
- Marcar/Desmarcar como concluída (deixa o texto riscado via classe CSS)
- Deletar tarefa, removendo-a da lista
- Adicionar nova tarefa a partir do campo de texto na parte superior da tela, que será sempre adicionada com o boolean de confirmação em `false`

Regras de validação e interação do campo de texto:
- Texto vazio ou composto apenas por espaços não deve gerar uma nova tarefa (usar `.trim()` antes de validar)
- Pressionar Enter com o campo focado também deve adicionar a tarefa, com o mesmo comportamento do botão
- Após adicionar a tarefa, o campo de texto deve ser limpo e receber foco novamente
- Exibir feedback visual de erro quando o envio for inválido

Persistência de dados:
- O array `tarefas` é salvo no `localStorage` (via `JSON.stringify`) toda vez que uma tarefa é adicionada, marcada/desmarcada ou excluída
- Ao abrir a página, o `localStorage` é lido (via `JSON.parse`) e usado para preencher o array `tarefas` antes da primeira renderização
- Caso não haja nada salvo (primeira visita) ou o conteúdo salvo esteja inválido, a lista inicia vazia sem gerar erro

Estado vazio:
- Quando não houver nenhuma tarefa na lista, exibir uma mensagem simples (ex: "Nenhuma tarefa adicionada") no lugar da lista

HTML:
- Usar estrutura semântica com `main`, `section`, `form`, `ul` e `li`
- Selecionar elementos com `getElementById` no início do `script.js`
- Evitar adicionar eventos diretamente no HTML; usar `addEventListener`
- Incluir um `label` visível ou `aria-label` para o input quando possível, melhorando a acessibilidade

CSS:
- Fundo do projeto será branco
- Tanto o campo quanto a lista ficarão em cards separados, com fundo cinza claro, borda arredondada e uma leve separação entre os cards
- Layout responsivo, com os cards ocupando a largura total em telas pequenas (mobile)
- Usar `flex` para o formulário e a lista
- Cuidar para que a página possa rolar quando a lista crescer muito, sem forçar `overflow: hidden` no body
- Botão azul principal: `#2563eb`
- Texto de tarefas concluídas: cinza, com `text-decoration: line-through`
- Incluir estados visuais de foco e hover

JavaScript:
- Trabalhar sempre com `const` e `let` corretamente
- Usar um array local para armazenar o estado das tarefas
- Crie funções claras e reutilizáveis como `renderizar`, `adicionarTarefa`, `alternarTarefa`, `excluirTarefa`, `salvarTarefas` e `carregarTarefas`
- Usar `textContent` para inserir texto seguro no DOM
- Manipular classes com `classList.add`, `classList.remove` e `classList.toggle`
- Usar métodos de array: `forEach`, `find`, `filter`, `push`
- Usar callbacks de evento para `submit`, `click`, `change`, `input`, `invalid` e `animationend`
- Mostrar validação personalizada com `setCustomValidity`
- Usar `localStorage.getItem`/`setItem` com `JSON.stringify`/`JSON.parse` para persistir e recuperar o array de tarefas entre sessões

Melhorias futuras:
- Adicionar filtros de exibição (todas, pendentes, concluídas)
- Permitir edição de tarefas existentes
- Incluir um modal ou aviso customizado em vez de `window.confirm`
- Adicionar comentário de acessibilidade para leitores de tela
- Usar template strings em mensagens e, se quiser, ao montar HTML dinâmico
