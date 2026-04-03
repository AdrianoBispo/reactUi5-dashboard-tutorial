# UI5 Web Components for React - Dashboard Tutorial

Este projeto é uma aplicação web moderna com React, desenvolvida com base no [tutorial oficial da SAP](https://developers.sap.com/mission.react-spa.html), utilizando os **UI5 Web Components for React**. A aplicação é construída com **Vite** e **TypeScript**, oferecendo uma experiência de desenvolvimento rápida e tipagem estática.

## 🚀 Tecnologias Utilizadas

- **[React 19](https://react.dev/)**: Biblioteca JavaScript para construção de interfaces.
- **[UI5 Web Components for React](https://ui5.github.io/webcomponents-react/)**: Componentes React baseados no SAP Fiori design system.
- **[Vite](https://vitejs.dev/)**: Ferramenta de build super rápida no frontend.
- **[TypeScript](https://www.typescriptlang.org/)**: Superset JavaScript que adiciona tipagem estática.
- **[React Router DOM](https://reactrouter.com/)**: Gerenciamento de rotas da aplicação.
- **[Cypress](https://www.cypress.io/)**: Testes de componentes (component testing).
- **[ESLint](https://eslint.org/)**: Ferramenta de linting para manter a qualidade e padrão do código.

## 📁 Estrutura do Projeto

```text
├── cypress/             # Configurações e testes com Cypress
├── src/                 # Código fonte da aplicação
│   ├── assets/          # Arquivos estáticos (imagens, ícones)
│   ├── data/            # Dados mockados (tabelas, gráficos)
│   ├── App.tsx          # Componente raiz da aplicação
│   ├── main.tsx         # Ponto de entrada do React
│   └── ...              # Outros componentes e páginas
├── cypress.config.ts    # Configurações do Cypress
├── eslint.config.mjs    # Configurações do ESLint
├── vite.config.ts       # Configurações do Vite
└── package.json         # Dependências e scripts do projeto
```

## ⚙️ Como Iniciar o Projeto

### Pré-requisitos
Certifique-se de ter o **Node.js** instalado na sua máquina.

### Instalação

1. Clone o repositório e acesse a pasta do projeto.
2. Instale as dependências executando:

```bash
npm install
```

### Servidor de Desenvolvimento

Para rodar o projeto localmente:

```bash
npm run dev
```
Acesse `http://localhost:5173` (ou a porta indicada no terminal) para visualizar a aplicação.

## 📜 Scripts Disponíveis

No diretório do projeto, você pode rodar os seguintes comandos:

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite. |
| `npm run build` | Compila o projeto com TypeScript e cria a build de produção na pasta `dist`. |
| `npm run preview` | Inicia um servidor web local para visualizar a build de produção. |
| `npm run lint` | Executa o ESLint para encontrar e corrigir problemas no código. |
| `npm run test` | Executa os testes de componentes do Cypress em modo *headless* (sem interface visual). |
| `npm run test:open` | Abre a interface do Cypress para execução e debug interativo dos testes no navegador. |

## 🧪 Testes do Projeto

A cobertura de testes do projeto está organizada em specs de componente dentro de `src/`, com apoio do Cypress em `cypress/support/`.

### Arquivos de teste

- `src/App.cy.tsx`: valida renderização da aplicação, fluxo de navegação para detalhes e retorno para home via ShellBar.
- `src/Home.cy.tsx`: cobre a página inicial, troca entre gráficos, estados de loading na troca dos gráficos, navegação para detalhes, renderização dos dados da tabela analítica e varredura de acessibilidade com baseline monitorado.
- `src/Detail.cy.tsx`: valida a página de detalhe e varredura de acessibilidade com baseline monitorado.
- `src/MyApp.contract.cy.tsx`: valida contratos de rota/layout em `/home`, `/detail` e redirecionamento de rotas desconhecidas.
- `cypress/support/mountWithRouter.tsx`: helper compartilhado para montar componentes com rotas em memória.

### Como executar

Para rodar os testes em modo headless:

```bash
npm run test
```

Para abrir o Cypress e depurar os testes visualmente:

```bash
npm run test:open
```

Se quiser validar a base do projeto antes de subir uma alteração, a sequência recomendada é:

```bash
npm run lint
npm run test
```

## 📚 Para saber mais

- [Vite Documentation](https://vitejs.dev/)
- [UI5 Web Components Documentation](https://ui5.github.io/webcomponents/)
- [UI5 Web Components for React Documentation](https://ui5.github.io/webcomponents-react/)
- [Cypress Component Testing](https://docs.cypress.io/guides/component-testing/introduction)
