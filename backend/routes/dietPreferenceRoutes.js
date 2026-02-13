import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  getDietPreferences,
  saveDietPreferences,
  getMealPlan,
} from "../controllers/dietPreferenceController.js";

const router = express.Router();

router.get("/", protect, getDietPreferences);
router.post("/", protect, saveDietPreferences);
router.get("/meal-plan", protect, getMealPlan);

export default router;
