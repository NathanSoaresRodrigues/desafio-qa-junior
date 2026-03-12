# Testes de API - Documentação de Cenários e Bugs

## 📋 Índice
1. [Cenários de Teste - User API](#cenários-de-teste---user-api)
2. [Cenários de Teste - Company API](#cenários-de-teste---company-api)
3. [Bugs e Inconsistências Encontrados](#bugs-e-inconsistências-encontrados)

---

## Cenários de Teste - User API

### Create User (POST /api/user/create)

#### 1. Criar usuário sem atributo name (obrigatório)
```gherkin
Dado que quero criar um novo usuário
Quando faço uma requisição POST para /api/user/create sem enviar o atributo "name"
Então o sistema deve retornar um erro com status 400
E a mensagem de erro deve ser "invalid data!"
```

#### 2. Criar usuário com name igual a null
```gherkin
Dado que quero criar um novo usuário
Quando faço uma requisição POST para /api/user/create com o campo "name" = null
Então o sistema deve retornar um erro com status 400
E a mensagem de erro deve ser "invalid data!"
```

#### 3. Criar usuário sem atributo email (obrigatório)
```gherkin
Dado que quero criar um novo usuário
Quando faço uma requisição POST para /api/user/create sem enviar o atributo "email"
Então o sistema deve retornar um erro com status 400
E a mensagem de erro deve ser "invalid data!"
```

#### 4. Criar usuário com email igual a null
```gherkin
Dado que quero criar um novo usuário
Quando faço uma requisição POST para /api/user/create com o campo "email" = null
Então o sistema deve retornar um erro com status 400
E a mensagem de erro deve ser "invalid data!"
```

#### 5. Criar usuário sem atributo companies (obrigatório)
```gherkin
Dado que quero criar um novo usuário
Quando faço uma requisição POST para /api/user/create sem enviar o atributo "companies"
Então o sistema deve retornar um erro com status 400
E a mensagem de erro deve ser "invalid data!"
```

#### 6. Criar usuário com companies vazio (array vazio)
```gherkin
Dado que quero criar um novo usuário
Quando faço uma requisição POST para /api/user/create com o campo "companies" = []
Então o sistema deve retornar um erro com status 500
E a mensagem deve indicar um erro interno do servidor
```

#### 7. Criar dois usuários diferentes com o mesmo email
```gherkin
Dado que já existe um usuário com o email "user@example.com"
Quando faço uma requisição POST para /api/user/create com um novo usuário também com o email "user@example.com"
Então o sistema deve retornar um erro com status 400
E a mensagem deve indicar que o email já está em uso
```

#### 8. Criar novo usuário com sucesso (status 201)
```gherkin
Dado que quero criar um novo usuário
Quando faço uma requisição POST para /api/user/create com todos os campos obrigatórios preenchidos corretamente
Então o sistema deve retornar um erro com status 200 (ao invés de 201 conforme documentado)
E o header "content-type" deve incluir "application/json"
E o usuário deve ser criado no banco de dados
```

#### 9. Criar novo usuário com uma empresa
```gherkin
Dado que quero criar um usuário associado a uma empresa
Quando faço uma requisição POST para /api/user/create com todos os campos preenchidos e companies = [1]
Então o usuário deve ser criado com sucesso
E quando consulto o usuário pelo ID, a empresa deve ser retornada com no máximo 14 caracteres
```

#### 10. Criar novo usuário com múltiplas empresas
```gherkin
Dado que quero criar um usuário associado a múltiplas empresas
Quando faço uma requisição POST para /api/user/create com companies = [1, 4, 5]
Então o usuário deve ser criado com sucesso
E quando consulto o usuário pelo ID, as empresas devem ser retornadas (truncadas a 14 caracteres)
```

### Update User (PATCH /api/user/{id}/update)

#### 11. Atualizar usuário existente
```gherkin
Dado que existe um usuário criado com ID específico
Quando faço uma requisição PATCH para /api/user/{id}/update com novos dados
Então o sistema não deve retornar status 500
E o usuário deve ser atualizado (ou tentar atualizar corretamente)
```

### Get User (GET endpoints)

#### 12. Buscar todos os usuários
```gherkin
Dado que existem usuários no banco de dados
Quando faço uma requisição GET para /api/user
Então o sistema deve retornar status 200
E a resposta deve ser um array
E cada usuário deve conter os campos: id_user, name, email, companies, show
```

#### 13. Buscar usuário existente por ID
```gherkin
Dado que existe um usuário com ID específico
Quando faço uma requisição GET para /api/user/{id}
Então o sistema deve retornar status 200
E a resposta deve conter os dados coretos do usuário
E o campo "companies" deve estar nos dados (porém truncado a 14 caracteres)
```

#### 14. Buscar usuário inexistente por ID
```gherkin
Dado que não existe um usuário com ID "9999"
Quando faço uma requisição GET para /api/user/9999
Então o sistema deve retornar status 404
E a mensagem deve ser "requested data not found!"
```

#### 15. Mostrar todas as empresas do usuário
```gherkin
Dado que existe um usuário associado a múltiplas empresas (companies = [1, 4, 5])
Quando faço uma requisição GET para /api/user/{id}
Então as empresas devem ser retornadas (porém truncadas a 14 caracteres com reticências)
```

### Delete User (DELETE /api/user/{id}/delete)

#### 16. Deletar usuário existente (soft delete)
```gherkin
Dado que existe um usuário com ID específico e show = "1"
Quando faço uma requisição DELETE para /api/user/{id}/delete
Então o sistema deve retornar status 200
E a mensagem deve ser "data deleted successfully!"
E o campo "show" do usuário deve ser atualizado para "0"
E o usuário não deve aparecer mais nas listagens
```

---

## Cenários de Teste - Company API

### Create Company (POST /api/company/create)

#### 1-6. Criar empresa sem atributos obrigatórios
```gherkin
Cenários para: name (obrigatório), cnpj (obrigatório), adress (obrigatório)

Dado que quero criar uma nova empresa
Quando faço uma requisição POST para /api/company/create sem enviar [name/cnpj/adress]
Então o sistema deve retornar um erro com status 400
E a mensagem deve ser "invalid data!"
```

#### 7-8. Criar empresa com atributos nulos
```gherkin
Cenários para: name = null, cnpj = null, adress = null

Dado que quero criar uma nova empresa
Quando faço uma requisição POST para /api/company/create com [name/cnpj/adress] = null
Então o sistema deve retornar um erro com status 400
E a mensagem deve ser "invalid data!"
```

#### 9-20. Validação de campos obrigatórios no endereço
```gherkin
Cenários para cada campo: cep, country, state, city, street, number, district

Dado que quero criar uma nova empresa
Quando faço uma requisição POST para /api/company/create sem os campos obrigatórios de endereço
Então o sistema deve retornar um erro com status 400
E a mensagem deve ser "invalid data!"

Quando faço uma requisição POST para /api/company/create com campos de endereço = null
Então o sistema deve retornar um erro com status 400
```

#### 21. Criar empresa com endereço vazio (address: {})
```gherkin
Dado que quero criar uma nova empresa
Quando faço uma requisição POST para /api/company/create com adress = {}
Então o sistema deve retornar um erro com status 500
```

#### 22. Criar duas empresas diferentes com o mesmo CNPJ
```gherkin
Dado que já existe uma empresa com CNPJ "12345678901234"
Quando faço uma requisição POST para /api/company/create com uma nova empresa também com CNPJ "12345678901234"
Então o sistema deve retornar um erro com status 400
```

#### 23. Criar nova empresa com sucesso (status 201)
```gherkin
Dado que quero criar uma nova empresa
Quando faço uma requisição POST para /api/company/create com todos os campos preenchidos corretamente
Então o sistema deve retornar status 201
E o header "content-type" deve incluir "application/json"
E a empresa deve ser criada no banco de dados
```

#### 24. Criar empresa com endereço completo
```gherkin
Dado que quero criar uma empresa com endereço completo
Quando faço uma requisição POST para /api/company/create com todos os campos de endereço
Então a empresa deve ser criada com sucesso (status 201)
E os dados devem ser armazenados corretamente
```

### Update Company (PATCH /api/company/{id}/update)

#### 25. Atualizar empresa existente
```gherkin
Dado que existe uma empresa criada com ID específico
Quando faço uma requisição PATCH para /api/company/{id}/update com novos dados
Então o sistema não deve retornar status 500
E a empresa deve ser atualizada (ou tentar atualizar corretamente)
```

### Get Company (GET endpoints)

#### 26. Buscar todas as empresas
```gherkin
Dado que existem empresas no banco de dados
Quando faço uma requisição GET para /api/company
Então o sistema deve retornar status 200
E a resposta deve ser um array
E cada empresa deve conter os campos: id, name, cnpj, show
```

#### 27. Buscar empresa existente por ID
```gherkin
Dado que existe uma empresa com ID específico
Quando faço uma requisição GET para /api/company/{id}
Então o sistema deve retornar status 200
E a resposta deve conter os dados corretos da empresa
```

#### 28. Buscar empresa inexistente por ID
```gherkin
Dado que não existe uma empresa com ID "9999"
Quando faço uma requisição GET para /api/company/9999
Então o sistema deve retornar status 404
E a mensagem deve ser "requested data not found!"
```

### Delete Company (DELETE /api/company/{id}/delete)

#### 29. Deletar empresa existente (soft delete)
```gherkin
Dado que existe uma empresa com ID específico e show = "1"
Quando faço uma requisição DELETE para /api/company/{id}/delete
Então o sistema deve retornar status 200
E a mensagem deve ser "data deleted successfully!"
E o campo "show" da empresa deve ser atualizado para "0"
```

---

## Bugs e Inconsistências Encontrados

### 🐛 Bugs Relacionados com a Controller de User

#### Documentação (API Docs)
- **Bug:** Documentação está mostrando o campo como "e-mail" quando o código só aceita como "email"
- **Impacto:** Desenvolvedores podem usar o campo documentado ("e-mail") em suas integrações, causando erros

#### Truncamento de Dados - Companies
- **Bug:** Os métodos CreateUser, GetAllUsers e GetUserById estão retornando apenas 14 caracteres do atributo companies e adicionam reticências no final
- **Exemplo:** "QA Station, Compliance..." (truncado)
- **Impacto:** Impossível validar completamente usuários com:
  - Mais de uma company (nome completo fica truncado)
  - Company com nome extenso
  - ImpossibilitandoValidações de negócio

#### CreateUser - Status Code Incorreto
- **Bug:** Documentação informa que o endpoint retorna 201, mas está retornando 200
- **Esperado:** HTTP 201 Created
- **Atual:** HTTP 200 OK
- **Impacto:** Não está seguindo padrões RESTful

#### CreateUser - Validação de Null em Campos Obrigatórios
- **Bug:** Ao tentar criar usuário com "name": null ou "email": null, está criando o usuário corretamente com os campos vazios (Ex: "")
- **Esperado:** Rejeitar com erro 400 "invalid data!"
- **Impacto:** Dados inválidos sendo persistidos no banco de dados

#### CreateUser - Companies Vazio
- **Bug:** Ao tentar criar usuário com "companies": [], está retornando 500 Internal Server Error
- **Esperado:** Retornar erro 400 "invalid data!"
- **Impacto:** Servidor retorna erro genérico em vez de mensagem clara de validação

#### CreateUser - Duplicidade de Email
- **Bug:** Está sendo possível criar mais de um usuário com o mesmo email
- **Esperado:** Rejeitar com erro 400 "email already exists" ou similar
- **Impacto:** Violação de regra de negócio, dados duplicados

#### GetAllUsers - Soft Delete Inconsistente
- **Bug:** Todos os usuários estão sendo atualizados para 'show' com valor 0, mas ainda assim continuam sendo retornados
- **Esperado:** Usuários com show = "0" não deveriam ser retornados
- **Impacto:** Usuários "deletados" aparecem nas listagens

#### GetUserById - Espaço Adicional no Nome da Companhia
- **Bug:** GetUserById está retornando o nome da companhia do usuário com um espaço na frente do nome
- **Exemplo:** " QA Station" (com espaço no início)
- **Impacto:** Dificuldade em validações de string, exibição incorreta na UI

#### UpdateUser - TypeError (Obrigatórios Nulos)
- **Bug:** O endpoint de update chama ValidateBody sem informar obligatoryParams, fazendo com que ele seja null. A função executa array_intersect() com esse valor, mas o método exige um array, causando um TypeError
- **Retorno:** 500 Internal Server Error em vez de tratar a requisição corretamente
- **Impacto:** Update pode falhar sem mensagem de erro clara

---

### 🐛 Bugs Relacionados com a Controller de Company

#### Documentação (API Docs)
- **Bug 1:** Documentação está mostrando o campo como "street_location" quando o código só aceita como "street"
- **Impacto:** Desenvolvedores usarão "street_location" conforme documentado, causando erro 400

- **Bug 2:** Na documentação está faltando o campo "state" dentro de "address"
- **Impacto:** Desenvolvedores podem não saber que o campo é obrigatório

#### CreateCompany - Validação de Null em Campos Obrigatórios
- **Bug:** Ao tentar criar company com campos "name", "email", "cep", "country", "state", "city", "street", "number", "district" sendo null, está criando a company corretamente com os campos vazios (Ex: "")
- **Esperado:** Rejeitar com erro 400 "invalid data!"
- **Impacto:** Dados inválidos sendo persistidos

#### CreateCompany - Endereço Vazio
- **Bug:** Ao tentar criar company com "address": {}, está retornando 500 Internal Server Error
- **Esperado:** Retornar erro 400 "invalid data!"
- **Impacto:** Servidor retorna erro genérico

#### CreateCompany - Duplicidade de CNPJ
- **Bug:** Está sendo possível criar mais de uma company com o mesmo CNPJ
- **Esperado:** Rejeitar com erro 400 "cnpj already exists" ou similar
- **Impacto:** Violação de regra de negócio

#### UpdateCompany - TypeError (Obrigatórios Nulos)
- **Bug:** O endpoint de update chama ValidateBody sem informar obligatoryParams, fazendo com que ele seja null. A função executa array_intersect() com esse valor, mas o método exige um array, causando um TypeError
- **Retorno:** 500 Internal Server Error em vez de tratar a requisição corretamente
- **Impacto:** Update pode falhar sem mensagem de erro clara

---

## 📊 Resumo de Bugs Encontrados

| Categoria | Total | Severidade |
|-----------|-------|-----------|
| Documentação | 3 | Média |
| Validação de Dados | 8 | Alta |
| Status Code | 1 | Média |
| Lógica de Negócio | 4 | Alta |
| Truncamento de Dados | 1 | Alta |
| Tratamento de Erro | 4 | Alta |
| **TOTAL** | **21** | - |

---

## 🔧 Como Reproduzir os Bugs

1. Execute os testes de API:
```bash
npm run cypress:run:api
```

2. Verifique o relatório gerado:
```bash
npm run allure:open
```

Os bugs podem ser visualizados durante a execução dos testes automatizados através dos assertions que falham ou comportamentos inesperados.

