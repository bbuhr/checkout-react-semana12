# Checkout React

Mini-projeto avaliativo desenvolvido durante o Módulo 2 do curso de Front-End React.

A aplicação consiste em uma **Single Page Application (SPA)** que simula um processo de checkout, permitindo ao usuário visualizar um carrinho fixo, conferir o valor total da compra, preencher dados fictícios de pagamento e visualizar o resultado da operação.

> **Projeto exclusivamente educacional.** Não existe processamento real de pagamentos ou utilização de dados reais de cartão.

---

## 📋 Sobre o projeto

O projeto tem como objetivo aplicar os principais conceitos estudados no módulo de React, utilizando uma aplicação de checkout como cenário prático.

O sistema possui quatro telas principais:

- **Carrinho:** apresenta os produtos, quantidades, subtotais e valor total;
- **Pagamento:** apresenta o formulário para preenchimento dos dados fictícios do cartão;
- **Sucesso:** apresenta a confirmação de uma compra aprovada;
- **Falha:** apresenta o resultado específico para cartões cujos 16 dígitos são iguais.

O carrinho é fixo e definido diretamente no código. Não fazem parte do escopo funcionalidades de catálogo, inclusão, remoção ou alteração de produtos.

---

## 🎯 Objetivos

O desenvolvimento busca demonstrar a utilização prática de:

- React;
- componentes funcionais;
- JSX;
- props;
- composição de componentes;
- renderização de listas;
- `map()`;
- `reduce()`;
- `useState()`;
- Custom Hooks;
- React Hook Form;
- Zod;
- React Router;
- Promises;
- `async/await`;
- JavaScript moderno;
- módulos ES;
- CSS;
- responsividade;
- acessibilidade;
- Git e GitHub.

---

## ✨ Funcionalidades

A aplicação possui as seguintes funcionalidades:

- Exibição de um carrinho fixo;
- Cadastro de pelo menos três produtos no array de dados;
- Exibição do nome dos produtos;
- Exibição do preço unitário;
- Exibição da quantidade;
- Cálculo do subtotal de cada produto;
- Cálculo do valor total da compra;
- Formatação dos valores em reais;
- Navegação entre as telas utilizando React Router;
- Formulário de pagamento;
- Validação dos campos utilizando React Hook Form e Zod;
- Validação de número de cartão com 16 dígitos;
- Aceitação de espaços e hífens no número do cartão;
- Validação da validade no formato `MM/AA`;
- Validação de mês entre `01` e `12`;
- Validação de CVV com 3 dígitos;
- Simulação de processamento assíncrono;
- Desabilitação do formulário durante o processamento;
- Tela de sucesso;
- Tela de falha;
- Regra especial para cartões com os 16 dígitos iguais;
- Interface responsiva;
- Recursos básicos de acessibilidade.

---

## 🛒 Carrinho

O carrinho utiliza um array fixo de produtos.

Cada produto possui as propriedades:

```text
id
nome
precoUnitario
quantidade
```

Exemplo:

```js
{
  id: 1,
  nome: "Notebook",
  precoUnitario: 3500,
  quantidade: 1
}
```

Os produtos são renderizados utilizando `map()` e cada item possui uma `key` baseada no ID do produto.

O valor total do carrinho é calculado utilizando `reduce()`.

### Produtos utilizados

| Produto | Preço unitário | Quantidade | Subtotal |
|---|---:|---:|---:|
| Notebook | R$ 3.500,00 | 1 | R$ 3.500,00 |
| Mouse sem fio | R$ 120,00 | 2 | R$ 240,00 |
| Teclado mecânico | R$ 280,00 | 1 | R$ 280,00 |
| **Total** | | | **R$ 4.020,00** |

---

## 💰 Cálculo dos valores

O subtotal de cada produto é calculado pela multiplicação entre:

```text
preço unitário × quantidade
```

O valor total é calculado pela soma dos subtotais.

A responsabilidade pelo cálculo do total foi centralizada no arquivo:

```text
src/utils/carrinho.js
```

Essa organização evita a duplicação da regra de cálculo entre diferentes páginas da aplicação.

---

## 💳 Pagamento

A página de pagamento apresenta um formulário contendo:

- Titular do cartão;
- Número do cartão;
- Validade;
- CVV.

O formulário utiliza:

- **React Hook Form** para gerenciamento dos campos e submissão;
- **Zod** para definição e validação das regras.

---

## 🔎 Regras de validação

### Titular

O campo é obrigatório.

### Número do cartão

O cartão deve possuir exatamente **16 dígitos**.

Espaços e hífens são desconsiderados durante a validação.

Exemplos aceitos estruturalmente:

```text
4111111111111111
4111 1111 1111 1111
4111-1111-1111-1111
```

O sistema **não realiza validação através do algoritmo de Luhn**, não identifica a bandeira do cartão e não verifica se o cartão existe.

Essas funcionalidades não fazem parte do escopo do projeto.

### Validade

A validade deve utilizar o formato:

```text
MM/AA
```

O mês deve estar entre `01` e `12`.

A aplicação não realiza uma verificação da data real de vencimento do cartão.

### CVV

O CVV deve possuir exatamente três dígitos.

---

## ⚠️ Regra especial do cartão

Existe uma regra específica definida para o projeto.

Após a validação estrutural do formulário, o sistema verifica se os 16 dígitos do cartão são iguais.

Caso todos os dígitos sejam iguais, a aplicação direciona o usuário para a tela de falha.

Exemplos:

```text
1111 1111 1111 1111
2222 2222 2222 2222
0000 0000 0000 0000
```

Nessa situação, a tela deve apresentar exatamente:

```text
tentativa de golpe
```

O cartão não passa pelo processamento assíncrono nesse caso.

---

## ⏳ Processamento da compra

Para simular uma operação de pagamento, a aplicação utiliza uma `Promise` com `setTimeout`.

O fluxo de um cartão aceito é:

```text
Preenchimento do formulário
          ↓
Validação com Zod
          ↓
Normalização do número do cartão
          ↓
Verificação da regra especial
          ↓
Processamento assíncrono
          ↓
Tela de sucesso
```

Durante o processamento, a aplicação apresenta exatamente:

```text
Processando compra…
```

O botão de finalização e os campos do formulário ficam desabilitados enquanto a operação está em andamento.

---

## 🔀 Navegação

A navegação da aplicação é realizada utilizando **React Router**.

### Principais rotas

| Rota | Página |
|---|---|
| `/` | Carrinho |
| `/pagamento` | Pagamento |
| `/sucesso` | Sucesso |
| `/falha` | Falha |

### Fluxo principal

```text
/
│
└── /pagamento
       │
       ├── cartão com 16 dígitos iguais
       │          ↓
       │       /falha
       │
       └── cartão aceito
                  ↓
               /sucesso
```

---

## 📁 Estrutura do projeto

```text
checkout-react/
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    │
    ├── pages/
    │   ├── Carrinho.jsx
    │   ├── Pagamento.jsx
    │   ├── Sucesso.jsx
    │   └── Falha.jsx
    │
    ├── components/
    │   ├── ItemCarrinho.jsx
    │   └── ResumoCompra.jsx
    │
    ├── hooks/
    │   └── usePagamento.js
    │
    ├── utils/
    │   ├── carrinho.js
    │   ├── formatarMoeda.js
    │   └── pagamento.js
    │
    ├── data/
    │   └── produtos.js
    │
    └── index.css
```

---

## 🧩 Organização dos arquivos

### `pages/`

Contém as páginas principais da aplicação.

#### `Carrinho.jsx`

Responsável por apresentar:

- produtos;
- quantidades;
- subtotais;
- total;
- acesso à página de pagamento.

#### `Pagamento.jsx`

Responsável por:

- apresentar o resumo da compra;
- apresentar o formulário;
- exibir mensagens de validação;
- iniciar o processamento;
- determinar o resultado da compra;
- realizar a navegação para sucesso ou falha.

#### `Sucesso.jsx`

Apresenta a confirmação da compra e permite retornar ao carrinho.

#### `Falha.jsx`

Apresenta a mensagem:

```text
tentativa de golpe
```

e permite retornar à página de pagamento.

---

## 🧱 Componentes reutilizáveis

### `ItemCarrinho.jsx`

Responsável pela apresentação individual de cada produto.

Recebe os dados através de props:

```jsx
<ItemCarrinho produto={produto} />
```

Isso permite que o mesmo componente seja utilizado para todos os produtos do array.

### `ResumoCompra.jsx`

Responsável pela apresentação do valor total da compra.

Recebe o total através de props:

```jsx
<ResumoCompra total={total} />
```

Dessa forma, o componente pode ser reutilizado tanto na página do carrinho quanto na página de pagamento.

---

## 🪝 Custom Hook

O arquivo:

```text
src/hooks/usePagamento.js
```

contém o Custom Hook utilizado no fluxo de pagamento.

O hook integra o **React Hook Form** e também controla o estado de processamento da compra através de `useState()`.

Entre suas responsabilidades estão:

- configuração do formulário;
- integração com o schema Zod;
- controle do estado de processamento;
- simulação da operação assíncrona.

A página `Pagamento.jsx` utiliza diretamente o hook:

```jsx
const {
  register,
  handleSubmit,
  formState: { errors },
  processando,
  processarPagamento,
} = usePagamento();
```

---

## 🛠️ Utilitários

### `carrinho.js`

Contém a função responsável pelo cálculo do valor total do carrinho.

### `formatarMoeda.js`

Utiliza `Intl.NumberFormat` para apresentar valores no padrão monetário brasileiro.

Exemplo:

```text
4020
```

é apresentado como:

```text
R$ 4.020,00
```

### `pagamento.js`

Concentra as funções relacionadas à validação do cartão.

Entre elas estão:

- remoção de espaços e hífens;
- identificação de cartões com os 16 dígitos iguais;
- schema de validação do formulário utilizando Zod.

---

## ♿ Acessibilidade

A aplicação utiliza recursos básicos de acessibilidade, incluindo:

- HTML semântico;
- utilização de `main`;
- utilização de `section`;
- associação entre `label` e `input`;
- `fieldset` para agrupamento dos campos relacionados;
- `legend` para identificação do grupo;
- mensagens de erro utilizando `role="alert"`;
- estados de foco nos campos;
- utilização de elementos apropriados para navegação;
- layout adaptável a diferentes tamanhos de tela.

Exemplo de associação entre campo e rótulo:

```jsx
<label htmlFor="titular">
  Titular do cartão
</label>

<input
  id="titular"
  type="text"
/>
```

---

## 📱 Responsividade

A interface foi desenvolvida utilizando CSS responsivo.

O layout se adapta a diferentes tamanhos de tela, incluindo dispositivos móveis e desktops.

Foi utilizada uma abordagem simples de **Media Query** para ajustar espaçamentos e dimensões em telas menores.

---

## 🔐 Segurança e escopo

Este projeto possui finalidade exclusivamente educacional.

Não existe integração com:

- gateway de pagamento;
- banco de dados;
- backend;
- API de pagamento;
- processamento real de cartões.

Os dados informados no formulário são utilizados apenas durante a execução da aplicação.

Não são utilizados mecanismos de persistência para armazenar:

- número do cartão;
- CVV;
- validade;
- titular.

Os números utilizados durante os testes são fictícios.

---

## 🚀 Como executar o projeto

### Pré-requisitos

É necessário possuir instalado:

- Node.js;
- npm.

### Instalação

Clone o repositório:

```bash
git clone <URL_DO_REPOSITORIO>
```

Entre na pasta:

```bash
cd checkout-react
```

Instale as dependências:

```bash
npm install
```

### Ambiente de desenvolvimento

Execute:

```bash
npm run dev
```

O Vite disponibilizará a aplicação no endereço informado pelo terminal.

Normalmente:

```text
http://localhost:5173/
```

---

## 📦 Build de produção

Para gerar o build:

```bash
npm run build
```

Para executar uma prévia do build:

```bash
npm run preview
```

O build de produção foi validado durante o desenvolvimento com `npm run build`.

---

## 🧪 Testes manuais

A aplicação foi testada através de diferentes cenários de utilização.

### Compra aprovada

Utilize:

```text
Titular: Bruno Teste
Cartão: 4111 1111 1111 1111
Validade: 12/30
CVV: 123
```

Resultado esperado durante o processamento:

```text
Processando compra…
```

Após o processamento:

```text
Compra realizada com sucesso!
```

### Tentativa de golpe

Utilize:

```text
Titular: Bruno Teste
Cartão: 1111 1111 1111 1111
Validade: 12/30
CVV: 123
```

Resultado esperado:

```text
tentativa de golpe
```

### Cartão utilizando hífens

Utilize:

```text
4111-1111-1111-1111
```

Resultado esperado:

- os hífens são removidos durante a análise;
- o cartão é tratado como uma sequência de 16 dígitos.

### Formulário vazio

Ao tentar finalizar o pagamento sem preencher os campos, o formulário deve apresentar as mensagens de validação correspondentes.

### Validade inválida

Exemplos que devem ser rejeitados:

```text
00/30
13/30
1/30
```

### CVV inválido

Exemplo:

```text
12
```

O campo deve ser rejeitado porque o CVV deve possuir três dígitos.

---

## 🌿 Versionamento

O desenvolvimento foi organizado utilizando Git e branches para separar as etapas de implementação.

A branch `main` representa a versão final e estável do projeto.

A branch `develop` foi utilizada para integração das alterações durante o desenvolvimento.

Branches de funcionalidade foram utilizadas para separar etapas específicas da implementação.

Exemplo de organização:

```text
main
└── develop
    ├── feature/project-structure
    ├── feature/cart
    ├── feature/payment
    ├── feature/payment-validation
    └── feature/result-pages
```

---

## 📝 Commits

Os commits foram organizados de acordo com as etapas de desenvolvimento, utilizando mensagens em inglês e seguindo uma convenção baseada em tipos como `feat`, `refactor`, `style`, `chore` e `docs`.

Exemplos de mensagens utilizadas ou previstas para as etapas do projeto:

```text
chore: initialize project structure
feat: implement shopping cart summary
feat: configure application routes
feat: add payment page and currency formatting
feat: implement payment form validation
feat: implement payment form
feat: implement payment processing flow
feat: implement payment result pages
refactor: centralize cart total calculation
style: add responsive checkout interface
docs: add project documentation
```

O objetivo da organização é manter um histórico que permita identificar a evolução da aplicação.

> Os nomes acima devem corresponder aos commits efetivamente presentes no repositório antes da entrega.

---

## 🤖 Uso de Inteligência Artificial

Ferramentas de Inteligência Artificial foram utilizadas como apoio durante o desenvolvimento do projeto.

A utilização ocorreu principalmente para:

- orientação sobre a implementação;
- organização da estrutura do projeto;
- revisão de código;
- identificação e correção de erros;
- esclarecimento de conceitos;
- apoio na documentação.

O código foi analisado, executado e validado durante o desenvolvimento.

O uso de IA não substituiu a validação prática da aplicação.

---

## 📚 Conceitos React aplicados

O projeto demonstra a utilização dos seguintes conceitos:

### Componentes funcionais

Cada página e componente da aplicação foi desenvolvido utilizando componentes funcionais.

### Props

Componentes reutilizáveis recebem dados através de props.

### Renderização de listas

Os produtos são renderizados utilizando:

```jsx
map()
```

com uma `key` baseada no ID do produto.

### Cálculo com arrays

O valor total do carrinho utiliza:

```js
reduce()
```

### Estado

O estado de processamento do pagamento utiliza:

```jsx
useState()
```

### Custom Hook

O fluxo do formulário e processamento utiliza:

```text
usePagamento()
```

### Formulários

O gerenciamento do formulário utiliza:

```text
React Hook Form
```

e a validação utiliza:

```text
Zod
```

### Roteamento

As páginas são conectadas através de:

```text
React Router
```

### Operações assíncronas

O processamento simulado utiliza:

```text
Promise
async/await
setTimeout
```

---

## 📌 Escopo do projeto

O projeto foi desenvolvido respeitando o escopo definido para o mini-projeto.

Não fazem parte da aplicação:

- catálogo de produtos;
- cadastro de produtos;
- alteração de quantidade;
- remoção de produtos;
- login;
- cadastro de usuários;
- backend;
- banco de dados;
- gateway de pagamento;
- processamento financeiro real;
- validação real de cartão;
- integração com APIs externas.

---

## 🔗 Links

- **Repositório:** [GitHub](https://github.com/bbuhr/checkout-react)
- **Vídeo de apresentação:** [Vídeo](URL_DO_VIDEO)

> Substitua os placeholders acima pelos links definitivos antes da entrega.

---

## 👤 Autor

**Bruno**

Projeto desenvolvido para fins acadêmicos como parte das atividades do Módulo 2 de Front-End React.
