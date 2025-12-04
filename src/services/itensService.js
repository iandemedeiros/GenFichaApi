import {
  listItens,
  findItemById,
  searchItensByName,
  createItem,
  updateItem,
  deleteItemAndAssociations,
} from "../repositories/itensRepository.js";
import { AppError } from "./AppError.js";

function groupSistemasByItem(rows) {
  if (!rows || rows.length === 0) {
    return [];
  }

  const itensMap = new Map();

  rows.forEach((row) => {
    if (!itensMap.has(row.id)) {
      itensMap.set(row.id, {
        id: row.id,
        nome: row.nome,
        descricao: row.descricao,
        sistemas: [],
      });
    }

    if (row.sistema_id) {
      itensMap.get(row.id).sistemas.push({
        id: row.sistema_id,
        nome: row.sistema_nome,
      });
    }
  });

  return Array.from(itensMap.values());
}

export async function listarItens() {
  const itens = await listItens();
  return groupSistemasByItem(itens);
}

export async function obterItem(id) {
  const itemRows = await findItemById(id);
  if (itemRows.length === 0) {
    throw new AppError("Item não encontrado", 404);
  }
  const [item] = groupSistemasByItem(itemRows);
  return item;
}

export async function buscarItens(nome, limit) {
  return searchItensByName(nome, limit);
}

export async function criarItem(data) {
  const itemRows = await createItem(data);
  const [novoItem] = groupSistemasByItem(itemRows);
  return novoItem;
}

export async function atualizarItem(id, data) {
  const itemExistente = await findItemById(id);
  if (itemExistente.length === 0) {
    throw new AppError("Item não encontrado para atualização", 404);
  }
  const updatedItemRows = await updateItem(id, data);
  const [item] = groupSistemasByItem(updatedItemRows);
  return item;
}

export async function removerItem(id) {
  const itemExistente = await findItemById(id);
  if (itemExistente.length === 0) {
    throw new AppError("Item não encontrado para remoção", 404);
  }
  await deleteItemAndAssociations(id);
}
