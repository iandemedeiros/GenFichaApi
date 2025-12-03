import { Router } from "express";
import {
  listar,
  obter,
  buscar,
  criar,
  atualizar,
  remover,
} from "../controllers/itensController.js";
import { authMiddleware, requireRole } from "../middlewares/authMiddleware.js";
import { validate, Joi, Segments } from "../middlewares/validate.js";

const router = Router();

router.get("/itens", listar);

router.get(
  "/itens/buscar",
  validate({
    [Segments.QUERY]: Joi.object({
      nome: Joi.string().allow("").default(""),
      limit: Joi.number().integer().min(1).max(100).optional(),
    }),
  }),
  buscar
);

router.get(
  "/itens/:id",
  validate({
    [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
  }),
  obter
);

router.post(
  "/itens",
  authMiddleware,
  requireRole("admin"),
  validate({
    [Segments.BODY]: Joi.object({
      nome: Joi.string().min(2).max(150).required(),
      descricao: Joi.string().allow("", null).optional(),
      idAtributo: Joi.number().integer().allow(null).optional(),
    }),
  }),
  criar
);

router.put(
  "/itens/:id",
  authMiddleware,
  requireRole("admin"),
  validate({
    [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
    [Segments.BODY]: Joi.object({
      nome: Joi.string().min(2).max(150).optional(),
      descricao: Joi.string().allow("", null).optional(),
      idAtributo: Joi.number().integer().allow(null).optional(),
    }).min(1),
  }),
  atualizar
);

router.delete(
  "/itens/:id",
  authMiddleware,
  requireRole("admin"),
  validate({
    [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
  }),
  remover
);

export default router;
