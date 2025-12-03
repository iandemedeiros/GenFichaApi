import { query } from "../db/index.js";

export async function listItens() {
  const sql = "SELECT * FROM item ORDER BY nome ASC";
  return query(sql);
}

export async function findItemById(id) {
  const sql = "SELECT * FROM item WHERE id = ? LIMIT 1";
  const rows = await query(sql, [id]);
  return rows[0];
}

export async function searchItensByName(nome, limit = 20) {
  const sql = "SELECT * FROM item WHERE nome LIKE ? ORDER BY nome ASC LIMIT ?";
  return query(sql, [`%${nome}%`, Number(limit)]);
}

export async function createItem({ nome, descricao, idAtributo }) {
  const sql = "INSERT INTO item (nome, descricao, idAtributo) VALUES (?, ?, ?)";
  const result = await query(sql, [nome, descricao, idAtributo || null]);
  return findItemById(result.insertId);
}

export async function updateItem(id, { nome, descricao, idAtributo }) {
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
  if (idAtributo !== undefined) {
    fields.push("idAtributo = ?");
    params.push(idAtributo || null);
  }

  if (!fields.length) return findItemById(id);

  const sql = `UPDATE item SET ${fields.join(", ")} WHERE id = ?`;
  params.push(id);
  await query(sql, params);
  return findItemById(id);
}

export async function deleteItem(id) {
  const sql = "DELETE FROM item WHERE id = ?";
  await query(sql, [id]);
}
