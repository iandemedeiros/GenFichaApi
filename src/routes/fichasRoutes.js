import { Router } from "express";
import {
  listarFichas,
  criarFichaHandler,
  obterFichaHandler,
  atualizarFichaHandler,
  removerFichaHandler,
} from "../controllers/fichasController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { validate, Joi, Segments } from "../middlewares/validate.js";

const router = Router();

router.get("/fichas", authMiddleware, listarFichas);

router.post(
  "/fichas",
  authMiddleware,
  validate({
    [Segments.BODY]: Joi.object({
      nome: Joi.string().min(2).max(150).required(),
      idSistema: Joi.number().integer().required(),
    }),
  }),
  criarFichaHandler
);

router.get(
  "/fichas/:id",
  authMiddleware,
  validate({
    [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
  }),
  obterFichaHandler
);

router.put(
  "/fichas/:id",
  authMiddleware,
  validate({
    [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
    [Segments.BODY]: Joi.object({
      nome: Joi.string().min(2).max(150).optional(),
      idSistema: Joi.number().integer().optional(),
    }).min(1),
  }),
  atualizarFichaHandler
);

router.delete(
  "/fichas/:id",
  authMiddleware,
  validate({
    [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
  }),
  removerFichaHandler
);

export default router;
