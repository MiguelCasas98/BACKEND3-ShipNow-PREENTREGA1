import UserService from "../services/UserService.js";

class UserController {
  async getAll(req, res) {
    try {
      const users = await UserService.getAllUsers();

      return res.status(200).json({
        status: "success",
        payload: users,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        status: "error",
        message: error.message,
      });
    }
  }

  async getById(req, res) {
    try {
      const user = await UserService.getUserById(req.params.id);

      return res.status(200).json({
        status: "success",
        payload: user,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        status: "error",
        message: error.message,
      });
    }
  }

  async create(req, res) {
    try {
      const user = await UserService.createUser(req.body);

      return res.status(201).json({
        status: "success",
        payload: user,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        status: "error",
        message: error.message,
      });
    }
  }
}

export default new UserController();