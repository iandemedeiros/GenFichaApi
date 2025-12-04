import * as magiasService from "../services/magiasService.js";

export async function listar(req, res) {
  const data = await magiasService.listarMagiasComSistemas();
  return res.json(data);
}

export async function obter(req, res) {
  const { id } = req.params;
  const data = await magiasService.obterMagia(id);
  return res.json(data);
}

export async function buscar(req, res) {
  const { nome, limit } = req.query;
  const data = await magiasService.buscarMagias(nome, limit);
  return res.json(data);
}

export async function criar(req, res) {
  const data = await magiasService.criarMagia(req.body);
  return res.status(201).json(data);
}

export async function atualizar(req, res) {
  const { id } = req.params;
  const data = await magiasService.atualizarMagia(id, req.body);
  return res.json(data);
}

export async function remover(req, res) {
  const { id } = req.params;
  await magiasService.removerMagia(id);
  return res.status(204).send();
}