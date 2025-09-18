# INSTRUÇÕES PARA CONFIGURAÇÃO DO PROJETO

## 1. Crie um arquivo `.env` na raiz com:

```bash
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=policia_db
JWT_SECRET=seu_super_segredo_jwt_aqui_muito_longo_e_complexo
JWT_EXPIRES_IN=1h
NODE_ENV=development
```

## 2. Instale as dependências:

```bash
npm install
```

## 3. Subir o banco com Docker:

```bash
docker-compose up -d
```

## 4. Rodar as migrations:

```bash
npx knex migrate:latest
```

## 5. Rodar os seeds:

```bash
npm run seed:run
```

## 6. Iniciar o servidor:

```bash
npm start
```

## 7. Acessar a aplicação:

- API: http://localhost:3000
- Docs: http://localhost:3000/docs

## 8. Reset completo do banco de dados:

```bash
npm run db:reset
```

# AUTENTICAÇÃO E SEGURANÇA

## Registro de usuário

### Endpoint: POST /users/register

Body (JSON):

```bash
{
    "nome": "Matheus",
    "email": "matheus@example.com",
    "senha": "Senha@123"
}
```

Resposta (201):

```bash
{
    "status": 201,
    "message": "Usuário criado com sucesso",
    "data": {
        "id": 1,
        "nome": "Matheus",
        "email": "matheus@example.com"
    }
}
```

Requisitos da senha:

- Mínimo 8 caracteres
- Pelo menos 1 letra maiúscula
- Pelo menos 1 letra minúscula
- Pelo menos 1 número
- Pelo menos 1 caractere especial

## Login de usuário

### Endpoint: POST /users/login

Body (JSON):

```bash
{
    "email": "matheus@example.com",
    "senha": "Senha@123"
}
```

Resposta (200):

```bash
{
    "access_token": "jwt_token"
}
```

## Envio do token JWT

### As rotas protegidas exigem que o token seja enviado no cabeçalho Authorization no formato:

```bash
Authorization: Bearer <seu_jwt_token>
```

Exemplo com curl:

```bash
curl -H "Authorization: Bearer seu_token_jwt" http://localhost:3000/agents
```

## Logout de usuário

### Endpoint: POST /users/logout

### Authorization: Bearer <seu_jwt_token>

Resposta (200):

```bash
{
    "status": 200,
    "message": "Logout realizado com sucesso"
}
```

## Dados do usuário

### Endpoint: GET /users/me

### Authorization: Bearer <seu_jwt_token>

Resposta (200):

```bash
{
    "status": 200,
    "data": {
        "id": 1,
        "nome": "Matheus",
        "email": "matheus@example.com"
    }
}
```

## Exclusão de usuário

### Endpoint: DELETE /users/:id

### Authorization: Bearer <seu_jwt_token>

## Fluxo de autenticação

- O usuário se registra em /users/register.
- Faz login em /users/login e recebe um JWT.
- Para acessar rotas protegidas, inclui o JWT no header Authorization.
- Para logout, basta chamar /users/logout (com token válido). O cliente remove o token.
- Para renovar, cliente deve fazer login novamente.

## Endpoints Protegidos (Requerem Token JWT)

GET    /agents          - Lista todos os agentes
GET    /agents/:id      - Obtém um agente específico
POST   /agents          - Cria novo agente
PUT    /agents/:id      - Atualiza todos os dados
PATCH  /agents/:id      - Atualização parcial
DELETE /agents/:id      - Remove agente
GET    /cases           - Lista todos os casos
GET    /cases/:id       - Obtém caso específico
POST   /cases           - Cria novo caso
PUT    /cases/:id       - Atualiza todos os dados
PATCH  /cases/:id       - Atualização parcial
DELETE /cases/:id       - Remove caso
POST   /users/logout    - Logout do usuário autenticado
GET    /users/me        - Dados do usuário autenticado
DELETE /users/:id       - Excluir usuário

## Endpoints Públicos (Não requerem autenticação)

POST  /users/register   - Registrar novo usuário
POST  /users/login      - Login de usuário
GET   /docs             - Documentação Swagger