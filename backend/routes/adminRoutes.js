import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import {
  getAllUsers,
  toggleUserStatus,
  deleteUser,
  toggleTopRatedStatus,
  updateUserRole,
  getAllAppointments,
  getAnalytics,
} from "../controllers/adminController.js";

const router = express.Router();

// All admin routes require auth + admin role
router.use(protect, authorize("admin"));

// GET /api/admin/analytics
router.get("/analytics", getAnalytics);

// GET /api/admin/users?role=patient&page=1&limit=20
router.get("/users", getAllUsers);

// DELETE /api/admin/users/:id
router.delete("/users/:id", deleteUser);

// PUT /api/admin/users/:id/top-rated
router.put("/users/:id/top-rated", toggleTopRatedStatus);

// PUT /api/admin/users/:id/role
router.put("/users/:id/role", updateUserRole);

// PUT /api/admin/users/:id/toggle  (activate/deactivate)
router.put("/users/:id/toggle", toggleUserStatus);

// GET /api/admin/appointments?status=upcoming&page=1&limit=20
router.get("/appointments", getAllAppointments);

export default router;
