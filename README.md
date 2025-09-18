# WebTech Journey (Parte 2) - Backend - 2025

Este projeto fez parte do programa **Backend Journey**, promovido pela **WebTech Network** da **PUC Minas** em parceria com a **LEVTY**.

Trata-se de uma **API REST** para o Departamento de Polícia, que permite o cadastro e gerenciamento de agentes policiais e casos relacionados. A aplicação foi desenvolvida com **Node.js** e **Express.js**, integrada a um banco de dados **PostgreSQL** em ambiente containerizado com **Docker**. O projeto também implementa autenticação via **JWT**, criptografia de senhas com **bcrypt.js**, gerenciamento de migrations e seeds por meio do **Knex.js**, e documentação completa dos endpoints utilizando **Swagger**.

## Estrutura do Projeto
  - police-api/
    - package.json
    - server.js
    - knexfile.js
    - .env
    - routes/
      - agentsRoutes.js 
      - casesRoutes.js
      - usersRoutes.js
    - controllers/
      - agentsController.js 
      - casesController.js
      - usersController.js
    - repositories/
      - agentsRepository.js
      - casesRepository.js
      - usersRepository.js
    - middlewares/
      - authMiddleware.js
    - db/
      - migrations/
        - migration.js
      - seeds/
        - agents.js
        - cases.js
        - users.js
      db.js
    - utils/
      - errorHandler.js
    - docs/
      - swagger.js

## Endpoints - Autenticação (/users)
1. POST   /users/register      - Registrar novo usuário
2. POST   /users/login         - Login de usuário
3. POST   /users/logout        - Logout do usuário autenticado
4. GET    /users/me            - Dados do usuário autenticado
5. DELETE /users/:id           - Excluir usuário

Autenticação:
As rotas protegidas utilizam JWT (JSON Web Token).
```bash
O token deve ser enviado no header:
```

## Endpoints - Agentes Policiais (/agents)
1. GET    /agents          - Lista todos os agentes
2. GET    /agents/:id      - Obtém um agente específico
3. POST   /agents          - Cria novo agente
4. PUT    /agents/:id      - Atualiza todos os dados
5. PATCH  /agents/:id      - Atualização parcial
6. DELETE /agents/:id      - Remove agente

## Endpoints - Casos Policiais (/cases)
1. GET    /cases            - Lista todos os casos
2. GET    /cases/:id        - Obtém caso específico
3. POST   /cases            - Cria novo caso
4. PUT    /cases/:id        - Atualiza todos os dados
5. PATCH  /cases/:id        - Atualização parcial
6. DELETE /cases/:id        - Remove caso

## Tecnologias Utilizadas
- Node.js  
- Express  
- PostgreSQL  
- Docker 
- Knex.js 
- Swagger
- JWT

## Como Executar o Projeto
### 1. Crie um arquivo `.env` na raiz com:
```bash
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=policia_db
JWT_SECRET=seu_super_segredo_jwt_aqui_muito_longo_e_complexo
JWT_EXPIRES_IN=1h
NODE_ENV=development
```

### 2. Instale as dependências:
```bash
npm install
```

### 3. Subir o banco com Docker:
```bash
docker-compose up -d
```

### 4. Rodar as migrations:
```bash
npx knex migrate:latest
```

### 5. Rodar os seeds:
```bash
npm run seed:run
```

### 6. Iniciar o servidor:
```bash
npm start
```

### 7. Acessar a aplicação:
- API: http://localhost:3000
- Docs: http://localhost:3000/docs

### 8.  Reset completo do banco de dados:
```bash
npm run db:reset
```

## Fluxo de autenticação
- O usuário se registra em /users/register.
- Faz login em /users/login e recebe um JWT.
- Para acessar rotas protegidas, inclui o JWT no header Authorization.
- Para logout, basta chamar /users/logout (com token válido). O cliente remove o token.
- Para renovar, cliente deve fazer login novamente.