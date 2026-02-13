import asyncHandler from "express-async-handler";
import Sustainability from "../models/Sustainability.js";
import { calculateSustainability } from "../utils/sustainabilityCalc.js";

// @desc    Submit sustainability data & get results
// @route   POST /api/sustainability
// @access  Private (patient)
export const submitSustainability = asyncHandler(async (req, res) => {
  const { energyUsage, waterUsage, wasteGenerated, travelDistance, foodWaste, otherWaste, isOrganization } = req.body;

  // Validate required inputs
  if (
    energyUsage == null ||
    waterUsage == null ||
    wasteGenerated == null ||
    travelDistance == null
  ) {
    res.status(400);
    throw new Error("Required fields: energyUsage, waterUsage, wasteGenerated, travelDistance");
  }

  // Calculate score, carbon footprint, rating, suggestions
  const results = calculateSustainability({
    energyUsage: Number(energyUsage),
    waterUsage: Number(waterUsage),
    wasteGenerated: Number(wasteGenerated),
    travelDistance: Number(travelDistance),
    foodWaste: Number(foodWaste || 0),
    otherWaste: Number(otherWaste || 0),
  });

  const entry = await Sustainability.create({
    user: req.user._id,
    energyUsage: Number(energyUsage),
    waterUsage: Number(waterUsage),
    wasteGenerated: Number(wasteGenerated),
    travelDistance: Number(travelDistance),
    foodWaste: Number(foodWaste || 0),
    otherWaste: Number(otherWaste || 0),
    isOrganization: !!isOrganization,
    ...results,
  });

  res.status(201).json({ success: true, data: entry });
});

// @desc    Get organization-only sustainability history
// @route   GET /api/sustainability/org-entries
// @access  Private (admin, doctor)
export const getOrganizationEntries = asyncHandler(async (req, res) => {
  const entries = await Sustainability.find({ isOrganization: true })
    .populate("user", "name email")
    .sort({ createdAt: -1 })
    .limit(50);

  res.json({ success: true, count: entries.length, data: entries });
});

// @desc    Get current user's sustainability history
// @route   GET /api/sustainability/my
// @access  Private
export const getMySustainability = asyncHandler(async (req, res) => {
  const entries = await Sustainability.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .limit(20);

  res.json({ success: true, count: entries.length, data: entries });
});

// @desc    Get latest sustainability entry for current user
// @route   GET /api/sustainability/latest
// @access  Private
export const getLatestSustainability = asyncHandler(async (req, res) => {
  const entry = await Sustainability.findOne({ user: req.user._id }).sort({
    createdAt: -1,
  });

  if (!entry) {
    return res.json({ success: true, data: null });
  }

  res.json({ success: true, data: entry });
});

// @desc    Get organization-wide sustainability metrics
// @route   GET /api/sustainability/organization
// @access  Private (doctor, admin)
export const getOrganizationSustainability = asyncHandler(async (req, res) => {
  const stats = await Sustainability.aggregate([
    {
      $group: {
        _id: null,
        avgEnergy: { $avg: "$energyUsage" },
        avgWater: { $avg: "$waterUsage" },
        avgWaste: { $avg: "$wasteGenerated" },
        avgTravel: { $avg: "$travelDistance" },
        avgCarbonTotal: { $avg: "$carbonFootprint.total" },
        avgScore: { $avg: "$score" },
        count: { $sum: 1 },
      },
    },
  ]);

  if (stats.length === 0) {
    return res.json({
      success: true,
      data: {
        avgEnergy: 0,
        avgWater: 0,
        avgWaste: 0,
        avgTravel: 0,
        avgCarbonTotal: 0,
        avgScore: 0,
        count: 0,
        trend: [],
        breakdown: [],
      },
    });
  }

  // Monthly trend data
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const trend = await Sustainability.aggregate([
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

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const trendData = trend.map((m) => ({
    month: monthNames[m._id.month - 1],
    carbon: +m.avgCarbon.toFixed(2),
    score: Math.round(m.avgScore),
  }));

  const breakdown = [
    { name: "Energy", value: +stats[0].avgEnergy.toFixed(1) },
    { name: "Water", value: +stats[0].avgWater.toFixed(1) },
    { name: "Waste", value: +stats[0].avgWaste.toFixed(1) },
    { name: "Travel", value: +stats[0].avgTravel.toFixed(1) },
  ];

  res.json({
    success: true,
    data: {
      ...stats[0],
      trend: trendData,
      breakdown: breakdown,
    },
  });
});
