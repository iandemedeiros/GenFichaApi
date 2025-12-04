import {
  magiasDoSistema,
  habilidadesDoSistema,
  itensDoSistema,
  associarEntidade,
  desassociarEntidade,
} from "../services/ligacoesService.js";

export async function listarMagias(req, res) {
  const { idSistema } = req.params;
  const data = await magiasDoSistema(idSistema);
  return res.json(data);
}

export async function listarHabilidades(req, res) {
  const { idSistema } = req.params;
  const data = await habilidadesDoSistema(idSistema);
  return res.json(data);
}

export async function listarItens(req, res) {
  const { idSistema } = req.params;
  const data = await itensDoSistema(idSistema);
  return res.json(data);
}

// --- Magias ---
export async function associarMagiaSistema(req, res) {
  const { idSistema } = req.params;
  const { idMagia } = req.body;
  const result = await associarEntidade(idSistema, "magia", idMagia);
  return res.status(201).json(result);
}

export async function desassociarMagiaSistema(req, res) {
  const { idSistema, idMagia } = req.params;
  await desassociarEntidade(idSistema, "magia", idMagia);
  return res.status(204).send();
}

// --- Habilidades ---
export async function associarHabilidadeSistema(req, res) {
  const { idSistema } = req.params;
  const { idHabilidade } = req.body;
  const result = await associarEntidade(idSistema, "habilidade", idHabilidade);
  return res.status(201).json(result);
}

export async function desassociarHabilidadeSistema(req, res) {
  const { idSistema, idHabilidade } = req.params;
  await desassociarEntidade(idSistema, "habilidade", idHabilidade);
  return res.status(204).send();
}

// --- Itens ---
export async function associarItemSistema(req, res) {
  const { idSistema } = req.params;
  const { idItem } = req.body;
  const result = await associarEntidade(idSistema, "item", idItem);
  return res.status(201).json(result);
}

export async function desassociarItemSistema(req, res) {
  const { idSistema, idItem } = req.params;
  await desassociarEntidade(idSistema, "item", idItem);
  return res.status(204).send();
}
