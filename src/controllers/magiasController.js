import {
  listarMagias,
  obterMagia,
  buscarMagias,
  criarMagia,
  atualizarMagia,
  removerMagia,
} from "../services/magiasService.js";

export async function listar(req, res) {
  const magias = await listarMagias();
  return res.json(magias);
}

export async function obter(req, res) {
  const magia = await obterMagia(req.params.id);
  return res.json(magia);
}

export async function buscar(req, res) {
  const { nome = "", limit } = req.query;
  const magias = await buscarMagias(nome, limit);
  return res.json(magias);
}

export async function criar(req, res) {
  const magia = await criarMagia(req.body);
  return res.status(201).json(magia);
}

export async function atualizar(req, res) {
  const magia = await atualizarMagia(req.params.id, req.body);
  return res.json(magia);
}

export async function remover(req, res) {
  await removerMagia(req.params.id);
  return res.status(204).send();
}
