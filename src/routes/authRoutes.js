import { Router } from "express";
import { login } from "../controllers/authController.js";
import { validate, Joi, Segments } from "../middlewares/validate.js";

const router = Router();

router.post(
  "/login",
  validate({
    [Segments.BODY]: Joi.object({
      email: Joi.string().email().required(),
      senha: Joi.string().min(6).required(),
    }),
  }),
  login
);

export default router;
