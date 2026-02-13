import asyncHandler from "express-async-handler";
import MedicineHistory from "../models/MedicineHistory.js";

// @desc    Get medicine history for user
// @route   GET /api/medicine-history
// @access  Private
const getMedicineHistory = asyncHandler(async (req, res) => {
  const medicineHistory = await MedicineHistory.find({ user: req.user.id })
    .populate("medicine", "name category price")
    .populate("doctor", "name specialization")
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    data: medicineHistory,
  });
});

// @desc    Add medicine to history
// @route   POST /api/medicine-history
// @access  Private
const addMedicineHistory = asyncHandler(async (req, res) => {
  const {
    medicine,
    medicineName,
    dosage,
    startDate,
    endDate,
    frequency,
    prescribed,
    doctor,
    reason,
  } = req.body;

  const medicineRecord = await MedicineHistory.create({
    user: req.user.id,
    medicine,
    medicineName,
    dosage,
    startDate,
    endDate,
    frequency,
    prescribed,
    doctor: doctor || null,
    reason,
  });

  await medicineRecord.populate("medicine", "name category price");
  await medicineRecord.populate("doctor", "name specialization");

  res.status(201).json({
    success: true,
    data: medicineRecord,
  });
});

// @desc    Update medicine history status
// @route   PUT /api/medicine-history/:id
// @access  Private
const updateMedicineHistory = asyncHandler(async (req, res) => {
  const { status } = req.body;

  let medicineRecord = await MedicineHistory.findById(req.params.id);

  if (!medicineRecord) {
    res.status(404);
    throw new Error("Medicine history record not found");
  }

  medicineRecord = await MedicineHistory.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  ).populate("medicine", "name category price");

  res.json({
    success: true,
    data: medicineRecord,
  });
});

export { getMedicineHistory, addMedicineHistory, updateMedicineHistory };
