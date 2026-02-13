import asyncHandler from "express-async-handler";
import DietPreference from "../models/DietPreference.js";

// @desc    Get diet preferences for user
// @route   GET /api/diet-preferences
// @access  Private
const getDietPreferences = asyncHandler(async (req, res) => {
  const dietPref = await DietPreference.findOne({ user: req.user.id });

  if (!dietPref) {
    return res.json({
      success: true,
      data: null,
    });
  }

  res.json({
    success: true,
    data: dietPref,
  });
});

// @desc    Create or update diet preferences
// @route   POST /api/diet-preferences
// @access  Private
const saveDietPreferences = asyncHandler(async (req, res) => {
  const { selectedFoods, mealPlans, dailyTargets } = req.body;

  let dietPref = await DietPreference.findOne({ user: req.user.id });

  if (dietPref) {
    // Update existing
    dietPref.selectedFoods = selectedFoods;
    dietPref.mealPlans = mealPlans;
    dietPref.dailyTargets = dailyTargets;
    dietPref.status = "active";
    await dietPref.save();
  } else {
    // Create new
    dietPref = await DietPreference.create({
      user: req.user.id,
      selectedFoods,
      mealPlans,
      dailyTargets,
      status: "active",
    });
  }

  res.json({
    success: true,
    data: dietPref,
    message: "Diet preferences saved successfully",
  });
});

// @desc    Get recommended meal plan
// @route   GET /api/diet-preferences/meal-plan
// @access  Private
const getMealPlan = asyncHandler(async (req, res) => {
  const dietPref = await DietPreference.findOne({ user: req.user.id });

  if (!dietPref) {
    res.status(404);
    throw new Error("No diet preferences found");
  }

  res.json({
    success: true,
    data: {
      mealPlans: dietPref.mealPlans,
      dailyTargets: dietPref.dailyTargets,
    },
  });
});

export { getDietPreferences, saveDietPreferences, getMealPlan };
