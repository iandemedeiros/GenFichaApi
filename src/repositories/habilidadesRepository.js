import { query } from "../db/index.js";

export async function listHabilidades() {
  const sql = "SELECT * FROM habilidade ORDER BY nome ASC";
  return query(sql);
}

export async function findHabilidadeById(id) {
  const sql = "SELECT * FROM habilidade WHERE id = ? LIMIT 1";
  const rows = await query(sql, [id]);
  return rows[0];
}

export async function searchHabilidadesByName(nome, limit = 20) {
  const sql =
    "SELECT * FROM habilidade WHERE nome LIKE ? ORDER BY nome ASC LIMIT ?";
  return query(sql, [`%${nome}%`, Number(limit)]);
}

export async function createHabilidade({ nome, descricao }) {
  const sql = "INSERT INTO habilidade (nome, descricao) VALUES (?, ?)";
  const result = await query(sql, [nome, descricao]);
  return findHabilidadeById(result.insertId);
}

export async function updateHabilidade(id, { nome, descricao }) {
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

  if (!fields.length) return findHabilidadeById(id);

  const sql = `UPDATE habilidade SET ${fields.join(", ")} WHERE id = ?`;
  params.push(id);
  await query(sql, params);
  return findHabilidadeById(id);
}

export async function deleteHabilidade(id) {
  const sql = "DELETE FROM habilidade WHERE id = ?";
  await query(sql, [id]);
}
