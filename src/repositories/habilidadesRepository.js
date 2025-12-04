import { query, transaction } from "../db/index.js";

export async function listHabilidades() {
  const sql = `
    SELECT
      h.id,
      h.nome,
      h.descricao,
      s.id as sistema_id,
      s.nome as sistema_nome
    FROM habilidade h
    LEFT JOIN sistemahabilidade sh ON h.id = sh.idHabilidade
    LEFT JOIN sistema s ON sh.idSistema = s.id
    ORDER BY h.nome ASC, s.nome ASC
  `;
  return query(sql);
}

export async function findHabilidadeById(id) {
  const sql = `
    SELECT
      h.id,
      h.nome,
      h.descricao,
      s.id as sistema_id,
      s.nome as sistema_nome
    FROM habilidade h
    LEFT JOIN sistemahabilidade sh ON h.id = sh.idHabilidade
    LEFT JOIN sistema s ON sh.idSistema = s.id
    WHERE h.id = ?
  `;
  return query(sql, [id]);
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

export async function deleteHabilidadeAndAssociations(id) {
  return transaction(async (conn) => {
    // First, delete all associations in the junction table
    await conn.execute("DELETE FROM sistemahabilidade WHERE idHabilidade = ?", [id]);
    // Then, delete the habilidade itself
    await conn.execute("DELETE FROM habilidade WHERE id = ?", [id]);
  });
}
