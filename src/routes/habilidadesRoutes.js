import { Router } from "express";
import {
  listar,
  obter,
  buscar,
  criar,
  atualizar,
  remover,
} from "../controllers/habilidadesController.js";
import { authMiddleware, requireRole } from "../middlewares/authMiddleware.js";
import { validate, Joi, Segments } from "../middlewares/validate.js";

const router = Router();

router.get("/habilidades", listar);

router.get(
  "/habilidades/buscar",
  validate({
    [Segments.QUERY]: Joi.object({
      nome: Joi.string().allow("").default(""),
      limit: Joi.number().integer().min(1).max(100).optional(),
    }),
  }),
  buscar
);

router.get(
  "/habilidades/:id",
  validate({
    [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
  }),
  obter
);

router.post(
  "/habilidades",
  authMiddleware,
  requireRole("admin"),
  validate({
    [Segments.BODY]: Joi.object({
      nome: Joi.string().min(2).max(150).required(),
      descricao: Joi.string().allow("", null).optional(),
    }),
  }),
  criar
);

router.put(
  "/habilidades/:id",
  authMiddleware,
  requireRole("admin"),
  validate({
    [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
    [Segments.BODY]: Joi.object({
      nome: Joi.string().min(2).max(150).optional(),
      descricao: Joi.string().allow("", null).optional(),
    }).min(1),
  }),
  atualizar
);

router.delete(
  "/habilidades/:id",
  authMiddleware,
  requireRole("admin"),
  validate({
    [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
  }),
  remover
);

export default router;
