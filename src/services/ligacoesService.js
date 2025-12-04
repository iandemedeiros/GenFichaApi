import { findSistemaById } from "../repositories/sistemasRepository.js";
import { findMagiaById } from "../repositories/magiasRepository.js";
import { findHabilidadeById } from "../repositories/habilidadesRepository.js";
import { findItemById } from "../repositories/itensRepository.js";
import {
  listMagiasBySistema,
  listHabilidadesBySistema,
  listItensBySistema,
  addMagiaToSistema,
  removeMagiaFromSistema,
  addHabilidadeToSistema,
  removeHabilidadeFromSistema,
  addItemToSistema,
  removeItemFromSistema,
} from "../repositories/ligacoesRepository.js";
import { AppError } from "./AppError.js";

async function ensureSistema(idSistema) {
  const sistema = await findSistemaById(idSistema);
  if (!sistema) {
    throw new AppError("Sistema não encontrado", 404);
  }
  return sistema;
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

// --- Funções Genéricas de Associação ---

const entityConfig = {
  magia: {
    findFn: findMagiaById,
    addFn: addMagiaToSistema,
    removeFn: removeMagiaFromSistema,
    name: "Magia",
  },
  habilidade: {
    findFn: findHabilidadeById,
    addFn: addHabilidadeToSistema,
    removeFn: removeHabilidadeFromSistema,
    name: "Habilidade",
  },
  item: {
    findFn: findItemById,
    addFn: addItemToSistema,
    removeFn: removeItemFromSistema,
    name: "Item",
  },
};

export async function associarEntidade(idSistema, entityType, entityId) {
  await ensureSistema(idSistema);
  const config = entityConfig[entityType];
  if (!config) {
    throw new AppError("Tipo de entidade inválido", 400);
  }

  const entity = await config.findFn(entityId);
  if (!entity) {
    throw new AppError(`${config.name} não encontrada`, 404);
  }

  await config.addFn(idSistema, entityId);
  return { message: `${config.name} associada com sucesso!` };
}

export async function desassociarEntidade(idSistema, entityType, entityId) {
  await ensureSistema(idSistema);
  const config = entityConfig[entityType];
  if (!config) {
    throw new AppError("Tipo de entidade inválido", 400);
  }
  await config.removeFn(idSistema, entityId);
  return { message: `${config.name} desassociada com sucesso!` };
}
