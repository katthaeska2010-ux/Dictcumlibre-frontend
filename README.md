


## paleta de cores

# cores principais 

| Cor | HEX | Token | Uso |
|---|---|---|---|
| Marrom| `#9C7643` | `primary` | Ações principais e elementos de destaque |
| Marrom Escuro| `##62371A` | `primary-dark` | Hover, foco e estados pressionados |
| Marrom claro| `#A3724C` | `secondary` | Ações secundárias e elementos de apoio |
| Marrom escuro | `##AA7441` | `secondary-dark` | Hover e estados ativos |


## 2. Cores Neutras


| Cor | HEX | Token | Uso |
|---|---|---|---|
|Laranja claro | `#FBEFE4` | `background` | Fundo principal da aplicação |
| Branco| `#FBF8F4` | `surface` | Cards, painéis e áreas de conteúdo |
| Laranja claro | `##FBEFE4` | `surface-raised` | Modais, dropdowns e elementos elevados |
| Marrom | `#562905` | `on-surface` | Títulos e textos principais |
| Marrom médio | `#85664E` | `on-surface-muted` | Descrições e informações secundárias |
|Marrom claro| `#C2B1A7` | `outline` | Bordas e divisores |

## 3. Cores de Estado


| Estado | HEX | Token | Uso |
|---|---|---|---|
| Verde oliva escuro  | `#6F7454` | `success` | Operações realizadas com sucesso |
| Laranja-claro | `#E5C18F` | `warning` | Alertas e situações que exigem atenção |
| Vermelho| `#D7664A` | `danger` | Erros e ações destrutivas |
| Verde oliva | `#848E6C` | `accent` | Informações ou elementos de destaque |

# Cores semânticas
- text-heading: var(--on-surface);
- text-body: var(--on-surface);
- text-muted: var(--on-surface-muted);
- text-inverse: var(--surface-raised);
- text-link:var(--primary-pressed);
- text-link-hover:var(var(--primary));
- surface-page:var(--background);
- surface-card:var(var(--surface));
- surface-sunken:var(--background);
- border-subtle:var(--outline);
- border-default: var(--outline);
- accent-primary: var(var(--primary)):
- accent-primary-hover:var(--primary-pressed);
- accent-secondary:var(--accent-primary);
- focus-ring:var(--);



## fontes utilizadas
- Playfair Display
- Inter
- playfair-display

# Breakpoint (tamanhos de tela)
- breakpoint-tablet: 768px;
- breakpoint-desktop: 1024px;

# effects (efeitos)
- radius-clay-sm: 16px;
- radius-clay-md: 24px;
- radius-clay-lg: 32px;
- radius-clay-full: 999px;

- radius-sm: var(--radius-clay-sm);
- radius-md: var(--radius-clay-md);
- radius-lg: var(--radius-clay-lg);
- radius-pill: var(--radius-clay-full);

- shadow-clay-sm: -4px -4px -8px rgba(225,225,225, 0.7), 4px 4px 8px rgba(174,141,112, 0.25);
- shadow-clay-md: -8px -8px -16px rgba(225,225,225, 0.7) , 8px 8px 16px rgba(174,141,112, 0.25);
- shadow-clay-lg:-12px -12px -32px rgba(225,225,225, 0.7) , 12px 12px 32px rgba(174,141,112, 0.25);
    
- shadow-sm: var(--shadow-clay-sm);
- shadow-md: var(--shadow-clay-md);
- shadow-lg: var(--shadow-clay-lg);

- ease-standard : cubic-bezier(0.4,0,0.2,1);
- ease-out: cubic-bezier(0,0,0.2,1);
- duration-fast: 1250ms;
- duration-base: 200ms;
- duration-slow: 300ms;

* {box-sizing: border-box;}
body{ background: var(--surface-page);
color: var(--text-link);
font-family: var(--font-body);
margin: 0;
}

a {
color: var(--text-link-hover);
text-decoration: none;
font-weight: var(--weight-semibold);
}

a:hover {color: var(--text-link-hover);}

# Scrollbar
* {
    scrollbar-width: thin;
    scrollbar-color: var(--on-surface-muted) transparent;
}

* ::-webkit-scrollbar{
    width: var(--space-2);
    height: var(--space-2);
}

* ::-webkit-scrollbar-track{
    background: var(--on-surface-muted);
    border-radius: var(--radius-pill);
}

* ::-webkit-scrollbar-thumb:hover{
    background: var(--on-surface);
}

# Spacing (espaço)
- space-1: 4px;
- space-2: 8px;
- space-3: 12px;
- space-4: 16px;
- space-5: 20px;
- space-6: 24px;
- space-7: 28px;
- space-8: 32px;
- space-10: 40px;
- space-12: 48px;
- space-16: 64px;
- space-20: 80px;
- container-max: 1200px;
- container-narrow: 600px;


# typography


# index.css (importações)
- @import './tokens/breakpoint.css';
- @import './tokens/colors.css';
- @import './tokens/effects.css';
- @import './tokens/scrollbar.css';
- @import './tokens/spacing.css';
- @import './tokens/typography.css';


# public layoute



# Sistema Completo Todo-list
## Sumário

1. [Tecnologias](#tecnologias)
2. [Como rodar](#como-rodar)
3. [Acesso de demonstração](#acesso-de-demonstração)
4. [Estrutura de pastas](#estrutura-de-pastas)
5. [Mapa de rotas](#mapa-de-rotas)
6. [Páginas](#páginas)
7. [Componentes](#componentes)
8. [Autenticação (Context API)](#autenticação-context-api)
9. [Serviços (API simulada)](#serviços-api-simulada)
10. [Hooks](#hooks)
11. [Utilitários](#utilitários)
12. [Estilização](#estilização)
13. [Conceitos praticados](#conceitos-praticados)
14. [Limitações conhecidas](#limitações-conhecidas)

---

## Tecnologias

| Tecnologia | Uso |
|---|---|
| React + Vite | Base da aplicação |
| react-router-dom | Roteamento, rotas protegidas e layouts aninhados |
| react-hook-form | Gerenciamento de formulários |
| zod + @hookform/resolvers | Validação dos formulários por schema.(esquema: é a estrutura lógica que define como os dados são organizados, armazenados e relacionados) |
| lucide-react | Ícones |
| CSS Modules | Estilização isolada por componente/página |
| Context API | Sessão de autenticação |
| localStorage | Persistência simulada (banco de dados "mock") |

## Como rodar

```bash
# instalar dependências
npm install

# caso alguma dependência esteja faltando
npm install react-router-dom react-hook-form zod @hookform/resolvers lucide-react 
(instala dependências (bibliotecas externas) que adicionam funcionalidades prontas ao seu código.
)

# iniciar em modo de desenvolvimento
npm run dev
```

## Acesso de demonstração

Existe um usuário semeado automaticamente no primeiro acesso:

| Campo | Valor |
|---|---|
| E-mail | `demo@todolist.com` |
| Senha | `demo123` |

Você também pode criar uma conta nova em `/cadastro`.

---

## Estrutura de pastas

```
src/
├── components/          # Componentes reutilizáveis
│   ├── AuthenticatedLayout.jsx
│   ├── Badge.jsx
│   ├── Button.jsx
│   ├── CadastroForm.jsx
│   ├── Card.jsx
│   ├── EmptyState.jsx
│   ├── Input.jsx
│   ├── LandingBenefits.jsx
│   ├── LandingCTA.jsx
│   ├── LandingFooter.jsx
│   ├── LoginForm.jsx
│   ├── Modal.jsx
│   ├── PageStateBoundary.jsx
│   ├── PriorityBadge.jsx
│   ├── RecuperarSenhaForm.jsx
│   ├── Select.jsx
│   ├── Sidebar.jsx
│   ├── StatCard.jsx
│   ├── TaskCard.jsx
│   ├── TaskFilters.jsx
│   ├── TaskForm.jsx
│   ├── TaskList.jsx
│   └── TermosDeUsoModal.jsx
├── context/
│   ├── AuthContext.jsx  # AuthProvider + useAuth
│   └── authStorage.js   # Persistência do id da sessão
├── hooks/
│   ├── useAsync.js
│   ├── useAtualizarTask.js
│   ├── useCriarTask.js
│   ├── useExcluirTask.js
│   └── useTasks.js
├── pages/
│   ├── AnalyticsPage.jsx
│   ├── CadastroPage.jsx
│   ├── DashboardPage.jsx
│   ├── LandingPage.jsx
│   ├── LoginPage.jsx
│   ├── NotFoundPage.jsx
│   ├── RecuperarSenhaPage.jsx
│   ├── Sobre.jsx
│   └── TasksPage.jsx
├── routes/
│   ├── guards/
│   │   └── RequireAuth.jsx
│   ├── AppRoutes.jsx
│   └── routeConfig.jsx
├── services/
│   ├── mockStorage.js
│   ├── taskService.js
│   └── usuarioService.js
├── styles/
│   ├── components/      # *.module.css dos componentes
│   └── pages/           # *.module.css das páginas
├── utils/
│   └── tasks.js
└── App.jsx
```

---

## Mapa de rotas

As rotas ficam centralizadas em `src/routes/routeConfig.jsx`, divididas em dois grupos.

### Rotas públicas (`PublicLayout`)

| Caminho | Página | Descrição |
|---|---|---|
| `/` | `LandingPage` | Página inicial |
| `/login` | `LoginPage` | Entrar na conta |
| `/cadastro` | `CadastroPage` | Criar conta |
| `/recuperar-senha` | `RecuperarSenhaPage` | Solicitar recuperação de senha |
| `/sobre` | `Sobre` | Informações sobre o projeto |
| `*` | `NotFoundPage` | Página 404 |

### Rotas privadas (`RequireAuth` → `AuthenticatedLayout`)

| Caminho | Página | Descrição |
|---|---|---|
| `/dashboard` | `DashboardPage` | Resumo das tarefas |
| `/tasks` | `TasksPage` | Criar, listar, filtrar, editar e excluir tarefas |
| `/analytics` | `AnalyticsPage` | Estatísticas de produtividade |

Estrutura resumida:

```jsx
const routeConfig = [
  {
    element: <PublicLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [ /* rotas públicas + '*' */ ],
  },
  {
    element: <RequireAuth />,               // guard: exige login
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        element: <AuthenticatedLayout />,   // sidebar + <Outlet />
        children: [ /* dashboard, tasks, analytics */ ],
      },
    ],
  },
]
```

### Guard: `RequireAuth`

Componente de rota protegida (`src/routes/guards/RequireAuth.jsx`). Lê `autenticado` e `carregando` do `useAuth()`:

- **`carregando`**: retorna `null` (aguarda a sessão ser restaurada, evitando redirecionar por engano no refresh(é uma atualização ou recarga de uma parte de um sistema ou aplicativo)).
- **não autenticado**: redireciona para `/login` com `replace`.
- **autenticado**: renderiza o `<Outlet />`.

---

## Páginas

Todas ficam em `src/pages/`, com estilos em `src/styles/pages/`.

### `LandingPage`
Página inicial pública. É composta por seções de apresentação, incluindo os componentes `LandingBenefits`, `LandingCTA` e `LandingFooter`.

### `Sobre`
Apresenta o projeto. Contém:
- Cabeçalho com título e subtítulo.
- Um `Card` com a descrição da aplicação.
- Uma grade de **conceitos** (Componentização, Hooks, Roteamento, Autenticação, Tarefas e Analytics) gerada a partir do array `CONCEITOS`, cada um com ícone (`lucide-react`), título e descrição.
- Bloco de créditos com o nome do desenvolvedor.

A grade tem 1 coluna no mobile e 2 colunas a partir de 768px.

### `LoginPage`
Página simples que centraliza o componente `LoginForm` na tela.

### `CadastroPage`
Página simples que centraliza o componente `CadastroForm` na tela.

### `RecuperarSenhaPage`
Página simples que centraliza o componente `RecuperarSenhaForm` na tela.

### `NotFoundPage`
Página 404 exibida para qualquer rota inexistente (`path: '*'`). Mostra o código **404**, o título "Página não encontrada", uma descrição e um link estilizado como botão para voltar ao início (reutiliza as classes do `Button.module.css`).

### `DashboardPage` (privada)
Painel inicial após o login.

- Saudação com o **primeiro nome** do usuário (`usuario.nome.split(' ')[0]`).
- Quatro `StatCard`s: **Total**, **Pendentes**, **Concluídas** e **Atrasadas**.
- Card **Próximas tarefas**: até `MAX_PROXIMAS = 5` tarefas pendentes, ordenadas pelo prazo mais próximo (tarefas sem prazo vão para o fim). Cada item mostra `PriorityBadge`, título e prazo; prazos vencidos aparecem em destaque com ícone de alerta.
- Link **Ver todas** para `/tasks`.
- Estados vazios:
  - Sem nenhuma tarefa → "Você ainda não tem tarefas" com botão **Criar tarefa** (navega para `/tasks`).
  - Tarefas existem, mas nenhuma pendente → "Tudo em dia!".
- Carregamento e erro tratados por `PageStateBoundary`.

Função auxiliar: `selecionarProximas(tasks)`.

### `TasksPage` (privada)
Tela principal de gerenciamento de tarefas.

- Estado local `filtros` (`busca`, `status`, `prioridade`, `ordenarPor`), inicializado por `FILTROS_INICIAIS`.
- `TaskForm` para adicionar tarefas (ao salvar, recarrega a lista).
- `TaskFilters` para buscar, filtrar e ordenar.
- `TaskList` dentro de um `PageStateBoundary`.
- `temFiltroAtivo` indica se há busca (3+ letras), status ou prioridade filtrados, para que a lista mostre a mensagem vazia correta.

### `AnalyticsPage` (privada)
Painel de produtividade.

- **Taxa de conclusão**: `concluídas / total × 100`, arredondada.
- **Concluídas em 7 dias** (`DIAS_JANELA = 7`).
- **Gráfico de barras** "Concluídas por dia" construído só com HTML/CSS (altura proporcional ao maior valor do período).
- **Pendentes por prioridade**: uma barra de progresso por prioridade (urgente, alta, média, baixa), com `PriorityBadge`.

Funções auxiliares:

| Função | O que faz |
|---|---|
| `chaveDiaLocal(data)` | Gera a chave `AAAA-MM-DD` no fuso local |
| `ultimosDias(n)` | Lista os últimos `n` dias, terminando hoje |
| `concluidasPorDia(tasks, dias)` | Conta tarefas concluídas em cada dia (usa `concluidoEm`) |
| `pendentesPorPrioridade(tasks)` | Conta pendentes por prioridade na ordem definida em `ORDEM_PRIORIDADE` |

---

## Componentes

Todos ficam em `src/components/`, cada um com seu `.module.css` em `src/styles/components/`.

### Componentes de interface (design system próprio)

#### `Button`
Botão reutilizável.

| Prop | Padrão | Descrição |
|---|---|---|
| `variant` | `'primary'` | Variante visual: `primary`, `secondary`, `ghost`, `danger` |
| `size` | `'md'` | Tamanho: `sm`, `md`, `lg` |
| `className` | `''` | Classe extra |
| `children` | — | Conteúdo |
| `...props` | — | Repassadas ao `<button>` (`type`, `onClick`, `disabled`…) |

Links que precisam parecer botão usam as classes `buttonStyles.button`, `buttonStyles.primary` e o tamanho desejado (ex.: em `LandingCTA` e `NotFoundPage`).

#### `Card`
Contêiner visual (superfície) que recebe `className` e `children`. Usado por quase todas as telas.

#### `Input`
Campo de texto com `label`, mensagem de erro e acessibilidade. Criado com `forwardRef`, o que o torna compatível com `register()` do react-hook-form.

| Prop | Descrição |
|---|---|
| `label` | Texto do rótulo (opcional), ligado ao campo por `htmlFor` |
| `id` | Id do campo |
| `error` | Mensagem de erro; ativa o estilo de erro e `aria-invalid` |
| `className` | Classe extra no `<input>` |
| `...props` | `type`, `placeholder`, `value`, `onChange`, etc. |

A mensagem de erro é renderizada com `role="alert"`.

#### `Select`
Equivalente ao `Input`, mas para `<select>`. Também usa `forwardRef`, aceita `label`, `id`, `error`, `className` e recebe as `<option>` por `children`.

#### `Modal`
Janela de diálogo renderizada com **portal** (`createPortal` no `document.body`).

| Prop | Descrição |
|---|---|
| `open` | Controla se o modal está visível |
| `onClose` | Chamado ao fechar |
| `title` | Título do diálogo |
| `children` | Conteúdo |

Acessibilidade e comportamento:
- `role="dialog"`, `aria-modal="true"` e `aria-labelledby` (via `useId`).
- Ao abrir, o foco vai para o diálogo; ao fechar, **volta ao elemento que estava focado antes**.
- Fecha com a tecla **Esc**, clicando no fundo (overlay) ou no botão **X**.
- Clique dentro do diálogo não fecha (`stopPropagation`).

#### `Badge`
Etiqueta arredondada. Prop `tone`: `neutral` (padrão), `primary`, `secondary`, `danger`, `success`.

#### `PriorityBadge`
Traduz a prioridade de uma tarefa em um `Badge`:

| `prioridade` | Rótulo | Tom |
|---|---|---|
| `baixa` | Baixa | neutral |
| `media` | Média | secondary |
| `alta` | Alta | primary |
| `urgente` | Urgente | danger |

Se a prioridade for desconhecida, usa `media` como padrão.

#### `StatCard`
Cartão de estatística com ícone, valor e rótulo.

| Prop | Descrição |
|---|---|
| `icon` | Componente de ícone do `lucide-react` |
| `label` | Descrição da métrica |
| `value` | Valor exibido |
| `tone` | `neutral` (padrão), `primary`, `success`, `danger` |

#### `EmptyState`
Tela de "nada por aqui" com ícone, título, descrição e ação opcional.

| Prop | Descrição |
|---|---|
| `icon` | Ícone (componente) |
| `title` | Título |
| `description` | Texto de apoio (opcional) |
| `actionLabel` / `onAction` | Botão de ação (só aparece se ambos forem informados) |
| `titleAs` | Tag do título (`h2` por padrão; use `h3` quando estiver aninhado) |

#### `PageStateBoundary`
Centraliza os estados de uma tela que carrega dados. A ordem de avaliação é:

1. `carregando` → mostra `mensagemCarregando` (padrão "Carregando...").
2. `erro` → mostra um `EmptyState` "Algo deu errado", com botão **Tentar novamente** se `recarregar` existir.
3. `vazio` + `estadoVazio` → mostra o `EmptyState` configurado.
4. Caso contrário → renderiza `children`.

Usado em `DashboardPage`, `TasksPage` e `AnalyticsPage`.

### Autenticação e formulários públicos

#### `LoginForm`
Formulário de login com **react-hook-form + zod**.
- Schema: e-mail obrigatório e válido; senha obrigatória.
- Chama `login(email, senha)` do `useAuth()`. Se retornar `null`, exibe "E-mail ou senha incorretos."; se der certo, navega para `/dashboard`.
- Links para `/cadastro` e `/recuperar-senha`.

#### `CadastroForm`
Formulário de criação de conta.
- Campos: nome, e-mail, senha, confirmar senha e aceite dos termos.
- Schema zod: nome e e-mail obrigatórios (e-mail válido), senha com **mínimo de 6 caracteres**, senhas iguais (erro no campo `confirmarSenha`) e `aceiteTermos` obrigatoriamente `true`.
- Chama `cadastrar({ nome, email, senha })`; em caso de sucesso vai para `/dashboard`. Erros do serviço (ex.: "Já existe uma conta com este e-mail.") são exibidos no formulário.
- Abre o `TermosDeUsoModal` ao clicar em "termos de uso".

#### `TermosDeUsoModal`
Modal com os termos de uso do projeto (o que é o app, dados coletados, finalidade, onde ficam guardados e como apagar). Construído sobre o `Modal`. Props: `open` e `onClose`.

#### `RecuperarSenhaForm`
Formulário de recuperação de senha (simulado).
- Schema zod: e-mail obrigatório e válido.
- Ao enviar, o componente troca para a mensagem **"Verifique seu e-mail"** e um link para voltar ao login. Nenhum e-mail real é enviado.
- O botão fica desabilitado durante o envio (`isSubmitting`).

### Landing page

#### `LandingBenefits`
Card "Por que usar o ToDo List" com lista de benefícios (array `BENEFICIOS`), cada um com ícone de check.

#### `LandingCTA`
Chamada para ação final: título "Pronto pra organizar sua rotina?" e link estilizado como botão levando a `/cadastro`.

#### `LandingFooter`
Rodapé com marca, navegação (Início, Sobre, Minhas tarefas) e créditos.

### Área autenticada

#### `AuthenticatedLayout`
Layout das rotas privadas: renderiza a `Sidebar` e uma área `<main id="conteudo-principal">` com o `<Outlet />`.
- **Mobile:** coluna, com a navegação fixa embaixo (por isso o `padding-bottom: 96px` no conteúdo).
- **A partir de 768px:** linha, com a sidebar à esquerda.

#### `Sidebar`
Navegação principal, montada a partir do array `ITENS`:

| Rota | Rótulo | Ícone |
|---|---|---|
| `/dashboard` | Painel | `Home` |
| `/tasks` | Tarefas | `CheckSquare` |
| `/analytics` | Analytics | `BarChart3` |

- Usa `NavLink` com `end`, aplicando a classe `ativo` no item da rota atual.
- Botão **Sair** que chama `logout()` do `useAuth()`.
- **Mobile:** barra fixa inferior. **Desktop:** menu lateral de 220px com a marca "ToDo List".

### Tarefas

#### `TaskForm`
Formulário usado tanto para **criar** quanto para **editar** uma tarefa.

| Prop | Descrição |
|---|---|
| `tarefaEmEdicao` | Se informada, o formulário entra em modo edição, com os campos preenchidos |
| `aoSalvar` | Chamado depois de salvar com sucesso |
| `aoCancelar` | Se informado, exibe o botão **Cancelar** |

- Campos: **Título** (obrigatório), **Prioridade** (`baixa`, `media`, `alta`, `urgente`; padrão `media`) e **Prazo** (opcional, `type="date"`).
- Validação com zod. Prazo vazio é enviado como `null`.
- Usa `useCriarTask` (modo criação, limpa o formulário depois) ou `useAtualizarTask` (modo edição).
- Ids dos campos gerados com `useId`, evitando conflito quando há mais de um formulário na tela.

#### `TaskFilters`
Barra de busca e filtros. Recebe `filtros` e `onChangeFiltros(patch)`.
- **Busca** por título (só é aplicada com **3 ou mais letras**).
- **Status:** todos, pendentes, concluídas.
- **Prioridade:** todas, urgente, alta, média, baixa.
- **Ordenar por:** mais recentes, prazo mais próximo, prioridade.

#### `TaskList`
Renderiza a lista de `TaskCard`s. Se `tasks` estiver vazio:
- com filtro ativo → "Nenhuma tarefa encontrada" (ajuste a busca ou os filtros);
- sem filtro → "Nenhuma tarefa ainda" (adicione a primeira no formulário).

#### `TaskCard`
Cartão de uma tarefa.
- **Checkbox** para concluir/reabrir (alterna entre `pendente` e `concluida`); tarefas concluídas ficam esmaecidas e com título riscado.
- Mostra título, `PriorityBadge` e prazo. Prazo atrasado aparece em destaque com ícone de alerta.
- Botão **Editar**: abre um `Modal` com o `TaskForm` em modo edição.
- Botão **Excluir**: abre um `Modal` de confirmação ("Essa ação não pode ser desfeita").
- Chama `onAlterada()` após qualquer alteração para recarregar a lista.
- Exibe erros das operações abaixo do cartão.

---

## Autenticação (Context API)

### `authStorage.js`
Guarda apenas o **id do usuário** logado no `localStorage`, na chave `todolist:sessao`.

| Função | Descrição |
|---|---|
| `lerUsuarioIdPersistido()` | Lê o id salvo |
| `persistirUsuarioId(id)` | Salva o id; com `null`/vazio, remove a chave (logout) |

### `AuthContext.jsx`
Exporta `AuthProvider` e o hook `useAuth`.

Valor fornecido pelo contexto:

| Campo | Descrição |
|---|---|
| `usuario` | Usuário logado ou `null` |
| `autenticado` | `true` se há usuário logado |
| `carregando` | `true` enquanto a sessão está sendo restaurada |
| `login(email, senha)` | Verifica credenciais; retorna o usuário ou `null` |
| `logout()` | Limpa o usuário e a sessão persistida |
| `cadastrar(dados)` | Cria o usuário, já o deixa logado e o retorna |

**Restauração da sessão:** ao montar, o provider lê o id persistido, busca o usuário via `usuarioService.buscarPorId` e o define no estado. Existe uma flag `cancelado` para evitar atualizar estado depois do desmonte. Se o id salvo não corresponder a nenhum usuário, a sessão é limpa.

`useAuth()` lança erro se usado fora de um `AuthProvider`. Em `App.jsx`, o `AuthProvider` envolve o `AppRoutes`.

---

## Serviços (API simulada)

### `mockStorage.js`
Camada genérica de "banco de dados" sobre o `localStorage`, com prefixo `todolist:mock:`.

| Função | Descrição |
|---|---|
| `readCollection(colecao, fixture)` | Lê uma coleção; na primeira vez, semeia com os dados da `fixture` |
| `writeCollection(colecao, dados)` | Grava a coleção inteira |
| `delay(ms)` | Promise que simula latência de rede |
| `generateId(prefix)` | Gera ids únicos (`prefixo-timestamp-aleatório`) |

### `usuarioService.js`
Coleção `usuarios` (semeada com o usuário demo).

| Método | Descrição |
|---|---|
| `buscarPorId(id)` | Retorna o usuário ou `undefined` (200 ms) |
| `verificarCredenciais(email, senha)` | Compara e-mail (sem diferenciar maiúsculas) e senha; retorna o usuário ou `null` (400 ms) |
| `criar(dados)` | Cria usuário; lança erro "Já existe uma conta com este e-mail." se o e-mail já existir (400 ms) |

### `taskService.js`
Coleção `tasks` (semeada com duas tarefas do usuário demo).

Formato de uma tarefa:

```js
{
  id: 'task-1',
  usuarioId: 'usuario-1',
  titulo: 'Revisar proposta do cliente',
  status: 'pendente',        // 'pendente' | 'concluida'
  prioridade: 'urgente',     // 'baixa' | 'media' | 'alta' | 'urgente'
  prazo: '2026-01-05',       // AAAA-MM-DD ou null
  criadoEm: '...ISO...',
  atualizadoEm: '...ISO...',
  concluidoEm: null,         // preenchido ao concluir
}
```

| Método | Descrição |
|---|---|
| `listarPorUsuario(usuarioId)` | Lista só as tarefas do usuário (300 ms) |
| `criar(dados)` | Cria com `status: 'pendente'` e datas atuais; insere no início da lista (400 ms) |
| `atualizar(id, dadosParciais)` | Mescla os dados; ao concluir, grava `concluidoEm`; ao reabrir, volta para `null`. Lança "Tarefa não encontrada." se o id não existir (300 ms) |
| `remover(id)` | Remove a tarefa (300 ms) |

O campo `concluidoEm` é o que alimenta o gráfico de "Concluídas por dia" na página de Analytics.

---

## Hooks

Ficam em `src/hooks/`.

| Hook | Descrição |
|---|---|
| `useAsync(fn)` | Executa uma função assíncrona e expõe `dado`, `carregando`, `erro` e `recarregar`. Base do `useTasks` |
| `useTasks(filtros)` | Busca as tarefas do usuário logado, aplica **busca** (3+ letras), **status**, **prioridade** e **ordenação** (`recente`, `prazo`, `prioridade`) e devolve o resultado do `useAsync` |
| `useCriarTask(aoConcluir)` | Expõe `criar(dados)`, `enviando` e `erro`. Injeta o `usuarioId` do usuário logado |
| `useAtualizarTask(aoConcluir)` | Expõe `atualizar(id, dadosParciais)`, `enviando` e `erro` |
| `useExcluirTask(aoConcluir)` | Expõe `excluir(id)`, `enviando` e `erro` |

Os hooks de mutação seguem o mesmo padrão: ligam `enviando`, executam o serviço, chamam o callback `aoConcluir` em caso de sucesso, guardam o erro (e o relançam) em caso de falha, e desligam `enviando` no `finally`.

Ordenação em `useTasks`:
- `prazo`: mais próximo primeiro; sem prazo vai para o fim.
- `prioridade`: urgente → alta → média → baixa.
- `recente` (padrão): mais recém-criadas primeiro.

---

## Utilitários

`src/utils/tasks.js`

| Função | Descrição |
|---|---|
| `formatarPrazo(prazo)` | Formata `AAAA-MM-DD` em pt-BR (ex.: `05 jan.`) |
| `estaAtrasada(task)` | `true` se a tarefa **não** está concluída, tem prazo e o prazo é anterior a hoje |

---

## Estilização

- Cada componente e página tem seu **CSS Module** (`Componente.module.css`), em `src/styles/components/` e `src/styles/pages/`.
- Os estilos usam **variáveis CSS (design tokens)** definidas globalmente, como `--space-*`, `--text-*`, `--radius-*`, `--primary`, `--surface`, `--outline`, `--danger`, `--success`, `--on-surface`, `--on-surface-muted`, `--font-display` e `--container-narrow`.
- Abordagem **mobile-first**: os layouts mudam a partir de `768px` (sidebar lateral, grades em mais colunas, etc.).

---

## Conceitos praticados

- **Componentização:** design system próprio (Button, Input, Select, Card, Modal, Badge…).
- **Hooks:** `useState`, `useEffect`, `useCallback`, `useRef`, `useId` e hooks customizados (`useTasks`, `useAsync`, `useCriarTask`…).
- **Roteamento:** React Router com layouts aninhados, `Outlet`, `NavLink` e rotas protegidas.
- **Autenticação:** sessão via Context API, hoje mockada, pronta para virar uma API de verdade.
- **Formulários:** react-hook-form com validação por schema (zod).
- **Acessibilidade:** `aria-*`, `role="alert"`, foco gerenciado em modais, `aria-label` em botões só com ícone.
- **Estados de tela:** carregando, erro, vazio e sucesso tratados de forma padronizada.

---

## Limitações conhecidas

Por ser um projeto de estudo:

- Senhas ficam salvas **em texto puro** no `localStorage`. Em um sistema real, a autenticação deve ser feita no servidor, com hash de senha.
- A recuperação de senha é apenas visual: nenhum e-mail é enviado.
- Os dados existem apenas no navegador em uso e somem se os dados do site forem limpos.

---

Desenvolvido por **Kathariny Thaeska* como parte de um projeto de estudo em React.



# Documentação de python







#   D i c t c u m l i b r e - f r o n t e n d  
 