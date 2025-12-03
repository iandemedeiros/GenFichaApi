import {
  magiasDoSistema,
  habilidadesDoSistema,
  itensDoSistema,
} from "../services/ligacoesService.js";

export async function listarMagias(req, res) {
  const data = await magiasDoSistema(req.params.id);
  return res.json(data);
}

export async function listarHabilidades(req, res) {
  const data = await habilidadesDoSistema(req.params.id);
  return res.json(data);
}

export async function listarItens(req, res) {
  const data = await itensDoSistema(req.params.id);
  return res.json(data);
}
