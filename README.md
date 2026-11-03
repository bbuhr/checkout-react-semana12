# Checkout React — Semana 12

Aplicação web de e-commerce desenvolvida com React, permitindo visualizar produtos, pesquisar itens, consultar detalhes, gerenciar um carrinho de compras e simular um processo de pagamento.

O projeto foi desenvolvido como atividade avaliativa do módulo de Front-End React.

## 🚀 Demonstração

- **Aplicação:** https://checkout-react-semana12.netlify.app/
- **API:** https://checkout-react-semana12.onrender.com/produtos
- **Repositório:** https://github.com/bbuhr/checkout-react-semana12

## 📋 Funcionalidades

### Catálogo de produtos
- Listagem de produtos consumidos por meio de uma API REST.
- Pesquisa de produtos pelo nome.
- Exibição de imagens, preços, categorias e estoque.
- Página individual com detalhes de cada produto.
- Tratamento de carregamento, erros e resultados vazios.

### Carrinho de compras
- Adição de produtos ao carrinho.
- Atualização das quantidades.
- Controle de estoque, impedindo quantidades superiores à disponibilidade.
- Remoção de produtos.
- Cálculo automático de subtotais e valor total.
- Contador global de itens no cabeçalho.

### Pagamento
- Formulário controlado com React Hook Form e Zod.
- Validação dos dados do cartão.
- Simulação assíncrona do processamento do pagamento.
- Página de confirmação de compra.
- Página de falha para cartões com todos os dígitos iguais.
- Proteção da rota de pagamento quando o carrinho está vazio.

### Interface
- Layout compartilhado com cabeçalho e rodapé.
- Navegação com React Router.
- Página personalizada para rotas inexistentes.
- Interface responsiva para dispositivos móveis, tablets e desktops.

## 🛠️ Tecnologias utilizadas

- React
- JavaScript
- Vite
- React Router DOM
- Material UI
- React Hook Form
- Zod
- PropTypes
- Vitest
- JSON Server
- CSS3
- HTML5

## 📁 Organização do projeto

```text
checkout-react-semana12/
├── public/
│   └── _redirects
├── src/
│   ├── components/
│   ├── contexts/
│   ├── hooks/
│   ├── pages/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   │   └── __tests__/
│   ├── App.jsx
│   └── main.jsx
├── db.json
├── .env.example
├── package.json
└── vite.config.js
```

A aplicação utiliza separação de responsabilidades entre componentes, páginas, contextos, hooks, serviços e funções utilitárias.

## ⚙️ Como executar o projeto localmente

### Pré-requisitos

- Node.js
- npm
- Git

### 1. Clonar o repositório

```bash
git clone https://github.com/bbuhr/checkout-react-semana12.git
```

### 2. Acessar a pasta

```bash
cd checkout-react-semana12
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_API_URL=http://localhost:3001
```

O arquivo `.env.example` contém a referência para essa configuração.

### 5. Iniciar a API

Em um terminal, execute:

```bash
npm run api
```

A API estará disponível em:

```text
http://localhost:3001/produtos
```

### 6. Iniciar a aplicação

Em outro terminal, execute:

```bash
npm run dev
```

O Vite disponibilizará o endereço local da aplicação, normalmente:

```text
http://localhost:5173
```

## 🧪 Testes

O projeto utiliza Vitest para testar as regras de negócio.

Para executar os testes uma única vez:

```bash
npm run test -- --run
```

Para executar o ESLint:

```bash
npm run lint
```

Para gerar a versão de produção:

```bash
npm run build
```

### Cobertura dos testes implementados

- Filtragem e pesquisa de produtos.
- Regras de gerenciamento do carrinho.
- Validação e regras do pagamento.

**Resultado da última execução:** 26 testes aprovados em 3 arquivos de teste.

## 🌐 Deploy

A aplicação frontend está hospedada no Netlify e a API está hospedada no Render.

| Serviço | Plataforma |
|---|---|
| Frontend | Netlify |
| API REST | Render |
| Repositório | GitHub |

Na configuração de produção do frontend, a variável de ambiente `VITE_API_URL` deve apontar para:

```text
https://checkout-react-semana12.onrender.com
```

## 📌 Melhorias futuras

- Persistência dos dados do carrinho utilizando LocalStorage.
- Filtro de produtos por categoria.
- Ordenação de produtos por preço e nome.
- Persistência dos filtros na URL.
- Implementação de autenticação de usuários.
- Integração com um gateway real de pagamento.

## 📚 Organização e planejamento

- **Quadro de tarefas:** 
- **Vídeo de apresentação:**

## 👨‍💻 Desenvolvedor

**Bruno Buhr Neto**

Projeto desenvolvido como parte da atividade avaliativa do módulo de Front-End React.