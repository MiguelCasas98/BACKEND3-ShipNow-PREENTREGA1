import UserModel from "../models/User.js";

class UserRepository {
  async getAll(filters = {}) {
    const query = {};

    if (filters.role) {
      query.role = filters.role;
    }

    return await UserModel.find(query)
      .select("name email role createdAt updatedAt")
      .lean();
  }

  async getById(id) {
    return await UserModel.findById(id)
      .select("name email role createdAt updatedAt")
      .lean();
  }

  async getByEmail(email) {
    return await UserModel.findOne({ email })
      .select("name email role")
      .lean();
  }

  async create(data) {
    return await UserModel.create(data);
  }
}

export default new UserRepository();