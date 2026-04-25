# Projeto React para praticar fundamentos — TaskFlow Fundamentos

## 1. Visão geral do projeto

### Nome
**TaskFlow Fundamentos**

### Ideia
Uma aplicação de tarefas pessoais onde o usuário pode:

- criar tarefas
- listar tarefas
- marcar como concluídas
- filtrar tarefas
- editar tarefas
- remover tarefas
- visualizar estatísticas simples

Esse tipo de projeto é bom porque força o uso dos principais fundamentos de React:

- componentes
- props
- state
- eventos
- renderização condicional
- renderização de listas
- formulários controlados
- lifting state up
- composição de componentes
- efeitos com `useEffect`
- persistência local com `localStorage`

---

## 2. Escopo de produto

### Objetivo do produto
Permitir que o usuário organize tarefas do dia a dia de forma rápida, com interface simples e responsiva.

### Problema que resolve
Muita gente anota tarefas de forma solta e perde controle do que está pendente, concluído ou prioritário.

### Público-alvo
- estudantes
- desenvolvedores iniciantes
- qualquer pessoa que queira organizar tarefas simples

### Proposta de valor
Uma interface direta para gerenciar tarefas sem complexidade desnecessária.

---

## 3. Funcionalidades do MVP

Essas são as funcionalidades que devem entrar primeiro:

1. **Adicionar tarefa**
2. **Listar tarefas**
3. **Marcar tarefa como concluída**
4. **Remover tarefa**
5. **Filtrar tarefas**
   - todas
   - pendentes
   - concluídas
6. **Editar título da tarefa**
7. **Persistir dados no `localStorage`**
8. **Exibir contador**
   - total
   - concluídas
   - pendentes

---

## 4. Funcionalidades pós-MVP

Essas entram depois para evoluir o aprendizado:

1. prioridade da tarefa
2. categoria
3. busca por texto
4. ordenação
5. data de criação
6. deadline
7. tema dark/light
8. reutilização de hooks customizados
9. contexto global com Context API
10. testes unitários

---

## 5. Regras de negócio

- o título da tarefa é obrigatório
- não pode criar tarefa com texto vazio
- ao concluir uma tarefa, o status deve mudar visualmente
- filtros devem atualizar a lista sem recarregar a página
- os dados devem continuar salvos ao fechar e abrir o navegador
- ao editar, o novo título também não pode ser vazio

---

## 6. Escopo técnico de aprendizado

Esse é o ponto central do projeto. Cada funcionalidade existe para treinar fundamentos.

### Fundamentos que o projeto deve cobrir

#### Base
- JSX
- componentes funcionais
- props
- `useState`
- eventos (`onClick`, `onChange`, `onSubmit`)
- renderização condicional
- renderização com `map`
- `key` em listas

#### Intermediário
- lifting state up
- formulários controlados
- composição de componentes
- separação de responsabilidades
- `useEffect`
- persistência com `localStorage`

#### Evolução
- custom hooks
- Context API
- organização escalável de pastas
- reutilização de lógica

---

## 7. Histórias do produto

Vou manter as histórias no formato:

**Como [tipo de usuário], quero [objetivo], para [benefício].**

### Épico 1 — Gerenciamento de tarefas

#### História 1
**Como usuário, quero adicionar uma nova tarefa, para registrar algo que preciso fazer.**

**Critérios de aceitação**
- deve existir um campo de texto
- deve existir um botão de adicionar
- ao enviar, a tarefa aparece na lista
- não deve permitir tarefa vazia

#### História 2
**Como usuário, quero visualizar minhas tarefas em uma lista, para acompanhar o que preciso fazer.**

**Critérios de aceitação**
- a lista deve exibir todas as tarefas cadastradas
- cada tarefa deve mostrar seu título
- se não houver tarefas, deve aparecer mensagem de lista vazia

#### História 3
**Como usuário, quero marcar uma tarefa como concluída, para saber o que já finalizei.**

**Critérios de aceitação**
- cada tarefa deve ter uma ação de concluir
- ao concluir, o item deve mudar visualmente
- a tarefa continua aparecendo na lista

#### História 4
**Como usuário, quero remover uma tarefa, para excluir itens que não preciso mais.**

**Critérios de aceitação**
- cada tarefa deve ter botão de remoção
- ao remover, a tarefa some da lista imediatamente

#### História 5
**Como usuário, quero editar uma tarefa, para corrigir ou atualizar sua descrição.**

**Critérios de aceitação**
- cada tarefa deve ter ação de editar
- o sistema deve permitir salvar o novo texto
- não deve permitir salvar texto vazio

### Épico 2 — Organização e visualização

#### História 6
**Como usuário, quero filtrar minhas tarefas por status, para focar apenas no que me interessa.**

**Critérios de aceitação**
- deve existir filtro “Todas”
- deve existir filtro “Pendentes”
- deve existir filtro “Concluídas”
- a lista deve reagir ao filtro selecionado

#### História 7
**Como usuário, quero ver estatísticas das tarefas, para entender meu progresso.**

**Critérios de aceitação**
- exibir quantidade total
- exibir quantidade concluída
- exibir quantidade pendente

### Épico 3 — Persistência

#### História 8
**Como usuário, quero que minhas tarefas continuem salvas ao voltar para a aplicação, para não perder meus dados.**

**Critérios de aceitação**
- ao recarregar a página, as tarefas devem continuar disponíveis
- os dados devem ser salvos localmente no navegador

### Épico 4 — Experiência de uso

#### História 9 
**Como usuário, quero veruma mensagem quando não houver tarefas, para entender o estado atual da aplicação.**

**Critérios de aceitação**
- se a lista estiver vazia, exibir mensagem amigável
- a mensagem deve desaparecer quando houver tarefas

#### História 10
**Como usuário, quero receber feedback visual ao interagir com a interface, para entender o que aconteceu.**

**Critérios de aceitação**
- botões devem ter estados visuais claros
- tarefa concluída deve ter estilo diferente
- campo inválido deve indicar erro de preenchimento

---

## 8. Ordem ideal de implementação

Essa sequência foi pensada para aprendizado progressivo.

### Fase 1 — Fundamentos puros
1. criar layout base
2. criar componente de formulário
3. criar estado de tarefas com `useState`
4. adicionar tarefa
5. renderizar lista com `map`
6. remover tarefa

### Fase 2 — Interação
7. concluir tarefa
8. renderização condicional de lista vazia
9. filtros
10. contador

### Fase 3 — Evolução
11. editar tarefa
12. `useEffect` com `localStorage`
13. refatoração de componentes
14. extração de lógica para hook customizado

---

## 9. Estrutura de pastas do projeto

```bash
taskflow-fundamentos/
├── public/
├── src/
│   ├── assets/
│   │   └── icons/
│   ├── components/
│   │   ├── TaskForm/
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskForm.css
│   │   ├── TaskList/
│   │   │   ├── TaskList.jsx
│   │   │   └── TaskList.css
│   │   ├── TaskItem/
│   │   │   ├── TaskItem.jsx
│   │   │   └── TaskItem.css
│   │   ├── FilterBar/
│   │   │   ├── FilterBar.jsx
│   │   │   └── FilterBar.css
│   │   ├── TaskStats/
│   │   │   ├── TaskStats.jsx
│   │   │   └── TaskStats.css
│   │   └── EmptyState/
│   │       ├── EmptyState.jsx
│   │       └── EmptyState.css
│   ├── hooks/
│   │   └── useTasks.js
│   ├── utils/
│   │   ├── storage.js
│   │   └── taskHelpers.js
│   ├── styles/
│   │   ├── globals.css
│   │   └── variables.css
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js
```

---

## 10. Papel de cada pasta

### `components/`
Aqui ficam os componentes visuais reutilizáveis.

#### `TaskForm`
Responsável por:
- capturar texto da nova tarefa
- controlar input
- disparar submit

#### `TaskList`
Responsável por:
- receber lista de tarefas via props
- renderizar vários `TaskItem`

#### `TaskItem`
Responsável por:
- mostrar uma tarefa
- botão de concluir
- botão de editar
- botão de remover

#### `FilterBar`
Responsável por:
- selecionar filtro atual

#### `TaskStats`
Responsável por:
- exibir total, pendentes e concluídas

#### `EmptyState`
Responsável por:
- mostrar mensagem quando não há tarefas

### `hooks/`
Aqui entra lógica reutilizável.

#### `useTasks.js`
Pode centralizar:
- estado das tarefas
- adicionar
- remover
- editar
- concluir
- salvar no `localStorage`

No começo, essa lógica pode ficar no `App.jsx` e depois ser movida para o hook. Isso ajuda a entender React antes de abstrair demais.

### `utils/`
Funções auxiliares.

#### `storage.js`
- salvar tarefas no `localStorage`
- recuperar tarefas do `localStorage`

#### `taskHelpers.js`
- filtrar tarefas
- calcular estatísticas
- validar texto

### `styles/`
- estilos globais
- variáveis CSS
- reset básico

---

## 11. Estrutura de componentes

### Hierarquia inicial

```text
App
├── TaskForm
├── FilterBar
├── TaskStats
└── TaskList
    └── TaskItem
```

Essa árvore é ótima para aprender **props** e **lifting state up**.

---

## 12. Estado inicial sugerido

Exemplo de estrutura de tarefa:

```js
{
  id: 1,
  title: "Estudar React",
  completed: false
}
```

Se quiser evoluir depois:

```js
{
  id: 1,
  title: "Estudar React",
  completed: false,
  priority: "high",
  category: "Estudos",
  createdAt: "2026-04-22T10:00:00"
}
```

Mas para fundamentos, o ideal é começar com o modelo menor.

---

## 13. Responsabilidade do `App.jsx`

No começo, o `App.jsx` deve controlar o estado principal.

Exemplo conceitual do que ele gerencia:
- `tasks`
- `filter`
- funções:
  - `addTask`
  - `removeTask`
  - `toggleTask`
  - `editTask`

Isso é importante porque ensina um conceito central do React:

> O estado deve viver no componente mais próximo que precisa controlar e distribuir aquele dado.

Em termos práticos:
- `TaskForm` não deve ser dono da lista inteira
- `TaskItem` não deve alterar tudo sozinho
- `App` concentra o estado e passa comportamento por props

---

## 14. Backlog priorizado

### Prioridade alta
- adicionar tarefa
- listar tarefas
- concluir tarefa
- remover tarefa
- lista vazia

### Prioridade média
- filtros
- estatísticas
- editar tarefa
- persistência local

### Prioridade baixa
- busca
- tema escuro
- categorias
- ordenação
- animações

---

## 15. Definição de pronto

Uma história só está pronta quando:
- funciona visualmente
- não quebra com input vazio
- o código está organizado
- o componente tem responsabilidade clara
- você consegue explicar por que aquele estado está naquele componente

Esse último ponto é crucial. Se você não consegue explicar por que o `state` está ali, provavelmente a arquitetura ainda não está boa.

---

## 16. Riscos de aprendizado

### Risco 1 — Colocar lógica demais em um componente só
Exemplo: fazer tudo dentro de `App.jsx`.

**Problema:** aprende pouco sobre composição.  
**Correção:** mover interface para componentes menores.

### Risco 2 — Componentizar cedo demais
Exemplo: criar 20 componentes para algo pequeno.

**Problema:** complexidade artificial.  
**Correção:** começar simples e extrair quando houver repetição ou responsabilidade clara.

### Risco 3 — Ir direto para Context API
**Problema:** você pula o aprendizado de props e lifting state up.  
**Correção:** primeiro dominar fluxo de dados por props.

### Risco 4 — Copiar arquitetura “profissional” grande demais
**Problema:** você aprende pasta, não React.  
**Correção:** usar estrutura pequena e evolutiva.

---

## 17. Versão resumida do escopo

### Produto
App de tarefas pessoais simples.

### Objetivo
Dominar fundamentos de React.

### Funcionalidades principais
- criar
- listar
- concluir
- editar
- remover
- filtrar
- persistir localmente
- mostrar estatísticas

### Fundamentos praticados
- JSX
- componentes
- props
- state
- eventos
- listas
- condicional
- formulários
- `useEffect`
- `localStorage`

---

## 18. Recomendação estratégica

Para realmente dominar React, não basta “fazer funcionar”.  
Você precisa construir esse projeto em etapas didáticas:

1. primeiro tudo no `App`
2. depois quebrar em componentes
3. depois organizar responsabilidades
4. depois extrair hook customizado
5. por último pensar em refinamento visual

Essa ordem é melhor do que começar pelo visual ou por uma arquitetura grande demais.
