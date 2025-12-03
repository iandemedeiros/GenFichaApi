import { findSistemaById } from "../repositories/sistemasRepository.js";
import {
  listMagiasBySistema,
  listHabilidadesBySistema,
  listItensBySistema,
} from "../repositories/ligacoesRepository.js";

async function ensureSistema(idSistema) {
  const sistema = await findSistemaById(idSistema);
  if (!sistema) {
    const error = new Error("Sistema não encontrado");
    error.status = 404;
    throw error;
  }
}

export async function magiasDoSistema(idSistema) {
  await ensureSistema(idSistema);
  return listMagiasBySistema(idSistema);
}

export async function habilidadesDoSistema(idSistema) {
  await ensureSistema(idSistema);
  return listHabilidadesBySistema(idSistema);
}

export async function itensDoSistema(idSistema) {
  await ensureSistema(idSistema);
  return listItensBySistema(idSistema);
}
