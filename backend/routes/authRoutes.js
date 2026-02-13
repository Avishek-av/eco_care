import express from "express";
import { body } from "express-validator";
import { validate } from "../middleware/validate.js";
import { protect } from "../middleware/authMiddleware.js";
import {
  registerUser,
  loginUser,
  getMe,
  updateProfile,
  getDoctors,
  toggleAvailability,
} from "../controllers/authController.js";

const router = express.Router();

// POST /api/auth/register
router.post(
  "/register",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
    body("role")
      .optional()
      .isIn(["patient", "doctor"])
      .withMessage("Role must be patient or doctor"),
  ],
  validate,
  registerUser
);

// POST /api/auth/login
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validate,
  loginUser
);

// GET /api/auth/me
router.get("/me", protect, getMe);

// PUT /api/auth/me
router.put("/me", protect, updateProfile);

// GET /api/auth/doctors
router.get("/doctors", protect, getDoctors);

// PUT /api/auth/availability
router.put("/availability", protect, toggleAvailability);

export default router;
