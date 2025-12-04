import swaggerJsdoc from "swagger-jsdoc";

const schemas = {
  Usuario: {
    type: "object",
    properties: {
      id: { type: "integer" },
      nome: { type: "string" },
      email: { type: "string" },
    },
  },
  LoginRequest: {
    type: "object",
    required: ["email", "senha"],
    properties: {
      email: { type: "string", format: "email" },
      senha: { type: "string" },
    },
  },
  TokenResponse: {
    type: "object",
    properties: {
      token: { type: "string" },
      isAdmin: { type: "boolean" },
      user: { $ref: "#/components/schemas/Usuario" },
    },
  },
  Sistema: {
    type: "object",
    properties: {
      id: { type: "integer" },
      nome: { type: "string" },
      pdf: { type: "string" },
    },
  },
  Ficha: {
    type: "object",
    properties: {
      id: { type: "integer" },
      nome: { type: "string" },
      idUsuario: { type: "integer" },
      idSistema: { type: "integer" },
      dataCriacao: { type: "string", format: "date-time" },
    },
  },
  Magia: {
    type: "object",
    properties: {
      id: { type: "integer" },
      nome: { type: "string" },
      descricao: { type: "string" },
      sistemas: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "integer" },
            nome: { type: "string" },
          },
        },
      },
    },
  },
  Habilidade: {
    type: "object",
    properties: {
      id: { type: "integer" },
      nome: { type: "string" },
      descricao: { type: "string" },
      sistemas: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "integer" },
            nome: { type: "string" },
          },
        },
      },
    },
  },
  Item: {
    type: "object",
    properties: {
      id: { type: "integer" },
      nome: { type: "string" },
      descricao: { type: "string" },
      sistemas: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "integer" },
            nome: { type: "string" },
          },
        },
      },
    },
  },
  AssociateBody: {
    type: "object",
    description: "Apenas um dos IDs deve ser enviado.",
    properties: {
      idMagia: { type: "integer" },
      idHabilidade: { type: "integer" },
      idItem: { type: "integer" },
    },
    example: {
      idMagia: 1
    }
  },
};

const bearer = [
  {
    bearerAuth: [],
  },
];

const paths = {
  "/api/usuarios": {
    get: {
      tags: ["Usuários"],
      summary: "Lista todos os usuários (apenas admin)",
      security: bearer,
      responses: {
        200: {
          description: "Lista de usuários",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/Usuario" },
              },
            },
          },
        },
        403: { description: "Acesso negado - requer admin" },
      },
    },
    post: {
      tags: ["Usuários"],
      summary: "Cria um novo usuário",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["nome", "email", "senha"],
              properties: {
                nome: { type: "string" },
                email: { type: "string", format: "email" },
                senha: { type: "string" },
              },
            },
          },
        },
      },
      responses: {
        201: { description: "Usuário criado", content: { "application/json": { schema: { $ref: "#/components/schemas/Usuario" } } } },
        409: { description: "E-mail já cadastrado" },
      },
    },
  },
  "/api/login": {
    post: {
      tags: ["Autenticação"],
      summary: "Autentica usuário",
      requestBody: {
        required: true,
        content: { "application/json": { schema: { $ref: "#/components/schemas/LoginRequest" } } },
      },
      responses: {
        200: { description: "Token gerado", content: { "application/json": { schema: { $ref: "#/components/schemas/TokenResponse" } } } },
        401: { description: "Credenciais inválidas" },
      },
    },
  },
  "/api/usuarios/{id}": {
    get: {
      tags: ["Usuários"],
      security: bearer,
      summary: "Obtém usuário logado",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      responses: { 200: { description: "OK", content: { "application/json": { schema: { $ref: "#/components/schemas/Usuario" } } } }, 403: { description: "Acesso negado" } },
    },
    put: {
      tags: ["Usuários"],
      security: bearer,
      summary: "Atualiza usuário",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                nome: { type: "string" },
                email: { type: "string" },
                senha: { type: "string" },
              },
            },
          },
        },
      },
      responses: { 200: { description: "Usuário atualizado" }, 403: { description: "Acesso negado" } },
    },
    delete: {
      tags: ["Usuários"],
      security: bearer,
      summary: "Remove usuário e fichas",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      responses: { 204: { description: "Removido" }, 403: { description: "Acesso negado" } },
    },
  },
  "/api/fichas": {
    get: {
      tags: ["Fichas"],
      security: bearer,
      summary: "Lista fichas do usuário",
      responses: { 200: { description: "OK", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Ficha" } } } } } },
    },
    post: {
      tags: ["Fichas"],
      security: bearer,
      summary: "Cria ficha",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["nome", "idSistema"],
              properties: {
                nome: { type: "string" },
                idSistema: { type: "integer" },
              },
            },
          },
        },
      },
      responses: { 201: { description: "Ficha criada", content: { "application/json": { schema: { $ref: "#/components/schemas/Ficha" } } } } },
    },
  },
  "/api/fichas/{id}": {
    get: {
      tags: ["Fichas"],
      security: bearer,
      summary: "Busca ficha específica",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      responses: { 200: { description: "OK", content: { "application/json": { schema: { $ref: "#/components/schemas/Ficha" } } } }, 403: { description: "Acesso negado" } },
    },
    put: {
      tags: ["Fichas"],
      security: bearer,
      summary: "Atualiza ficha",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                nome: { type: "string" },
                idSistema: { type: "integer" },
              },
            },
          },
        },
      },
      responses: { 200: { description: "Atualizada" } },
    },
    delete: {
      tags: ["Fichas"],
      security: bearer,
      summary: "Remove ficha",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      responses: { 204: { description: "Removida" } },
    },
  },
  "/api/sistemas": {
    get: {
      tags: ["Sistemas"],
      summary: "Lista sistemas",
      responses: { 200: { description: "OK", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Sistema" } } } } } },
    },
    post: {
      tags: ["Sistemas"],
      security: bearer,
      summary: "Cria sistema (admin)",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["nome"],
              properties: {
                nome: { type: "string" },
                pdf: { type: "string" },
              },
            },
          },
        },
      },
      responses: { 201: { description: "Criado" }, 403: { description: "Acesso negado" } },
    },
  },
  "/api/sistemas/{id}": {
    get: {
      tags: ["Sistemas"],
      summary: "Detalha sistema",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      responses: { 200: { description: "OK", content: { "application/json": { schema: { $ref: "#/components/schemas/Sistema" } } } } },
    },
    put: {
      tags: ["Sistemas"],
      security: bearer,
      summary: "Atualiza sistema (admin)",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                nome: { type: "string" },
                pdf: { type: "string" },
              },
            },
          },
        },
      },
      responses: { 200: { description: "Atualizado" } },
    },
    delete: {
      tags: ["Sistemas"],
      security: bearer,
      summary: "Remove sistema (admin)",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      responses: { 204: { description: "Removido" } },
    },
  },
  "/api/magias": {
    get: {
      tags: ["Magias"],
      summary: "Lista magias",
      responses: { 200: { description: "OK", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Magia" } } } } } },
    },
    post: {
      tags: ["Magias"],
      security: bearer,
      summary: "Cria magia e retorna o objeto criado (admin)",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["nome"],
              properties: {
                nome: { type: "string" },
                descricao: { type: "string" },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "Criada",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Magia" } } },
        },
        403: { description: "Acesso negado" },
      },
    },
  },
  "/api/magias/buscar": {
    get: {
      tags: ["Magias"],
      summary: "Busca magias por nome",
      parameters: [
        { name: "nome", in: "query", schema: { type: "string" } },
        { name: "limit", in: "query", schema: { type: "integer", minimum: 1, maximum: 100 } },
      ],
      responses: { 200: { description: "OK" } },
    },
  },
  "/api/magias/{id}": {
    get: {
      tags: ["Magias"],
      summary: "Detalha magia",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      responses: { 200: { description: "OK", content: { "application/json": { schema: { $ref: "#/components/schemas/Magia" } } } } },
    },
    put: {
      tags: ["Magias"],
      security: bearer,
      summary: "Atualiza magia (admin)",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                nome: { type: "string" },
                descricao: { type: "string" },
              },
            },
          },
        },
      },
      responses: { 200: { description: "Atualizada" } },
    },
    delete: {
      tags: ["Magias"],
      security: bearer,
      summary: "Remove magia (admin)",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      responses: { 204: { description: "Removida" } },
    },
  },
  "/api/habilidades": {
    get: {
      tags: ["Habilidades"],
      summary: "Lista habilidades",
      responses: { 200: { description: "OK", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Habilidade" } } } } } },
    },
    post: {
      tags: ["Habilidades"],
      security: bearer,
      summary: "Cria habilidade e retorna o objeto criado (admin)",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["nome"],
              properties: {
                nome: { type: "string" },
                descricao: { type: "string" },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "Criada",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Habilidade" } } },
        },
        403: { description: "Acesso negado" },
      },
    },
  },
  "/api/habilidades/buscar": {
    get: {
      tags: ["Habilidades"],
      summary: "Busca habilidades por nome",
      parameters: [
        { name: "nome", in: "query", schema: { type: "string" } },
        { name: "limit", in: "query", schema: { type: "integer", minimum: 1, maximum: 100 } },
      ],
      responses: { 200: { description: "OK" } },
    },
  },
  "/api/habilidades/{id}": {
    get: {
      tags: ["Habilidades"],
      summary: "Detalha habilidade",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      responses: { 200: { description: "OK", content: { "application/json": { schema: { $ref: "#/components/schemas/Habilidade" } } } } },
    },
    put: {
      tags: ["Habilidades"],
      security: bearer,
      summary: "Atualiza habilidade (admin)",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                nome: { type: "string" },
                descricao: { type: "string" },
              },
            },
          },
        },
      },
      responses: { 200: { description: "Atualizada" } },
    },
    delete: {
      tags: ["Habilidades"],
      security: bearer,
      summary: "Remove habilidade (admin)",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      responses: { 204: { description: "Removida" } },
    },
  },
  "/api/itens": {
    get: {
      tags: ["Itens"],
      summary: "Lista itens",
      responses: { 200: { description: "OK", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Item" } } } } } },
    },
    post: {
      tags: ["Itens"],
      security: bearer,
      summary: "Cria item e retorna o objeto criado (admin)",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["nome"],
              properties: {
                nome: { type: "string" },
                descricao: { type: "string" },
                idAtributo: { type: "integer", nullable: true },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "Criado",
          content: { "application/json": { schema: { $ref: "#/components/schemas/Item" } } },
        },
        403: { description: "Acesso negado" },
      },
    },
  },
  "/api/itens/buscar": {
    get: {
      tags: ["Itens"],
      summary: "Busca itens por nome",
      parameters: [
        { name: "nome", in: "query", schema: { type: "string" } },
        { name: "limit", in: "query", schema: { type: "integer", minimum: 1, maximum: 100 } },
      ],
      responses: { 200: { description: "OK" } },
    },
  },
  "/api/itens/{id}": {
    get: {
      tags: ["Itens"],
      summary: "Detalha item",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      responses: { 200: { description: "OK", content: { "application/json": { schema: { $ref: "#/components/schemas/Item" } } } } },
    },
    put: {
      tags: ["Itens"],
      security: bearer,
      summary: "Atualiza item (admin)",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                nome: { type: "string" },
                descricao: { type: "string" },
                idAtributo: { type: "integer", nullable: true },
              },
            },
          },
        },
      },
      responses: { 200: { description: "Atualizado" } },
    },
    delete: {
      tags: ["Itens"],
      security: bearer,
      summary: "Remove item (admin)",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
      responses: { 204: { description: "Removido" } },
    },
  },
  "/api/sistemas/{idSistema}/magias": {
    get: {
      tags: ["Ligações"],
      summary: "Magias do sistema",
      parameters: [{ name: "idSistema", in: "path", required: true, schema: { type: "integer" } }],
      responses: { 200: { description: "OK" } },
    },
    post: {
      tags: ["Ligações"],
      summary: "Associa uma magia a um sistema (admin)",
      security: bearer,
      parameters: [{ name: "idSistema", in: "path", required: true, schema: { type: "integer" } }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/AssociateBody" },
            examples: {
              default: {
                value: { idMagia: 1 },
              },
            },
          },
        },
      },
      responses: { 201: { description: "Associada" }, 403: { description: "Acesso negado" } },
    },
  },
  "/api/sistemas/{idSistema}/magias/{idMagia}": {
    delete: {
      tags: ["Ligações"],
      summary: "Desassocia uma magia de um sistema (admin)",
      security: bearer,
      parameters: [
        { name: "idSistema", in: "path", required: true, schema: { type: "integer" } },
        { name: "idMagia", in: "path", required: true, schema: { type: "integer" } },
      ],
      responses: { 204: { description: "Desassociada" }, 403: { description: "Acesso negado" } },
    },
  },
  "/api/sistemas/{idSistema}/habilidades": {
    get: {
      tags: ["Ligações"],
      summary: "Habilidades do sistema",
      parameters: [{ name: "idSistema", in: "path", required: true, schema: { type: "integer" } }],
      responses: { 200: { description: "OK" } },
    },
    post: {
      tags: ["Ligações"],
      summary: "Associa uma habilidade a um sistema (admin)",
      security: bearer,
      parameters: [{ name: "idSistema", in: "path", required: true, schema: { type: "integer" } }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/AssociateBody" },
            examples: {
              default: {
                value: { idHabilidade: 1 },
              },
            },
          },
        },
      },
      responses: { 201: { description: "Associada" }, 403: { description: "Acesso negado" } },
    },
  },
  "/api/sistemas/{idSistema}/habilidades/{idHabilidade}": {
    delete: {
      tags: ["Ligações"],
      summary: "Desassocia uma habilidade de um sistema (admin)",
      security: bearer,
      parameters: [
        { name: "idSistema", in: "path", required: true, schema: { type: "integer" } },
        { name: "idHabilidade", in: "path", required: true, schema: { type: "integer" } },
      ],
      responses: { 204: { description: "Desassociada" }, 403: { description: "Acesso negado" } },
    },
  },
  "/api/sistemas/{idSistema}/itens": {
    get: {
      tags: ["Ligações"],
      summary: "Itens do sistema",
      parameters: [{ name: "idSistema", in: "path", required: true, schema: { type: "integer" } }],
      responses: { 200: { description: "OK" } },
    },
    post: {
      tags: ["Ligações"],
      summary: "Associa um item a um sistema (admin)",
      security: bearer,
      parameters: [{ name: "idSistema", in: "path", required: true, schema: { type: "integer" } }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/AssociateBody" },
            examples: {
              default: {
                value: { idItem: 1 },
              },
            },
          },
        },
      },
      responses: { 201: { description: "Associado" }, 403: { description: "Acesso negado" } },
    },
  },
  "/api/sistemas/{idSistema}/itens/{idItem}": {
    delete: {
      tags: ["Ligações"],
      summary: "Desassocia um item de um sistema (admin)",
      security: bearer,
      parameters: [
        { name: "idSistema", in: "path", required: true, schema: { type: "integer" } },
        { name: "idItem", in: "path", required: true, schema: { type: "integer" } },
      ],
      responses: { 204: { description: "Desassociado" }, 403: { description: "Acesso negado" } },
    },
  },
};

const definition = {
  openapi: "3.0.3",
  info: {
    title: "GenFicha API",
    version: "1.0.0",
    description: "API RESTful para gerenciamento de fichas de RPG",
  },
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    schemas,
  },
  security: bearer,
  paths,
};

export const swaggerSpec = swaggerJsdoc({
  definition,
  apis: [],
});
