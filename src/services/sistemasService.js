import {
  listSistemas,
  findSistemaById,
  createSistema,
  updateSistema,
  deleteSistema,
} from "../repositories/sistemasRepository.js";
import { AppError } from "./AppError.js";

export async function listarSistemas() {
  return listSistemas();
}

export async function obterSistema(id) {
  const sistema = await findSistemaById(id);
  if (!sistema) {
    throw new AppError("Sistema não encontrado", 404);
  }
  return sistema;
}

export async function criarSistema(data) {
  return createSistema(data);
}

export async function atualizarSistema(id, data) {
  const sistema = await findSistemaById(id);
  if (!sistema) {
    throw new AppError("Sistema não encontrado", 404);
  }
  return updateSistema(id, data);
}

export async function removerSistema(id) {
  const sistema = await findSistemaById(id);
  if (!sistema) {
    throw new AppError("Sistema não encontrado", 404);
  }
  await deleteSistema(id);
}
