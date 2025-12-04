import * as magiasRepository from "../repositories/magiasRepository.js";
import { AppError } from "./AppError.js";

/**
 * Agrupa os resultados da consulta de magias e sistemas.
 * @param {Array} rows Linhas do resultado da consulta SQL.
 * @returns {Array} Array de magias com sistemas aninhados.
 */
function groupSistemasByMagia(rows) {
  if (!rows || rows.length === 0) {
    return [];
  }

  const magiasMap = new Map();

  rows.forEach((row) => {
    // Se a magia ainda não está no mapa, adiciona.
    if (!magiasMap.has(row.id)) {
      magiasMap.set(row.id, {
        id: row.id,
        nome: row.nome,
        descricao: row.descricao,
        sistemas: [],
      });
    }

    // Se houver um sistema associado (não é NULL), adiciona ao array de sistemas.
    if (row.sistema_id) {
      magiasMap.get(row.id).sistemas.push({
        id: row.sistema_id,
        nome: row.sistema_nome,
      });
    }
  });

  return Array.from(magiasMap.values());
}

export async function listarMagiasComSistemas() {
  const magiasComSistemas = await magiasRepository.listMagias();
  return groupSistemasByMagia(magiasComSistemas);
}

export async function obterMagia(id) {
  const magiaRows = await magiasRepository.findMagiaById(id);
  if (magiaRows.length === 0) {
    throw new AppError("Magia não encontrada", 404);
  }

  const [magiaComSistemas] = groupSistemasByMagia(magiaRows);
  return magiaComSistemas;
}

export async function buscarMagias(nome, limit) {
  return magiasRepository.searchMagiasByName(nome, limit);
}

export async function criarMagia(data) {
  // The repository's createMagia function already returns the result of findMagiaById
  const magiaRows = await magiasRepository.createMagia(data);

  // We use the existing helper to format the data correctly.
  // Since it's a new magic, the 'sistemas' array will be empty.
  const [novaMagia] = groupSistemasByMagia(magiaRows);
  return novaMagia;
}

export async function removerMagia(id) {
  const magiaExistente = await magiasRepository.findMagiaById(id);
  if (magiaExistente.length === 0) {
    throw new AppError("Magia não encontrada para remoção", 404);
  }

  await magiasRepository.deleteMagiaAndAssociations(id);
}

export async function atualizarMagia(id, data) {
  // First, ensure the magic exists before attempting to update.
  const magiaExistente = await magiasRepository.findMagiaById(id);
  if (magiaExistente.length === 0) {
    throw new AppError("Magia não encontrada para atualização", 404);
  }

  const updatedMagiaRows = await magiasRepository.updateMagia(id, data);
  const [magiaComSistemas] = groupSistemasByMagia(updatedMagiaRows);
  return magiaComSistemas;
}