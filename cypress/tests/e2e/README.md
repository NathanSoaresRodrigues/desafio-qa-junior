# Testes E2E (End-to-End) de Interface Web - Documentação de Cenários e Bugs

## 📋 Índice
1. [Cenários de Teste - Interface Web](#cenários-de-teste---interface-web)
2. [Bugs e Inconsistências Encontrados](#bugs-e-inconsistências-encontrados)

---

## Cenários de Teste - Interface Web

### Create User (Criação de Usuário via Interface Web)

#### 1. Criar novo usuário com todos os campos obrigatórios via UI
```gherkin
Dado que estou na página de usuários (/users)
Quando preencho todos os campos obrigatórios:
  - Nome: "João Silva"
  - Email: "joao@example.com"
  - Telefone: "(11) 99999-8888"
  - Cidade de nascimento: "São Paulo"
  - Data de nascimento: "1990-05-15"
  - Empresas: ["Empresa 1"]
E clico no botão "Criar"
Então o usuário deve ser adicionado à tabela de usuários
E os dados devem ser persistidos no banco de dados
E o modal deve ser fechado
```

#### 2. Validação de campo obrigatório: Nome
```gherkin
Dado que estou na página de usuários
Quando submeto o formulário sem preencher o campo "Nome"
Então o navegador deve exibir uma mensagem de validação nativa
E a mensagem deve ser "Preencha este campo."
E o formulário não deve ser enviado para a API
```

#### 3. Validação de campo obrigatório: Email
```gherkin
Dado que estou na página de usuários
Quando preencho o campo "Nome" mas não preencho "Email"
E submeto o formulário
Então o navegador deve exibir uma mensagem de validação nativa
E a mensagem deve ser "Preencha este campo."
E o formulário não deve ser enviado para a API
```

#### 4. Validação de campo obrigatório: Telefone
```gherkin
Dado que estou na página de usuários
Quando preencho todos os campos EXCETO "Telefone"
  - Nome: "Maria"
  - Email: "maria@example.com"
  - Cidade: "Rio de Janeiro"
  - Data de nascimento: "1995-03-20"
  - Empresas: ["Empresa 1"]
E submeto o formulário
Então o sistema permite a criação (BUG: Telefone não é obrigatório)
E o campo "Telefone" deveria ser obrigatório conforme regras de negócio
```

#### 5. Validação de campo obrigatório: Data de Nascimento
```gherkin
Dado que estou na página de usuários
Quando preencho todos os campos EXCETO "Data de nascimento"
  - Nome: "Carlos"
  - Email: "carlos@example.com"
  - Telefone: "(85) 98765-4321"
  - Cidade: "Fortaleza"
  - Empresas: ["Empresa 1"]
E submeto o formulário
Então o navegador deve exibir uma mensagem de validação nativa
E a mensagem deve ser "Preencha este campo."
```

#### 6. Validação de campo obrigatório: Empresa vinculada
```gherkin
Dado que estou na página de usuários
Quando preencho todos os campos EXCETO "Empresas"
  - Nome: "Ana"
  - Email: "ana@example.com"
  - Telefone: "(21) 97777-5555"
  - Cidade: "Niterói"
  - Data de nascimento: "1988-07-10"
  - Empresas: [] (nenhuma selecionada)
E submeto o formulário
Então o sistema exibe um modal de aviso com ícone de warning
E o modal deve informar que é necessário selecionar uma empresa
E o usuário não é criado sem empresa vinculada
```

#### 7. Validação de data futura em Data de Nascimento
```gherkin
Dado que estou na página de usuários
Quando preencho todos os campos com:
  - Data de nascimento: "2030-12-31" (data futura)
E submeto o formulário
Então o sistema permite a criação (BUG: Data futura deveria ser rejeitada)
E a data de nascimento deveria ser somente datas passadas/presente
```

#### 8. Validação de Cidade de Nascimento Obrigatória
```gherkin
Dado que estou na página de usuários
Quando preencho todos os campos EXCETO "Cidade de nascimento"
  - Nome: "Pedro"
  - Email: "pedro@example.com"
  - Telefone: "(11) 93333-2222"
  - Data de nascimento: "1992-01-15"
  - Empresas: ["Empresa 1"]
E submeto o formulário
Então o sistema permite a criação (BUG: Cidade deveria ser obrigatória)
E o campo "Cidade de nascimento" deveria ser obrigatório
```

### Update User (Edição de Usuário via Interface Web)

#### 9. Exibir formulário de edição ao clicar no botão Editar
```gherkin
Dado que existe um usuário criado na tabela
E o usuário tem o email "user@example.com"
Quando clico no botão "Editar" (ícone de lápis) da linha do usuário
Então um modal/dialog de edição deve aparecer
E o dialog deve ter o atributo role="dialog"
E os campos do formulário devem estar visíveis
```

#### 10. Atualizar nome de usuário via formulário de edição (SKIPPED)
```gherkin
Dado que estou no formulário de edição de um usuário
Quando altero o campo "Nome" para "Novo Nome"
E clico no botão "Salvar"
Então o nome do usuário deve ser atualizado na tabela
E o email deve permanecer o mesmo
```

#### 11. Atualizar telefone de usuário via formulário de edição (SKIPPED)
```gherkin
Dado que estou no formulário de edição de um usuário
Quando altero o campo "Telefone" para "(11) 91111-2222"
E clico no botão "Salvar"
Então o telefone do usuário deve ser atualizado no banco de dados
E os dados devem ser persistidos corretamente
```

**Nota:** Os cenários 10 e 11 estão skipped porque a funcionalidade de edição não está funcionando corretamente - O formulário de edição não abre (BUG: Botão de "Editar" não está funcional).

### Delete User (Exclusão de Usuário via Interface Web)

#### 12. Remover usuário da lista visível quando deletado via UI
```gherkin
Dado que existe um usuário "João Silva" com email "joao@example.com" na tabela
Quando clico no ícone de "Deletar" (lixeira) da linha do usuário
Então um diálogo de confirmação deve aparecer (se houver)
E após a confirmação, o usuário deve ser removido da tabela visível
E o nome "João Silva" não deve mais aparecer em nenhuma linha
```

#### 13. Verificar soft delete do usuário (show = 0)
```gherkin
Dado que existe um usuário com email "maria@example.com" na tabela
Quando clico no ícone de "Deletar"
E confirmo a exclusão
Então o usuário deve ser removido da tabela visível
E quando faço uma requisição GET para /api/user com autenticação
Então o usuário deve existir no banco de dados com show = "0"
E o usuário não deve aparecer nas listagens normais (soft delete)
```

---

## Bugs e Inconsistências Encontrados

### 🐛 Bugs do Front-End

#### 1. Campo "Nome" - Responsividade Quebrada
- **Bug:** Campo "Nome" na tela está quebrando a responsividade da tela
- **Descrição:** Em resoluções menores, o campo "Nome" não se adapta corretamente
- **Impacto:** Layout quebrado em dispositivos móveis ou telas menores
- **Severidade:** 🔴 Alta
- **Prints Disponível:** https://outstanding-silk-0b5.notion.site/297a2912f24d803980e8f64aba650399?v=297a2912f24d80e2b5c0000cc0ea1c91&pvs=73

#### 2. Campo "Email" - Responsividade Quebrada
- **Bug:** Campo "Email" na tela está quebrando a responsividade da tela
- **Descrição:** Em resoluções menores, o campo "Email" não se adapta corretamente
- **Impacto:** Layout quebrado em dispositivos móveis ou telas menores
- **Severidade:** 🔴 Alta
- **Prints Disponível:** https://outstanding-silk-0b5.notion.site/297a2912f24d803980e8f64aba650399?v=297a2912f24d80e2b5c0000cc0ea1c91&pvs=73

#### 3. Botão "Deletar" - Não Funcional
- **Bug:** Botão de "Deletar" na tela não está funcional
- **Comportamento Esperado:** Ao clicar no botão deletar, o usuário deveria ser excluído
- **Comportamento Atual:** Botão pode estar desabilitado, não responde ao clique, ou não realiza a ação
- **Impacto:** Usuários não conseguem deletar registros via UI
- **Severidade:** 🔴 Alta
- **Prints Disponível:** https://outstanding-silk-0b5.notion.site/297a2912f24d803980e8f64aba650399?v=297a2912f24d80e2b5c0000cc0ea1c91&pvs=73

#### 4. Botão "Editar" - Não Funcional
- **Bug:** Botão de "Editar" na tela não está funcional
- **Comportamento Esperado:** Ao clicar no botão editar, um formulário de edição deveria abrir
- **Comportamento Atual:** O botão não responde ou o formulário de edição não abre
- **Impacto:** Usuários não conseguem editar registros via UI
- **Severidade:** 🔴 Alta
- **Prints Disponível:** https://outstanding-silk-0b5.notion.site/297a2912f24d803980e8f64aba650399?v=297a2912f24d80e2b5c0000cc0ea1c91&pvs=73

#### 5. Campo "Telefone" - Não Obrigatório
- **Bug:** Campo "Telefone" não está como obrigatório
- **Comportamento Esperado:** Campo deveria ser obrigatório conforme regras de negócio
- **Comportamento Atual:** É possível criar usuário sem preencher "Telefone"
- **Impacto:** Usuários podem ser criados sem contato telefônico
- **Severidade:** 🟡 Média
- **Prints Disponível:** https://outstanding-silk-0b5.notion.site/297a2912f24d803980e8f64aba650399?v=297a2912f24d80e2b5c0000cc0ea1c91&pvs=73

#### 6. Campo "Cidade de Nascimento" - Não Obrigatório
- **Bug:** Campo "Cidade de nascimento" não está como obrigatório
- **Comportamento Esperado:** Campo deveria ser obrigatório conforme regras de negócio
- **Comportamento Atual:** É possível criar usuário sem preencher "Cidade de nascimento"
- **Impacto:** Informações de localidade não são coletadas
- **Severidade:** 🟡 Média
- **Prints Disponível:** https://outstanding-silk-0b5.notion.site/297a2912f24d803980e8f64aba650399?v=297a2912f24d80e2b5c0000cc0ea1c91&pvs=73

#### 7. Campo "Data de Nascimento" - Aceita Data Futura
- **Bug:** Campo "Data de nascimento" está permitindo o cadastro com data futura
- **Comportamento Esperado:** Campo deveria aceitar apenas datas no passado ou presente
- **Comportamento Atual:** É possível inserir datas como "2030-12-31" ou "2099-01-01"
- **Exemplo:** Uma pessoa nascida em "2030" não é possível
- **Impacto:** Dados inválidos no banco de dados
- **Severidade:** 🔴 Alta
- **Prints Disponível:** https://outstanding-silk-0b5.notion.site/297a2912f24d803980e8f64aba650399?v=297a2912f24d80e2b5c0000cc0ea1c91&pvs=73

#### 8. Modal de Cadastro - Fechamento Automático
- **Bug:** Ao não inserir "Empresas" no cadastro, o modal de cadastro é fechado automaticamente
- **Comportamento Esperado:** O modal deveria permanecer aberto e exibir uma mensagem de erro
- **Comportamento Atual:** O modal fecha automaticamente quando o usuário tenta criar sem company
- **Impacto:** Usuário perde os dados já preenchidos e fica confuso
- **Severidade:** 🔴 Alta
- **Prints Disponível:** https://outstanding-silk-0b5.notion.site/297a2912f24d803980e8f64aba650399?v=297a2912f24d80e2b5c0000cc0ea1c91&pvs=73

---

## 📊 Resumo de Bugs Encontrados

| Categoria | Total | Severidade |
|-----------|-------|-----------|
| UI/UX - Responsividade | 2 | Alta |
| Funcionalidade Quebrada | 2 | Alta |
| Validação de Dados | 2 | Média |
| Validação de Data | 1 | Alta |
| Comportamento do Modal | 1 | Alta |
| **TOTAL** | **8** | - |

---

## 🔍 Como Visualizar os Bugs

Os bugs do Frontend podem ser visualizados através de prints disponíveis em:

**URL:** https://outstanding-silk-0b5.notion.site/297a2912f24d803980e8f64aba650399?v=297a2912f24d80e2b5c0000cc0ea1c91&pvs=73

### Prints Inclusos:
- Responsividade quebrada no campo "Nome"
- Responsividade quebrada no campo "Email"
- Botões "Deletar" e "Editar" não funcionais
- Campo "Telefone" sem validação de obrigatoriedade
- Campo "Cidade de Nascimento" sem validação de obrigatoriedade
- Data de nascimento aceitando datas futuras
- Modal fechando automaticamente ao não selecionar empresas

---

## 🚀 Executando os Testes E2E

Para executar apenas os testes de Interface Web:

```bash
npm run cypress:run:e2e
```

Para executar com relatório Allure:

```bash
npm run test:e2e:report
```

## 📌 Notas Importantes

1. **Testes Skipped:** Dois cenários de edit estão skipped porque a funcionalidade de edição não está implementada na UI
2. **Dependência de Backend:** Os testes E2E dependem da API estar rodando em http://localhost:8400
3. **Frontend Requerido:** A aplicação frontend deve estar rodando em http://localhost:5400

