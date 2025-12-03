import {
  listFichasByUser,
  createFicha,
  findFichaById,
  updateFicha,
  deleteFicha,
} from "../repositories/fichasRepository.js";
import { findSistemaById } from "../repositories/sistemasRepository.js";

function ensureOwnership(ficha, userId) {
  if (!ficha) {
    const error = new Error("Ficha não encontrada");
    error.status = 404;
    throw error;
  }
  if (Number(ficha.idUsuario) !== Number(userId)) {
    const error = new Error("Acesso negado");
    error.status = 403;
    throw error;
  }
}

export async function getFichasDoUsuario(userId) {
  return listFichasByUser(userId);
}

export async function criarFicha(payload, userId) {
  const sistema = await findSistemaById(payload.idSistema);
  if (!sistema) {
    const error = new Error("Sistema não encontrado");
    error.status = 404;
    throw error;
  }

  return createFicha({
    nome: payload.nome,
    idUsuario: userId,
    idSistema: payload.idSistema,
  });
}

export async function obterFicha(id, userId) {
  const ficha = await findFichaById(id);
  ensureOwnership(ficha, userId);
  return ficha;
}

export async function atualizarFicha(id, userId, payload) {
  const ficha = await findFichaById(id);
  ensureOwnership(ficha, userId);

  if (payload.idSistema) {
    const sistema = await findSistemaById(payload.idSistema);
    if (!sistema) {
      const error = new Error("Sistema não encontrado");
      error.status = 404;
      throw error;
    }
  }

  return updateFicha(id, {
    nome: payload.nome,
    idSistema: payload.idSistema,
  });
}

export async function removerFicha(id, userId) {
  const ficha = await findFichaById(id);
  ensureOwnership(ficha, userId);
  await deleteFicha(id);
}
