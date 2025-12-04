import { query } from "../db/index.js";

export async function listMagiasBySistema(idSistema) {
  const sql = `
    SELECT m.*
    FROM sistemamagia sm
    JOIN magia m ON m.id = sm.idMagia
    WHERE sm.idSistema = ?
    ORDER BY m.nome ASC
  `;
  return query(sql, [idSistema]);
}

export async function listHabilidadesBySistema(idSistema) {
  const sql = `
    SELECT h.*
    FROM sistemahabilidade sh
    JOIN habilidade h ON h.id = sh.idHabilidade
    WHERE sh.idSistema = ?
    ORDER BY h.nome ASC
  `;
  return query(sql, [idSistema]);
}

export async function listItensBySistema(idSistema) {
  const sql = `
    SELECT i.*
    FROM sistemaitem si
    JOIN item i ON i.id = si.idItem
    WHERE si.idSistema = ?
    ORDER BY i.nome ASC
  `;
  return query(sql, [idSistema]);
}

export async function addMagiaToSistema(idSistema, idMagia) {
  const sql = "INSERT INTO sistemamagia (idSistema, idMagia) VALUES (?, ?)";
  return query(sql, [idSistema, idMagia]);
}

export async function removeMagiaFromSistema(idSistema, idMagia) {
  const sql = "DELETE FROM sistemamagia WHERE idSistema = ? AND idMagia = ?";
  return query(sql, [idSistema, idMagia]);
}

export async function addHabilidadeToSistema(idSistema, idHabilidade) {
  const sql =
    "INSERT INTO sistemahabilidade (idSistema, idHabilidade) VALUES (?, ?)";
  return query(sql, [idSistema, idHabilidade]);
}

export async function addItemToSistema(idSistema, idItem) {
  const sql = "INSERT INTO sistemaitem (idSistema, idItem) VALUES (?, ?)";
  return query(sql, [idSistema, idItem]);
}

export async function removeHabilidadeFromSistema(idSistema, idHabilidade) {
  const sql =
    "DELETE FROM sistemahabilidade WHERE idSistema = ? AND idHabilidade = ?";
  return query(sql, [idSistema, idHabilidade]);
}

export async function removeItemFromSistema(idSistema, idItem) {
  const sql = "DELETE FROM sistemaitem WHERE idSistema = ? AND idItem = ?";
  return query(sql, [idSistema, idItem]);
}
