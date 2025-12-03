import { verifyToken } from "../utils/token.js";
import { env } from "../config/env.js";

export function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const [scheme, token] = authHeader.split(" ");
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Token ausente ou inválido" });
  }

  try {
    const payload = verifyToken(token);
    const isAdmin =
      payload.isAdmin ||
      env.adminEmails.includes(String(payload.email || "").toLowerCase());
    req.user = { ...payload, isAdmin };
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Token inválido" });
  }
}

export function requireRole(role = "admin") {
  return (req, res, next) => {
    if (!req.user?.isAdmin) {
      return res.status(403).json({ message: "Acesso não autorizado" });
    }
    return next();
  };
}
