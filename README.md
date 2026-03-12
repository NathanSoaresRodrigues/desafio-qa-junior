# Desafio QA Junior - Suite de Testes Automatizados

Este projeto contém uma suite completa de testes automatizados para validar a funcionalidade de uma aplicação web com backend API, utilizando o framework Cypress com relatórios Allure.

## 📋 Pré-requisitos

Antes de executar os testes, certifique-se de que possui:

- **Node.js** instalado (versão 14 ou superior)
- **npm** instalado
- A **aplicação frontend** rodando em: `http://localhost:5400`
- A **API backend** rodando em: `http://localhost:8400`

## 🚀 Instalação

1. Clone ou navegue até a raiz do projeto:
```bash
cd desafio-qa-junior
```

2. Instale as dependências:
```bash
npm install
```

## 🧪 Executando os Testes

### Executar todos os testes (API + E2E)
```bash
npm run cypress:run
```

### Executar apenas testes de API
```bash
npm run cypress:run:api
```

### Gerar relatório Allure
```bash
npm run allure:report
```

### Abrir relatório Allure
```bash
npm run allure:open
```

### Executar apenas testes E2E (Interface Web)
```bash
npm run cypress:run:e2e
```

### Executar testes de API com relatório Allure
```bash
npm run test:api:report
```

### Executar testes E2E com relatório Allure
```bash
npm run test:e2e:report
```

## 📊 Cobertura de Testes

### Cobertura Quantitativa
- **Total de testes:** 61 testes automatizados
- **Testes de API:** 48 testes
  - User API: 16 testes
  - Company API: 32 testes
- **Testes E2E (Interface Web):** 13 testes
  - Validações de criação de usuário: 6 testes
  - Validações de edição de usuário: 2 testes (2 skipped)
  - Validações de exclusão de usuário: 2 testes

## ✨ Features Testadas

### Backend API (User Module)
- ✅ Criação de usuários (CreateUser)
- ✅ Busca de todos os usuários (GetAllUsers)
- ✅ Busca de usuário por ID (GetUserById)
- ✅ Atualização de usuários (UpdateUser)
- ✅ Exclusão lógica de usuários (DeleteUser)
- ✅ Validação de campos obrigatórios
- ✅ Validação de duplicidade de email
- ✅ Suporte a múltiplas empresas por usuário

### Backend API (Company Module)
- ✅ Criação de empresas (CreateCompany)
- ✅ Busca de todas as empresas (GetAllCompanies)
- ✅ Busca de empresa por ID (GetCompanyById)
- ✅ Atualização de empresas (UpdateCompany)
- ✅ Exclusão lógica de empresas (DeleteCompany)
- ✅ Validação de campos de endereço
- ✅ Validação de campos obrigatórios
- ✅ Validação de duplicidade de CNPJ

### Frontend Web (User Interface)
- ✅ Criação de usuários via interface web
- ✅ Validação de campos obrigatórios no formulário
- ✅ Edição de dados de usuário
- ✅ Exclusão de usuários com soft delete
- ✅ Exibição de usuários em tabela

## 📁 Organização dos Testes

```
cypress/
├── tests/
│   ├── api/
│   │   ├── README.md (Cenários e bugs da API)
│   │   ├── user-api.test.js (16 testes)
│   │   └── company-api.test.js (32 testes)
│   └── e2e/
│       ├── README.md (Cenários e bugs do Frontend)
│       └── user.e2e.js (13 testes)
├── fixtures/ (Dados de teste)
├── support/ (Comandos customizados)
└── cypress.config.js
```

## 📈 Relatórios

Os testes geram relatórios automáticos no Allure:

1. Execute os testes com relatório:
```bash
npm run test:report
```

2. O relatório será aberto automaticamente mostrando:
   - Status dos testes (Passed/Failed)
   - Duração de execução
   - Stack trace de falhas
   - Histórico de execuções

## 🌐 URLs da Aplicação

- **Frontend:** http://localhost:5400
- **Backend API:** http://localhost:8400

## 📝 Documentação Adicional

Para detalhes sobre os cenários de teste e bugs encontrados:
- [Testes de API](cypress/tests/api/README.md)
- [Testes E2E](cypress/tests/e2e/README.md)

## 🐛 Reportar Bugs

Bugs encontrados durante os testes estão documentados nos READMEs específicos:
- **Bugs do Backend:** Podem ser visualizados durante a execução dos testes automatizados
- **Bugs do Frontend:** Prints estão disponíveis em: https://outstanding-silk-0b5.notion.site/297a2912f24d803980e8f64aba650399?v=297a2912f24d80e2b5c0000cc0ea1c91&pvs=73

## 📄 Licença

Este projeto é fornecido como parte de um desafio técnico.
