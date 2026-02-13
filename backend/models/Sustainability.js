import mongoose from "mongoose";

const sustainabilitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Input fields
    energyUsage: {
      type: Number,
      required: [true, "Energy usage (kWh) is required"],
      min: 0,
    },
    waterUsage: {
      type: Number,
      required: [true, "Water usage (liters) is required"],
      min: 0,
    },
    wasteGenerated: {
      type: Number,
      required: [true, "Waste generated (kg) is required"],
      min: 0,
    },
    travelDistance: {
      type: Number,
      required: [true, "Travel distance (km) is required"],
      min: 0,
    },
    foodWaste: {
      type: Number,
      default: 0,
      min: 0,
    },
    otherWaste: {
      type: Number,
      default: 0,
      min: 0,
    },
    // Computed results
    score: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    carbonFootprint: {
      energy: { type: Number, default: 0 },
      water: { type: Number, default: 0 },
      waste: { type: Number, default: 0 },
      travel: { type: Number, default: 0 },
      foodWaste: { type: Number, default: 0 },
      otherWaste: { type: Number, default: 0 },
      total: { type: Number, default: 0 },
    },
    rating: {
      type: String,
      enum: ["Excellent", "Good", "Average", "Poor"],
      default: "Average",
    },
    suggestions: [
      {
        type: String,
      },
    ],
    isOrganization: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

sustainabilitySchema.index({ user: 1, createdAt: -1 });

const Sustainability = mongoose.model("Sustainability", sustainabilitySchema);
export default Sustainability;
