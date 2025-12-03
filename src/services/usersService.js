import {
  createUser,
  findUserByEmail,
  findUserById,
  findUserWithPassword,
  findAllUsers,
  updateUser,
  deleteUserAndFichas,
} from "../repositories/usersRepository.js";
import { hashPassword, comparePassword } from "../utils/password.js";
import { signToken } from "../utils/token.js";
import { env } from "../config/env.js";

function buildUserResponse(user) {
  if (!user) return null;
  return { id: user.id, nome: user.nome, email: user.email };
}

function isAdmin(email) {
  return env.adminEmails.includes(String(email || "").toLowerCase());
}

export async function registerUser({ nome, email, senha }) {
  const existing = await findUserByEmail(email);
  if (existing) {
    const error = new Error("E-mail já cadastrado");
    error.status = 409;
    throw error;
  }

  const hashed = await hashPassword(senha);
  const user = await createUser({ nome, email, senha: hashed });
  return buildUserResponse(user);
}

export async function authenticateUser({ email, senha }) {
  const user = await findUserByEmail(email);
  if (!user) {
    const error = new Error("Credenciais inválidas");
    error.status = 401;
    throw error;
  }

  const valid = await comparePassword(senha, user.senha);
  if (!valid) {
    const error = new Error("Credenciais inválidas");
    error.status = 401;
    throw error;
  }

  const payload = {
    id: user.id,
    nome: user.nome,
    email: user.email,
    isAdmin: isAdmin(user.email),
  };

  const token = signToken(payload);
  return { token, user: buildUserResponse(user), isAdmin: payload.isAdmin };
}

export async function getUserProfile(id, requester) {
  if (Number(id) !== Number(requester.id) && !requester.isAdmin) {
    const error = new Error("Acesso negado");
    error.status = 403;
    throw error;
  }
  const user = await findUserById(id);
  if (!user) {
    const error = new Error("Usuário não encontrado");
    error.status = 404;
    throw error;
  }
  return buildUserResponse(user);
}

export async function getUserList(requester) {
  if (!requester || !requester.isAdmin) {
    const error = new Error("Acesso negado");
    error.status = 403;
    throw error;
  }

  const users = await findAllUsers();
  return users.map(u => ({
    id: u.id,
    nome: u.nome,
    email: u.email
  }));
}

export async function updateUserProfile(id, requester, payload) {
  if (Number(id) !== Number(requester.id) && !requester.isAdmin) {
    const error = new Error("Acesso negado");
    error.status = 403;
    throw error;
  }

  const existing = await findUserById(id);
  if (!existing) {
    const error = new Error("Usuário não encontrado");
    error.status = 404;
    throw error;
  }

  let senhaHashed;
  if (payload.senha) {
    senhaHashed = await hashPassword(payload.senha);
  }

  const updated = await updateUser(id, {
    nome: payload.nome,
    email: payload.email,
    senha: senhaHashed,
  });
  return buildUserResponse(updated);
}

export async function deleteUserAndData(id, requester) {
  if (Number(id) !== Number(requester.id) && !requester.isAdmin) {
    const error = new Error("Acesso negado");
    error.status = 403;
    throw error;
  }

  const existing = await findUserWithPassword(id);
  if (!existing) {
    const error = new Error("Usuário não encontrado");
    error.status = 404;
    throw error;
  }

  await deleteUserAndFichas(id);
}
