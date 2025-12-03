import { query } from "../db/index.js";

export async function listFichasByUser(userId) {
  const sql =
    "SELECT f.* FROM ficha f WHERE f.idUsuario = ? ORDER BY f.id DESC";
  return query(sql, [userId]);
}

export async function createFicha({ nome, idUsuario, idSistema }) {
  const sql =
    "INSERT INTO ficha (nome, idUsuario, idSistema, dataCriacao) VALUES (?, ?, ?, NOW())";
  const result = await query(sql, [nome, idUsuario, idSistema]);
  return findFichaById(result.insertId);
}

export async function findFichaById(id) {
  const sql = "SELECT * FROM ficha WHERE id = ? LIMIT 1";
  const rows = await query(sql, [id]);
  return rows[0];
}

export async function updateFicha(id, { nome, idSistema }) {
  const fields = [];
  const params = [];

  if (nome !== undefined) {
    fields.push("nome = ?");
    params.push(nome);
  }
  if (idSistema !== undefined) {
    fields.push("idSistema = ?");
    params.push(idSistema);
  }

  if (!fields.length) return findFichaById(id);

  const sql = `UPDATE ficha SET ${fields.join(", ")} WHERE id = ?`;
  params.push(id);
  await query(sql, params);
  return findFichaById(id);
}

export async function deleteFicha(id) {
  const sql = "DELETE FROM ficha WHERE id = ?";
  await query(sql, [id]);
}

export async function deleteFichasByUser(userId) {
  const sql = "DELETE FROM ficha WHERE idUsuario = ?";
  await query(sql, [userId]);
}
