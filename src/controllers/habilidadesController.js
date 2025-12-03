import {
  listarHabilidades,
  obterHabilidade,
  buscarHabilidades,
  criarHabilidade,
  atualizarHabilidade,
  removerHabilidade,
} from "../services/habilidadesService.js";

export async function listar(req, res) {
  const habilidades = await listarHabilidades();
  return res.json(habilidades);
}

export async function obter(req, res) {
  const habilidade = await obterHabilidade(req.params.id);
  return res.json(habilidade);
}

export async function buscar(req, res) {
  const { nome = "", limit } = req.query;
  const habilidades = await buscarHabilidades(nome, limit);
  return res.json(habilidades);
}

export async function criar(req, res) {
  const habilidade = await criarHabilidade(req.body);
  return res.status(201).json(habilidade);
}

export async function atualizar(req, res) {
  const habilidade = await atualizarHabilidade(req.params.id, req.body);
  return res.json(habilidade);
}

export async function remover(req, res) {
  await removerHabilidade(req.params.id);
  return res.status(204).send();
}
