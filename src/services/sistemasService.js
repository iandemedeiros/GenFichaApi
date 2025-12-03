import {
  listSistemas,
  findSistemaById,
  createSistema,
  updateSistema,
  deleteSistema,
} from "../repositories/sistemasRepository.js";

export async function listarSistemas() {
  return listSistemas();
}

export async function obterSistema(id) {
  const sistema = await findSistemaById(id);
  if (!sistema) {
    const error = new Error("Sistema não encontrado");
    error.status = 404;
    throw error;
  }
  return sistema;
}

export async function criarSistema(data) {
  return createSistema(data);
}

export async function atualizarSistema(id, data) {
  const sistema = await findSistemaById(id);
  if (!sistema) {
    const error = new Error("Sistema não encontrado");
    error.status = 404;
    throw error;
  }
  return updateSistema(id, data);
}

export async function removerSistema(id) {
  const sistema = await findSistemaById(id);
  if (!sistema) {
    const error = new Error("Sistema não encontrado");
    error.status = 404;
    throw error;
  }
  await deleteSistema(id);
}
