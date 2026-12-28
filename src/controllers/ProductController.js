import ProductService from "../services/ProductService.js";

class ProductController {
  async getAll(req, res) {
    try {
      const products = await ProductService.getAllProducts();

      return res.status(200).json({
        status: "success",
        payload: products,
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
      const product = await ProductService.getProductById(req.params.id);

      return res.status(200).json({
        status: "success",
        payload: product,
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
      const product = await ProductService.createProduct(req.body);

      return res.status(201).json({
        status: "success",
        payload: product,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        status: "error",
        message: error.message,
      });
    }
  }
}

export default new ProductController();