import express from "express";
import {
    addOrderItems,
    getMyOrders,
    getOrderById,
} from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// POST /api/orders
router.post("/", protect, addOrderItems);

// GET /api/orders/my
router.get("/my", protect, getMyOrders);

// GET /api/orders/:id
router.get("/:id", protect, getOrderById);

export default router;
