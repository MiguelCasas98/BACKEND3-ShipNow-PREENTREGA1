import UserRepository from "../repositories/UserRepository.js";
import { USER_ROLES } from "../constants/index.js";

class UserService {
  async getAllUsers() {
    return await UserRepository.getAll();
  }

  async getUserById(id) {
    if (typeof id !== "string" || !/^[a-fA-F0-9]{24}$/.test(id)) {
  const error = new Error("ID de usuario inválido");
  error.status = 400;
  throw error;
}

    const user = await UserRepository.getById(id);

    if (!user) {
      const error = new Error("Usuario no encontrado");
      error.status = 404;
      throw error;
    }

    return user;
  }

  async createUser(data) {
    if (!data.name || typeof data.name !== "string" || !data.name.trim()) {
      const error = new Error("El nombre del usuario es obligatorio");
      error.status = 400;
      throw error;
    }

    if (!data.email || typeof data.email !== "string") {
      const error = new Error("El correo electrónico es obligatorio");
      error.status = 400;
      throw error;
    }

    const email = data.email.trim().toLowerCase();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      const error = new Error("El correo electrónico no es válido");
      error.status = 400;
      throw error;
    }

    const existingUser = await UserRepository.getByEmail(email);

    if (existingUser) {
      const error = new Error("El correo electrónico ya está registrado");
      error.status = 409;
      throw error;
    }

    const userData = {
      name: data.name.trim(),
      email,
      role: USER_ROLES.USER,
    };

    return await UserRepository.create(userData);
  }
}

export default new UserService();