import { Router } from "express";
import {
  createUser,
  getUser,
  updateUser,
  deleteUser,
  getUserListController
} from "../controllers/usersController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { validate, Joi, Segments } from "../middlewares/validate.js";

const router = Router();

router.post(
  "/usuarios",
  validate({
    [Segments.BODY]: Joi.object({
      nome: Joi.string().min(2).max(120).required(),
      email: Joi.string().email().required(),
      senha: Joi.string().min(6).required(),
    }),
  }),
  createUser
);

router.get(
  "/usuarios",
  authMiddleware,
  getUserListController
);

router.get(
  "/usuarios/:id",
  authMiddleware,
  validate({
    [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
  }),
  getUser
);

router.put(
  "/usuarios/:id",
  authMiddleware,
  validate({
    [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
    [Segments.BODY]: Joi.object({
      nome: Joi.string().min(2).max(120).optional(),
      email: Joi.string().email().optional(),
      senha: Joi.string().min(6).optional(),
    }).min(1),
  }),
  updateUser
);

router.delete(
  "/usuarios/:id",
  authMiddleware,
  validate({
    [Segments.PARAMS]: Joi.object({ id: Joi.number().integer().required() }),
  }),
  deleteUser
);

export default router;
