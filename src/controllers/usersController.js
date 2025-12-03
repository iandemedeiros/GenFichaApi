import {
  registerUser,
  getUserProfile,
  getUserList,
  updateUserProfile,
  deleteUserAndData,
} from "../services/usersService.js";

export async function createUser(req, res) {
  const user = await registerUser(req.body);
  return res.status(201).json(user);
}

export async function getUser(req, res) {
  const user = await getUserProfile(req.params.id, req.user);
  return res.json(user);
}

export async function getUserListController(req, res) {
  const users = await getUserList(req.user);
  res.json(users);
}

export async function updateUser(req, res) {
  const user = await updateUserProfile(req.params.id, req.user, req.body);
  return res.json(user);
}

export async function deleteUser(req, res) { 
  await deleteUserAndData(req.params.id, req.user);
  return res.status(204).send();
}
