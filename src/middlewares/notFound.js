export function notFoundHandler(req, res, next) {
  return res.status(404).json({ message: "Rota não encontrada" });
}
