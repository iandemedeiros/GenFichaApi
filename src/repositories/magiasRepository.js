import { query, transaction } from "../db/index.js";

export async function listMagias() {
  const sql = `
    SELECT
      m.id,
      m.nome,
      m.descricao,
      s.id as sistema_id,
      s.nome as sistema_nome
    FROM magia m
    LEFT JOIN sistemamagia sm ON m.id = sm.idMagia
    LEFT JOIN sistema s ON sm.idSistema = s.id
    ORDER BY m.nome ASC, s.nome ASC
  `;
  return query(sql);
}

export async function findMagiaById(id) {
  const sql = `
    SELECT
      m.id,
      m.nome,
      m.descricao,
      s.id as sistema_id,
      s.nome as sistema_nome
    FROM magia m
    LEFT JOIN sistemamagia sm ON m.id = sm.idMagia
    LEFT JOIN sistema s ON sm.idSistema = s.id
    WHERE m.id = ?
  `;
  return query(sql, [id]);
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

export async function deleteMagiaAndAssociations(id) {
  return transaction(async (conn) => {
    // First, delete all associations in the junction table
    await conn.execute("DELETE FROM sistemamagia WHERE idMagia = ?", [id]);
    // Then, delete the magic itself
    await conn.execute("DELETE FROM magia WHERE id = ?", [id]);
  });
}
