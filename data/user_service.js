import bcrypt from "bcryptjs";
import User from "../models/user.js";

export async function createUser(username, password) {
  const hash = await bcrypt.hash(password, 10);
  const count = await User.countDocuments();
  const role = count === 0 ? "admin" : "user";

  const user = new User({ username, password: hash, role });
  return await user.save();
}

export async function findUserByName(username) {
  return await User.findOne({ username });
}

export async function promoteUser({ userId }) {
  return await User.findByIdAndUpdate(userId, { role: "admin" }, { new: true });
}
