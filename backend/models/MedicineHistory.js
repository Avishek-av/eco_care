import mongoose from "mongoose";

const medicineHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    medicine: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    medicineName: {
      type: String,
      required: true,
    },
    dosage: {
      type: String,
      default: "As prescribed",
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    frequency: {
      type: String,
      enum: ["Once daily", "Twice daily", "Three times daily", "As needed"],
      default: "Once daily",
    },
    prescribed: {
      type: Boolean,
      default: false,
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    reason: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["active", "completed", "discontinued"],
      default: "active",
    },
  },
  { timestamps: true }
);

export default mongoose.model("MedicineHistory", medicineHistorySchema);
