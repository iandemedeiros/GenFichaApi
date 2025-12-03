import {
  getFichasDoUsuario,
  criarFicha,
  obterFicha,
  atualizarFicha,
  removerFicha,
} from "../services/fichasService.js";

export async function listarFichas(req, res) {
  const fichas = await getFichasDoUsuario(req.user.id);
  return res.json(fichas);
}

export async function criarFichaHandler(req, res) {
  const ficha = await criarFicha(req.body, req.user.id);
  return res.status(201).json(ficha);
}

export async function obterFichaHandler(req, res) {
  const ficha = await obterFicha(req.params.id, req.user.id);
  return res.json(ficha);
}

export async function atualizarFichaHandler(req, res) {
  const ficha = await atualizarFicha(req.params.id, req.user.id, req.body);
  return res.json(ficha);
}

export async function removerFichaHandler(req, res) {
  await removerFicha(req.params.id, req.user.id);
  return res.status(204).send();
}
