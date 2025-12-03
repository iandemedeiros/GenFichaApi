import { query } from "../db/index.js";

export async function listSistemas() {
  const sql = "SELECT * FROM sistema ORDER BY nome ASC";
  return query(sql);
}

export async function findSistemaById(id) {
  const sql = "SELECT * FROM sistema WHERE id = ? LIMIT 1";
  const rows = await query(sql, [id]);
  return rows[0];
}

export async function createSistema({ nome, pdf }) {
  const sql = "INSERT INTO sistema (nome, pdf) VALUES (?, ?)";
  const result = await query(sql, [nome, pdf]);
  return findSistemaById(result.insertId);
}

export async function updateSistema(id, { nome, pdf }) {
  const fields = [];
  const params = [];

  if (nome !== undefined) {
    fields.push("nome = ?");
    params.push(nome);
  }
  if (pdf !== undefined) {
    fields.push("pdf = ?");
    params.push(pdf);
  }

  if (!fields.length) return findSistemaById(id);

  const sql = `UPDATE sistema SET ${fields.join(", ")} WHERE id = ?`;
  params.push(id);
  await query(sql, params);
  return findSistemaById(id);
}

export async function deleteSistema(id) {
  const sql = "DELETE FROM sistema WHERE id = ?";
  await query(sql, [id]);
}
