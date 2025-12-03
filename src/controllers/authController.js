import { authenticateUser } from "../services/usersService.js";

export async function login(req, res) {
  const result = await authenticateUser(req.body);
  return res.json(result);
}
