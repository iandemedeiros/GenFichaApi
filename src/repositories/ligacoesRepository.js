import { query } from "../db/index.js";

export async function listMagiasBySistema(idSistema) {
  const sql = `
    SELECT m.*
    FROM sistema_magia sm
    JOIN magia m ON m.id = sm.idMagia
    WHERE sm.idSistema = ?
    ORDER BY m.nome ASC
  `;
  return query(sql, [idSistema]);
}

export async function listHabilidadesBySistema(idSistema) {
  const sql = `
    SELECT h.*
    FROM sistema_habilidade sh
    JOIN habilidade h ON h.id = sh.idHabilidade
    WHERE sh.idSistema = ?
    ORDER BY h.nome ASC
  `;
  return query(sql, [idSistema]);
}

export async function listItensBySistema(idSistema) {
  const sql = `
    SELECT i.*
    FROM sistema_item si
    JOIN item i ON i.id = si.idItem
    WHERE si.idSistema = ?
    ORDER BY i.nome ASC
  `;
  return query(sql, [idSistema]);
}
