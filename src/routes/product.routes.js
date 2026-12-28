import { Router } from "express";
import ProductController from "../controllers/ProductController.js";

const router = Router();

router.get("/", (req, res) => ProductController.getAll(req, res));

router.get("/:id", (req, res) => ProductController.getById(req, res));

router.post("/", (req, res) => ProductController.create(req, res));

export default router;