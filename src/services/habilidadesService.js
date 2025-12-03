import {
  listHabilidades,
  findHabilidadeById,
  searchHabilidadesByName,
  createHabilidade,
  updateHabilidade,
  deleteHabilidade,
} from "../repositories/habilidadesRepository.js";

export async function listarHabilidades() {
  return listHabilidades();
}

export async function obterHabilidade(id) {
  const habilidade = await findHabilidadeById(id);
  if (!habilidade) {
    const error = new Error("Habilidade não encontrada");
    error.status = 404;
    throw error;
  }
  return habilidade;
}

export async function buscarHabilidades(nome, limit) {
  return searchHabilidadesByName(nome, limit);
}

export async function criarHabilidade(data) {
  return createHabilidade(data);
}

export async function atualizarHabilidade(id, data) {
  const habilidade = await findHabilidadeById(id);
  if (!habilidade) {
    const error = new Error("Habilidade não encontrada");
    error.status = 404;
    throw error;
  }
  return updateHabilidade(id, data);
}

export async function removerHabilidade(id) {
  const habilidade = await findHabilidadeById(id);
  if (!habilidade) {
    const error = new Error("Habilidade não encontrada");
    error.status = 404;
    throw error;
  }
  await deleteHabilidade(id);
}
