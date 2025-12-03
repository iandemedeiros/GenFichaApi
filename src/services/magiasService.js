import {
  listMagias,
  findMagiaById,
  searchMagiasByName,
  createMagia,
  updateMagia,
  deleteMagia,
} from "../repositories/magiasRepository.js";

export async function listarMagias() {
  return listMagias();
}

export async function obterMagia(id) {
  const magia = await findMagiaById(id);
  if (!magia) {
    const error = new Error("Magia não encontrada");
    error.status = 404;
    throw error;
  }
  return magia;
}

export async function buscarMagias(nome, limit) {
  return searchMagiasByName(nome, limit);
}

export async function criarMagia(data) {
  return createMagia(data);
}

export async function atualizarMagia(id, data) {
  const magia = await findMagiaById(id);
  if (!magia) {
    const error = new Error("Magia não encontrada");
    error.status = 404;
    throw error;
  }
  return updateMagia(id, data);
}

export async function removerMagia(id) {
  const magia = await findMagiaById(id);
  if (!magia) {
    const error = new Error("Magia não encontrada");
    error.status = 404;
    throw error;
  }
  await deleteMagia(id);
}
