import { query, transaction } from "../db/index.js";

export async function listItens() {
  const sql = `
    SELECT
      i.id,
      i.nome,
      i.descricao,
      s.id as sistema_id,
      s.nome as sistema_nome
    FROM item i
    LEFT JOIN sistemaitem si ON i.id = si.idItem
    LEFT JOIN sistema s ON si.idSistema = s.id
    ORDER BY i.nome ASC, s.nome ASC
  `;
  return query(sql);
}

export async function findItemById(id) {
  const sql = `
    SELECT
      i.id,
      i.nome,
      i.descricao,
      s.id as sistema_id,
      s.nome as sistema_nome
    FROM item i
    LEFT JOIN sistemaitem si ON i.id = si.idItem
    LEFT JOIN sistema s ON si.idSistema = s.id
    WHERE i.id = ?
  `;
  return query(sql, [id]);
}

export async function searchItensByName(nome, limit = 20) {
  const sql = "SELECT * FROM item WHERE nome LIKE ? ORDER BY nome ASC LIMIT ?";
  return query(sql, [`%${nome}%`, Number(limit)]);
}

export async function createItem({ nome, descricao }) {
  const sql = "INSERT INTO item (nome, descricao) VALUES (?, ?)";
  const result = await query(sql, [nome, descricao]);
  return findItemById(result.insertId);
}

export async function updateItem(id, { nome, descricao }) {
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

  if (!fields.length) return findItemById(id);

  const sql = `UPDATE item SET ${fields.join(", ")} WHERE id = ?`;
  params.push(id);
  await query(sql, params);
  return findItemById(id);
}

export async function deleteItemAndAssociations(id) {
  return transaction(async (conn) => {
    // First, delete all associations in the junction table
    await conn.execute("DELETE FROM sistemaitem WHERE idItem = ?", [id]);
    // Then, delete the item itself
    await conn.execute("DELETE FROM item WHERE id = ?", [id]);
  });
}
