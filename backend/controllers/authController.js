import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, role, phone, specialization } = req.body;

  // Prevent admin registration - admin accounts are pre-seeded only
  if (role === "admin") {
    res.status(403);
    throw new Error("Admin accounts cannot be registered. Please contact system administrator.");
  }

  // Only allow patient and doctor roles
  if (role && !["patient", "doctor"].includes(role)) {
    res.status(400);
    throw new Error("Invalid role. Only 'patient' or 'doctor' roles are allowed.");
  }

  // Check if user already exists
  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  const finalRole = role || "patient"; // Default to patient if no role is provided

  const user = await User.create({
    name,
    email,
    password,
    role: finalRole,
    phone: phone || "",
    specialization: finalRole === "doctor" ? specialization || "" : "",
  });

  if (user) {
    res.status(201).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        specialization: user.specialization,
        token: generateToken(user._id),
      },
    });
  } else {
    res.status(400);
    throw new Error("Invalid user data");
  }
});

// @desc    Login user & get token
// @route   POST /api/auth/login
// @access  Public
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Find user and include password for comparison
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  if (!user.isActive) {
    res.status(401);
    throw new Error("Account has been deactivated. Contact admin.");
  }

  const isMatch = await user.matchPassword(password);
  if (!isMatch) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  res.json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      specialization: user.specialization,
      token: generateToken(user._id),
    },
  });
});

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  res.json({
    success: true,
    data: user,
  });
});

// @desc    Update user profile
// @route   PUT /api/auth/me
// @access  Private
export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  user.name = req.body.name || user.name;
  user.phone = req.body.phone || user.phone;
  if (user.role === "doctor") {
    user.specialization = req.body.specialization || user.specialization;
  }

  if (req.body.password) {
    user.password = req.body.password;
  }

  const updatedUser = await user.save();

  res.json({
    success: true,
    data: {
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      phone: updatedUser.phone,
      specialization: updatedUser.specialization,
      token: generateToken(updatedUser._id),
    },
  });
});

// @desc    Toggle doctor availability
// @route   PUT /api/auth/availability
// @access  Private (doctor)
export const toggleAvailability = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user || user.role !== "doctor") {
    res.status(403);
    throw new Error("Not authorized as a doctor");
  }

  user.isAvailable = req.body.isAvailable !== undefined ? req.body.isAvailable : !user.isAvailable;
  await user.save();

  res.json({
    success: true,
    data: { isAvailable: user.isAvailable }
  });
});

// @desc    Get all doctors (for patient booking dropdown)
// @route   GET /api/auth/doctors
// @access  Private
export const getDoctors = asyncHandler(async (req, res) => {
  const doctors = await User.find({ role: "doctor", isActive: true }).select(
    "name email specialization isAvailable"
  );
  res.json({ success: true, data: doctors });
});

