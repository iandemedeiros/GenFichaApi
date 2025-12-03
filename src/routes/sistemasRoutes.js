import { Router } from "express";
import {
  listar,
  obter,
  criar,
  atualizar,
  remover,
} from "../controllers/sistemasController.js";
import { authMiddleware, requireRole } from "../middlewares/authMiddleware.js";
import { validate, Joi, Segments } from "../middlewares/validate.js";

const router = Router();

router.get("/sistemas", listar);
router.get(
  "/sistemas/:id",
  validate({
    [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
  }),
  obter
);

router.post(
  "/sistemas",
  authMiddleware,
  requireRole("admin"),
  validate({
    [Segments.BODY]: Joi.object({
      nome: Joi.string().min(2).max(150).required(),
      pdf: Joi.string().max(255).allow("", null).optional(),
    }),
  }),
  criar
);

router.put(
  "/sistemas/:id",
  authMiddleware,
  requireRole("admin"),
  validate({
    [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
    [Segments.BODY]: Joi.object({
      nome: Joi.string().min(2).max(150).optional(),
      pdf: Joi.string().max(255).allow("", null).optional(),
    }).min(1),
  }),
  atualizar
);

router.delete(
  "/sistemas/:id",
  authMiddleware,
  requireRole("admin"),
  validate({
    [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
  }),
  remover
);

export default router;
