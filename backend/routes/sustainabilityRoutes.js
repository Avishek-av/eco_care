import express from "express";
import { body } from "express-validator";
import { validate } from "../middleware/validate.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import {
  submitSustainability,
  getMySustainability,
  getLatestSustainability,
  getOrganizationSustainability,
  getOrganizationEntries,
} from "../controllers/sustainabilityController.js";

const router = express.Router();

// GET /api/sustainability/organization
router.get("/organization", getOrganizationSustainability);

// GET /api/sustainability/org-entries
router.get(
  "/org-entries",
  protect,
  authorize("doctor", "admin"),
  getOrganizationEntries
);

// POST /api/sustainability  (submit new entry)
router.post(
  "/",
  protect,
  authorize("patient", "doctor", "admin"),
  [
    body("energyUsage")
      .isFloat({ min: 0 })
      .withMessage("Energy usage must be a positive number"),
    body("waterUsage")
      .isFloat({ min: 0 })
      .withMessage("Water usage must be a positive number"),
    body("wasteGenerated")
      .isFloat({ min: 0 })
      .withMessage("Waste generated must be a positive number"),
    body("travelDistance")
      .isFloat({ min: 0 })
      .withMessage("Travel distance must be a positive number"),
  ],
  validate,
  submitSustainability
);

// GET /api/sustainability/my  (history)
router.get("/my", protect, getMySustainability);

// GET /api/sustainability/latest
router.get("/latest", protect, getLatestSustainability);

export default router;
