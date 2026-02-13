import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  getMedicineHistory,
  addMedicineHistory,
  updateMedicineHistory,
} from "../controllers/medicineHistoryController.js";

const router = express.Router();

router.get("/", protect, getMedicineHistory);
router.post("/", protect, addMedicineHistory);
router.put("/:id", protect, updateMedicineHistory);

export default router;
