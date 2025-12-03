import { Router } from "express";
import {
  listarMagias,
  listarHabilidades,
  listarItens,
} from "../controllers/ligacoesController.js";
import { validate, Joi, Segments } from "../middlewares/validate.js";

const router = Router();

const paramsSchema = {
  [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
};

router.get("/sistemas/:id/magias", validate(paramsSchema), listarMagias);
router.get(
  "/sistemas/:id/habilidades",
  validate(paramsSchema),
  listarHabilidades
);
router.get("/sistemas/:id/itens", validate(paramsSchema), listarItens);

export default router;
