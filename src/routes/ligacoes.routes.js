import { Router } from "express";
import * as ligacoesController from "../controllers/ligacoesController.js";
import { authMiddleware, requireRole } from "../middlewares/authMiddleware.js";
import { validate, Joi, Segments } from "../middlewares/validate.js";

const ligacoesRouter = Router();

// --- Esquemas de Validação ---
const listSchema = {
  [Segments.PARAMS]: Joi.object({
    idSistema: Joi.number().integer().required(),
  }),
};

const associateMagiaSchema = {
  [Segments.PARAMS]: Joi.object({
    idSistema: Joi.number().integer().required(),
  }),
  [Segments.BODY]: Joi.object({
    idMagia: Joi.number().integer().required(),
  }),
};

const associateHabilidadeSchema = {
  [Segments.PARAMS]: Joi.object({
    idSistema: Joi.number().integer().required(),
  }),
  [Segments.BODY]: Joi.object({
    idHabilidade: Joi.number().integer().required(),
  }),
};

const associateItemSchema = {
  [Segments.PARAMS]: Joi.object({
    idSistema: Joi.number().integer().required(),
  }),
  [Segments.BODY]: Joi.object({
    idItem: Joi.number().integer().required(),
  }),
};

const disassociateSchema = {
  [Segments.PARAMS]: Joi.object({
    idSistema: Joi.number().integer().required(),
    idMagia: Joi.number().integer().optional(),
    idHabilidade: Joi.number().integer().optional(),
    idItem: Joi.number().integer().optional(),
  }),
};

// --- Rotas para listar ---
// GET /api/sistemas/:idSistema/magias
ligacoesRouter.get(
  "/sistemas/:idSistema/magias",
  validate(listSchema),
  ligacoesController.listarMagias
);
// GET /api/sistemas/:idSistema/habilidades
ligacoesRouter.get(
  "/sistemas/:idSistema/habilidades",
  validate(listSchema),
  ligacoesController.listarHabilidades
);
// GET /api/sistemas/:idSistema/itens
ligacoesRouter.get(
  "/sistemas/:idSistema/itens",
  validate(listSchema),
  ligacoesController.listarItens
);

// --- Rotas para associar (POST) ---
// POST /api/sistemas/:idSistema/magias
ligacoesRouter.post(
  "/sistemas/:idSistema/magias",
  authMiddleware,
  requireRole("admin"),
  validate(associateMagiaSchema),
  ligacoesController.associarMagiaSistema
);
// POST /api/sistemas/:idSistema/habilidades
ligacoesRouter.post(
  "/sistemas/:idSistema/habilidades",
  authMiddleware,
  requireRole("admin"),
  validate(associateHabilidadeSchema),
  ligacoesController.associarHabilidadeSistema
);
// POST /api/sistemas/:idSistema/itens
ligacoesRouter.post(
  "/sistemas/:idSistema/itens",
  authMiddleware,
  requireRole("admin"),
  validate(associateItemSchema),
  ligacoesController.associarItemSistema
);

// --- Rotas para desassociar (DELETE) ---
ligacoesRouter.delete(
  "/sistemas/:idSistema/magias/:idMagia",
  authMiddleware,
  requireRole("admin"),
  validate(disassociateSchema),
  ligacoesController.desassociarMagiaSistema
);
ligacoesRouter.delete(
  "/sistemas/:idSistema/habilidades/:idHabilidade",
  authMiddleware,
  requireRole("admin"),
  validate(disassociateSchema),
  ligacoesController.desassociarHabilidadeSistema
);
ligacoesRouter.delete(
  "/sistemas/:idSistema/itens/:idItem",
  authMiddleware,
  requireRole("admin"),
  validate(disassociateSchema),
  ligacoesController.desassociarItemSistema
);

export default ligacoesRouter;