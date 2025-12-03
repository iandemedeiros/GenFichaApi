import { pool, transaction } from "../db/index.js";

export async function createUser({ nome, email, senha }) {
  const [result] = await pool.execute(
    "INSERT INTO usuario (nome, email, senha) VALUES (?, ?, ?)",
    [nome, email, senha]
  );
  return findUserById(result.insertId);
}

export async function findUserByEmail(email) {
  const [rows] = await pool.execute(
    "SELECT * FROM usuario WHERE email = ?",
    [email]
  );
  return rows[0];
}

export async function findUserById(id) {
  const [rows] = await pool.execute(
    "SELECT id, nome, email FROM usuario WHERE id = ?",
    [id]
  );
  return rows[0];
}

export async function findUserWithPassword(id) {
  const [rows] = await pool.execute("SELECT * FROM usuario WHERE id = ?", [id]);
  return rows[0];
}

export async function findAllUsers() {
  const [rows] = await pool.execute("SELECT id, nome, email FROM usuario");
  return rows;
}

export async function updateUser(id, { nome, email, senha }) {
  const fields = [];
  const values = [];
  if (nome !== undefined) {
    fields.push("nome = ?");
    values.push(nome);
  }
  if (email !== undefined) {
    fields.push("email = ?");
    values.push(email);
  }
  if (senha !== undefined) {
    fields.push("senha = ?");
    values.push(senha);
  }
  values.push(id);
  await pool.execute(`UPDATE usuario SET ${fields.join(", ")} WHERE id = ?`, values);
  return findUserById(id);
}

export async function deleteUserAndFichas(id) {
  return transaction(async (conn) => {
    await conn.execute("DELETE FROM ficha WHERE idUsuario = ?", [id]);
    await conn.execute("DELETE FROM usuario WHERE id = ?", [id]);
  });
}