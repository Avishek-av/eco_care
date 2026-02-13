import mongoose from "mongoose";

const dietPreferenceSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    selectedFoods: [
      {
        foodId: String,
        foodName: String,
        selected: Boolean,
      },
    ],
    mealPlans: {
      breakfast: [
        {
          foodId: String,
          foodName: String,
          servingSize: String,
          quantity: Number, // multiplier for serving size
          calories: Number,
          protein: Number,
          carbs: Number,
          fats: Number,
        },
      ],
      lunch: [
        {
          foodId: String,
          foodName: String,
          servingSize: String,
          quantity: Number,
          calories: Number,
          protein: Number,
          carbs: Number,
          fats: Number,
        },
      ],
      dinner: [
        {
          foodId: String,
          foodName: String,
          servingSize: String,
          quantity: Number,
          calories: Number,
          protein: Number,
          carbs: Number,
          fats: Number,
        },
      ],
    },
    dailyTargets: {
      calories: { type: Number, default: 2000 },
      protein: { type: Number, default: 50 },
      carbs: { type: Number, default: 300 },
      fats: { type: Number, default: 65 },
    },
    status: {
      type: String,
      enum: ["pending", "active", "inactive"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("DietPreference", dietPreferenceSchema);
