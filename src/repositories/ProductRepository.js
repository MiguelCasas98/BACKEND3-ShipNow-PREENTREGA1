import ProductModel from "../models/Product.js";

class ProductRepository {
  async getAll(filters = {}) {
    const query = {};

    if (filters.status) {
      query.status = filters.status;
    }

    return await ProductModel.find(query)
      .select("name description price stock status")
      .lean();
  }

  async getById(id) {
    return await ProductModel.findById(id)
      .select("name description price stock status")
      .lean();
  }

  async create(data) {
    return await ProductModel.create(data);
  }
}

export default new ProductRepository();