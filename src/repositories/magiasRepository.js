import { query } from "../db/index.js";

export async function listMagias() {
  const sql = "SELECT * FROM magia ORDER BY nome ASC";
  return query(sql);
}

export async function findMagiaById(id) {
  const sql = "SELECT * FROM magia WHERE id = ? LIMIT 1";
  const rows = await query(sql, [id]);
  return rows[0];
}

export async function searchMagiasByName(nome, limit = 20) {
  const sql = "SELECT * FROM magia WHERE nome LIKE ? ORDER BY nome ASC LIMIT ?";
  return query(sql, [`%${nome}%`, Number(limit)]);
}

export async function createMagia({ nome, descricao }) {
  const sql = "INSERT INTO magia (nome, descricao) VALUES (?, ?)";
  const result = await query(sql, [nome, descricao]);
  return findMagiaById(result.insertId);
}

export async function updateMagia(id, { nome, descricao }) {
  const fields = [];
  const params = [];

  if (nome !== undefined) {
    fields.push("nome = ?");
    params.push(nome);
  }
  if (descricao !== undefined) {
    fields.push("descricao = ?");
    params.push(descricao);
  }

  if (!fields.length) return findMagiaById(id);

  const sql = `UPDATE magia SET ${fields.join(", ")} WHERE id = ?`;
  params.push(id);
  await query(sql, params);
  return findMagiaById(id);
}

export async function deleteMagia(id) {
  const sql = "DELETE FROM magia WHERE id = ?";
  await query(sql, [id]);
}
