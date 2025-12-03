# GenFicha API

API RESTful para geração e gerenciamento de fichas de RPG. Desenvolvida em Node.js com MySQL, JWT para autenticação e Swagger para documentação.

## Stack
- Node.js (Express)
- MySQL (mysql2/promise)
- Auth: JWT + bcrypt
- Validação: celebrate/Joi
- Swagger: swagger-jsdoc + swagger-ui-express

## Estrutura (src/)
- `config`: env, swagger
- `db`: conexão MySQL
- `routes`: rotas agrupadas por domínio
- `controllers`: orquestram serviços e HTTP
- `services`: regras de negócio e validações
- `repositories`: consultas SQL
- `middlewares`: auth, validação, erros, 404
- `utils`: helpers de senha e token

## Pré-requisitos
- Node.js 18+
- MySQL com tabelas já criadas conforme especificado (usuario, ficha, sistema, habilidade, magia, item, sistema_habilidade, sistema_magia, sistema_item). Campo `ficha.nome` é usado.

## Configuração
1) Copie o `.env.example` para `.env` e ajuste:
```
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=genficha
JWT_SECRET=changeme
JWT_EXPIRES_IN=1h
ADMIN_EMAILS=admin@example.com
```
- `ADMIN_EMAILS`: lista de e-mails (separados por vírgula) que terão perfil admin.

## Instalação
```bash
npm install
```

## Execução
- Dev (com reload): `npm run dev`
- Produção: `npm start`

A API sobe em `http://localhost:3000` (ajuste conforme `PORT`).

## Documentação Swagger
- Disponível em: `http://localhost:3000/api/docs`

## Endpoints principais
- Autenticação: `POST /api/login`
- Usuários: `POST /api/usuarios`, `GET/PUT/DELETE /api/usuarios/:id`
- Fichas: `GET/POST /api/fichas`, `GET/PUT/DELETE /api/fichas/:id`
- Sistemas: `GET /api/sistemas`, `GET /api/sistemas/:id`, CRUD admin em `/api/sistemas`
- Magias/Habilidades/Itens: CRUD + busca (`/buscar?nome=`), admins para POST/PUT/DELETE
- Ligações por sistema: `GET /api/sistemas/:id/magias|habilidades|itens`

## Notas
- JWT Bearer obrigatório para rotas protegidas; admins são reconhecidos por `ADMIN_EMAILS`.
- Não há migrations ou create tables: o banco deve existir previamente.
"# ApiGenFicha"  
"# ApiGenFicha"  
