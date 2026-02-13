import express from "express";
import { body } from "express-validator";
import { validate } from "../middleware/validate.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import {
  createAppointment,
  getMyAppointments,
  getDoctorAppointments,
  updateAppointmentStatus,
  getAppointment,
} from "../controllers/appointmentController.js";

const router = express.Router();

// POST /api/appointments  (patient books)
router.post(
  "/",
  protect,
  authorize("patient"),
  [
    body("doctor").notEmpty().withMessage("Doctor is required"),
    body("date").notEmpty().withMessage("Date is required"),
    body("time").notEmpty().withMessage("Time is required"),
    body("reason").trim().notEmpty().withMessage("Reason is required"),
  ],
  validate,
  createAppointment
);

// GET /api/appointments/my  (patient's own)
router.get("/my", protect, authorize("patient"), getMyAppointments);

// GET /api/appointments/doctor  (doctor's own)
router.get("/doctor", protect, authorize("doctor"), getDoctorAppointments);

// GET /api/appointments/:id
router.get("/:id", protect, getAppointment);

// PUT /api/appointments/:id/status  (cancel / complete)
router.put(
  "/:id/status",
  protect,
  [
    body("status")
      .isIn(["completed", "cancelled"])
      .withMessage("Status must be completed or cancelled"),
  ],
  validate,
  updateAppointmentStatus
);

export default router;
