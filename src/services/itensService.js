import {
  listItens,
  findItemById,
  searchItensByName,
  createItem,
  updateItem,
  deleteItem,
} from "../repositories/itensRepository.js";

export async function listarItens() {
  return listItens();
}

export async function obterItem(id) {
  const item = await findItemById(id);
  if (!item) {
    const error = new Error("Item não encontrado");
    error.status = 404;
    throw error;
  }
  return item;
}

export async function buscarItens(nome, limit) {
  return searchItensByName(nome, limit);
}

export async function criarItem(data) {
  return createItem(data);
}

export async function atualizarItem(id, data) {
  const item = await findItemById(id);
  if (!item) {
    const error = new Error("Item não encontrado");
    error.status = 404;
    throw error;
  }
  return updateItem(id, data);
}

export async function removerItem(id) {
  const item = await findItemById(id);
  if (!item) {
    const error = new Error("Item não encontrado");
    error.status = 404;
    throw error;
  }
  await deleteItem(id);
}
