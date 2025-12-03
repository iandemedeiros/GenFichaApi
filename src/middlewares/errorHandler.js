import { isCelebrateError } from "celebrate";

export function errorHandler(err, req, res, next) {
  if (isCelebrateError(err)) {
    console.error("Erro de validação Joi:", JSON.stringify(Object.fromEntries(err.details.entries()), null, 2));
    return res.status(400).json({ message: "Validation failed", validation: Object.fromEntries(err.details.entries()) });
  }

  const status = err.status || err.statusCode || 500;
  const message = err.message || "Erro interno. Contate o administrador do sistema.";

  const payload = { message };
  if (process.env.NODE_ENV !== "production") {
    payload.stack = err.stack;
  }

  return res.status(status).json(payload);
}
