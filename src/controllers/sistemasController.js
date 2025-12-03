import {
  listarSistemas,
  obterSistema,
  criarSistema,
  atualizarSistema,
  removerSistema,
} from "../services/sistemasService.js";

export async function listar(req, res) {
  const sistemas = await listarSistemas();
  return res.json(sistemas);
}

export async function obter(req, res) {
  const sistema = await obterSistema(req.params.id);
  return res.json(sistema);
}

export async function criar(req, res) {
  const sistema = await criarSistema(req.body);
  return res.status(201).json(sistema);
}

export async function atualizar(req, res) {
  const sistema = await atualizarSistema(req.params.id, req.body);
  return res.json(sistema);
}

export async function remover(req, res) {
  await removerSistema(req.params.id);
  return res.status(204).send();
}
