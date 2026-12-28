import ProductRepository from "../repositories/ProductRepository.js";
import { PRODUCT_STATUS } from "../constants/index.js";

class ProductService {
  async getAllProducts() {
    return await ProductRepository.getAll();
  }

  async getProductById(id) {
    const product = await ProductRepository.getById(id);

    if (!product) {
      const error = new Error("Producto no encontrado");
      error.status = 404;
      throw error;
    }

    return product;
  }

  async createProduct(data) {
    if (!data.name || !data.name.trim()) {
      const error = new Error("El nombre del producto es obligatorio");
      error.status = 400;
      throw error;
    }

    if (typeof data.price !== "number" || data.price < 0) {
      const error = new Error("El precio debe ser un número mayor o igual a cero");
      error.status = 400;
      throw error;
    }

    if (
      data.stock !== undefined &&
      (!Number.isInteger(data.stock) || data.stock < 0)
    ) {
      const error = new Error("El stock debe ser un entero mayor o igual a cero");
      error.status = 400;
      throw error;
    }

    const stock = data.stock ?? 0;

    const productData = {
      name: data.name.trim(),
      description: data.description,
      price: data.price,
      stock,
      status:
        stock > 0
          ? PRODUCT_STATUS.AVAILABLE
          : PRODUCT_STATUS.OUT_OF_STOCK,
    };

    return await ProductRepository.create(productData);
  }
}

export default new ProductService();