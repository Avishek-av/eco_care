import express from "express";
import { getProducts, getProductById, getMedicines, createProduct, updateProduct, deleteProduct } from "../controllers/productController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Public routes
// GET /api/products
router.get("/", getProducts);

// GET /api/products/:id
router.get("/:id", getProductById);

// Admin only routes
// GET /api/products/admin/medicines - Get all medicines
router.get("/admin/medicines", protect, authorize("admin"), getMedicines);

// POST /api/products - Create new medicine
router.post("/", protect, authorize("admin"), createProduct);

// PUT /api/products/:id - Update medicine
router.put("/:id", protect, authorize("admin"), updateProduct);

// DELETE /api/products/:id - Delete medicine
router.delete("/:id", protect, authorize("admin"), deleteProduct);

export default router;
