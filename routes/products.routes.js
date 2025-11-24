import express from "express";
import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from "../controllers/products.controller.js";

import { authBearer } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Tanpa proteksi
router.get("/", getProducts);
router.get("/:id", getProductById);

// Dengan proteksi token
router.post("/", authBearer, createProduct);
router.put("/:id", authBearer, updateProduct);
router.delete("/:id", authBearer, deleteProduct);

export default router;
