import {
  listHabilidades,
  findHabilidadeById,
  searchHabilidadesByName,
  createHabilidade,
  updateHabilidade,
  deleteHabilidadeAndAssociations,
} from "../repositories/habilidadesRepository.js";
import { AppError } from "./AppError.js";

function groupSistemasByHabilidade(rows) {
  if (!rows || rows.length === 0) {
    return [];
  }

  const habilidadesMap = new Map();

  rows.forEach((row) => {
    if (!habilidadesMap.has(row.id)) {
      habilidadesMap.set(row.id, {
        id: row.id,
        nome: row.nome,
        descricao: row.descricao,
        sistemas: [],
      });
    }

    if (row.sistema_id) {
      habilidadesMap.get(row.id).sistemas.push({
        id: row.sistema_id,
        nome: row.sistema_nome,
      });
    }
  });

  return Array.from(habilidadesMap.values());
}

export async function listarHabilidades() {
  const habilidades = await listHabilidades();
  return groupSistemasByHabilidade(habilidades);
}

export async function obterHabilidade(id) {
  const habilidadeRows = await findHabilidadeById(id);
  if (habilidadeRows.length === 0) {
    throw new AppError("Habilidade não encontrada", 404);
  }
  const [habilidade] = groupSistemasByHabilidade(habilidadeRows);
  return habilidade;
}

export async function buscarHabilidades(nome, limit) {
  return searchHabilidadesByName(nome, limit);
}

export async function criarHabilidade(data) {
  const habilidadeRows = await createHabilidade(data);
  const [novaHabilidade] = groupSistemasByHabilidade(habilidadeRows);
  return novaHabilidade;
}

export async function atualizarHabilidade(id, data) {
  const habilidadeExistente = await findHabilidadeById(id);
  if (habilidadeExistente.length === 0) {
    throw new AppError("Habilidade não encontrada para atualização", 404);
  }
  const updatedHabilidadeRows = await updateHabilidade(id, data);
  const [habilidade] = groupSistemasByHabilidade(updatedHabilidadeRows);
  return habilidade;
}

export async function removerHabilidade(id) {
  const habilidadeExistente = await findHabilidadeById(id);
  if (habilidadeExistente.length === 0) {
    throw new AppError("Habilidade não encontrada para remoção", 404);
  }
  await deleteHabilidadeAndAssociations(id);
}
