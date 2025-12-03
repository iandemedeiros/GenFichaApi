import {
  listarItens,
  obterItem,
  buscarItens,
  criarItem,
  atualizarItem,
  removerItem,
} from "../services/itensService.js";

export async function listar(req, res) {
  const itens = await listarItens();
  return res.json(itens);
}

export async function obter(req, res) {
  const item = await obterItem(req.params.id);
  return res.json(item);
}

export async function buscar(req, res) {
  const { nome = "", limit } = req.query;
  const itens = await buscarItens(nome, limit);
  return res.json(itens);
}

export async function criar(req, res) {
  const item = await criarItem(req.body);
  return res.status(201).json(item);
}

export async function atualizar(req, res) {
  const item = await atualizarItem(req.params.id, req.body);
  return res.json(item);
}

export async function remover(req, res) {
  await removerItem(req.params.id);
  return res.status(204).send();
}
