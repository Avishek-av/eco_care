import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import Appointment from "../models/Appointment.js";
import Sustainability from "../models/Sustainability.js";

// @desc    Get all users (with optional role filter)
// @route   GET /api/admin/users
// @access  Private (admin)
export const getAllUsers = asyncHandler(async (req, res) => {
  const { role, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (role) filter.role = role;

  const total = await User.countDocuments(filter);
  const users = await User.find(filter)
    .select("-password")
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    count: users.length,
    total,
    page: Number(page),
    pages: Math.ceil(total / limit),
    data: users,
  });
});

// @desc    Toggle user active status
// @route   PUT /api/admin/users/:id/toggle
// @access  Private (admin)
export const toggleUserStatus = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  user.isActive = !user.isActive;
  await user.save();

  res.json({
    success: true,
    data: { _id: user._id, name: user.name, isActive: user.isActive },
  });
});

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private (admin)
export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  // Prevent self-deletion if needed
  if (user._id.toString() === req.user._id.toString()) {
    res.status(400);
    throw new Error("Cannot delete yourself");
  }

  await User.findByIdAndDelete(req.params.id);

  res.json({
    success: true,
    message: "User removed successfully",
  });
});

// @desc    Toggle doctor top rated status
// @route   PUT /api/admin/users/:id/top-rated
// @access  Private (admin)
export const toggleTopRatedStatus = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (user.role !== "doctor") {
    res.status(400);
    throw new Error("Only doctors can be top rated");
  }

  user.isTopRated = !user.isTopRated;
  await user.save();

  res.json({
    success: true,
    data: { _id: user._id, name: user.name, isTopRated: user.isTopRated },
  });
});

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private (admin)
export const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (!["patient", "doctor", "admin"].includes(role)) {
    res.status(400);
    throw new Error("Invalid role");
  }

  user.role = role;
  await user.save();

  res.json({
    success: true,
    data: { _id: user._id, name: user.name, role: user.role },
  });
});

// @desc    Get all appointments (admin view)
// @route   GET /api/admin/appointments
// @access  Private (admin)
export const getAllAppointments = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (status) filter.status = status;

  const total = await Appointment.countDocuments(filter);
  const appointments = await Appointment.find(filter)
    .populate("patient", "name email")
    .populate("doctor", "name specialization")
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .sort({ date: -1 });

  res.json({
    success: true,
    count: appointments.length,
    total,
    page: Number(page),
    pages: Math.ceil(total / limit),
    data: appointments,
  });
});

// @desc    Get dashboard analytics (counts + charts data)
// @route   GET /api/admin/analytics
// @access  Private (admin)
export const getAnalytics = asyncHandler(async (req, res) => {
  // --- Counts ---
  const [totalUsers, totalDoctors, totalPatients, totalAppointments] =
    await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "doctor" }),
      User.countDocuments({ role: "patient" }),
      Appointment.countDocuments(),
    ]);

  const [upcomingCount, completedCount, cancelledCount] = await Promise.all([
    Appointment.countDocuments({ status: "upcoming" }),
    Appointment.countDocuments({ status: "completed" }),
    Appointment.countDocuments({ status: "cancelled" }),
  ]);

  // --- Average Sustainability Index ---
  const sustainabilityAgg = await Sustainability.aggregate([
    { $group: { _id: null, avgScore: { $avg: "$score" } } },
  ]);
  const avgSustainabilityIndex = sustainabilityAgg.length
    ? Math.round(sustainabilityAgg[0].avgScore)
    : 0;

  // --- Monthly Appointments (last 6 months) ---
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const monthlyAppointments = await Appointment.aggregate([
    { $match: { createdAt: { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
        },
        total: { $sum: 1 },
        completed: {
          $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] },
        },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthlyData = monthlyAppointments.map((m) => ({
    month: monthNames[m._id.month - 1],
    total: m.total,
    completed: m.completed,
  }));

  // --- Average Sustainability by Category (for bar charts) ---
  const sustainabilityAvgAgg = await Sustainability.aggregate([
    {
      $group: {
        _id: null,
        avgEnergy: { $avg: "$energyUsage" },
        avgWater: { $avg: "$waterUsage" },
        avgWaste: { $avg: "$wasteGenerated" },
        avgTravel: { $avg: "$travelDistance" },
        avgCarbonTotal: { $avg: "$carbonFootprint.total" },
      },
    },
  ]);

  const sustainabilityAvg = sustainabilityAvgAgg[0] || {
    avgEnergy: 0,
    avgWater: 0,
    avgWaste: 0,
    avgTravel: 0,
    avgCarbonTotal: 0,
  };

  // --- Monthly Carbon Trend ---
  const monthlyCarbonTrend = await Sustainability.aggregate([
    { $match: { createdAt: { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
        },
        avgCarbon: { $avg: "$carbonFootprint.total" },
        avgScore: { $avg: "$score" },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);

  const carbonTrendData = monthlyCarbonTrend.map((m) => ({
    month: monthNames[m._id.month - 1],
    carbon: +m.avgCarbon.toFixed(2),
    score: Math.round(m.avgScore),
  }));

  res.json({
    success: true,
    data: {
      counts: {
        totalUsers,
        totalDoctors,
        totalPatients,
        totalAppointments,
        upcomingCount,
        completedCount,
        cancelledCount,
        avgSustainabilityIndex,
      },
      monthlyAppointments: monthlyData,
      sustainabilityAvg: sustainabilityAvg,
      carbonTrend: carbonTrendData,
    },
  });
});
