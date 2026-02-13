import asyncHandler from "express-async-handler";
import Appointment from "../models/Appointment.js";
import Notification from "../models/Notification.js";

// @desc    Create new appointment (patient books)
// @route   POST /api/appointments
// @access  Private (patient)
export const createAppointment = asyncHandler(async (req, res) => {
  const { doctor, date, time, reason } = req.body;

  // Check for time slot conflict
  const conflict = await Appointment.findOne({
    doctor,
    date,
    time,
    status: "upcoming",
  });

  if (conflict) {
    res.status(400);
    throw new Error("This time slot is already booked. Please choose another.");
  }

  const appointment = await Appointment.create({
    patient: req.user._id,
    doctor,
    date,
    time,
    reason,
  });

  // Create Notification for the Doctor
  await Notification.create({
    recipient: doctor,
    sender: req.user._id,
    type: "appointment_booked",
    message: `New appointment booked by ${req.user.name} for ${new Date(date).toLocaleDateString()} at ${time}`,
    metadata: {
      appointmentId: appointment._id,
    },
  });

  const populated = await appointment.populate([
    { path: "doctor", select: "name specialization" },
    { path: "patient", select: "name email" },
  ]);

  res.status(201).json({ success: true, data: populated });
});

// @desc    Get appointments for logged-in patient
// @route   GET /api/appointments/my
// @access  Private (patient)
export const getMyAppointments = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const filter = { patient: req.user._id };
  if (status) filter.status = status;

  const appointments = await Appointment.find(filter)
    .populate("doctor", "name specialization")
    .sort({ date: -1 });

  res.json({ success: true, count: appointments.length, data: appointments });
});

// @desc    Get appointments for logged-in doctor
// @route   GET /api/appointments/doctor
// @access  Private (doctor)
export const getDoctorAppointments = asyncHandler(async (req, res) => {
  const { status, date } = req.query;
  const filter = { doctor: req.user._id };
  if (status) filter.status = status;
  if (date) {
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);
    filter.date = { $gte: start, $lte: end };
  }

  const appointments = await Appointment.find(filter)
    .populate("patient", "name email phone")
    .sort({ date: -1, time: 1 });

  res.json({ success: true, count: appointments.length, data: appointments });
});

// @desc    Update appointment status (cancel / complete)
// @route   PUT /api/appointments/:id/status
// @access  Private
export const updateAppointmentStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const appointment = await Appointment.findById(req.params.id);

  if (!appointment) {
    res.status(404);
    throw new Error("Appointment not found");
  }

  // Authorization: patient can cancel own, doctor can complete/cancel own
  const isPatient = appointment.patient.toString() === req.user._id.toString();
  const isDoctor = appointment.doctor.toString() === req.user._id.toString();
  const isAdmin = req.user.role === "admin";

  if (!isPatient && !isDoctor && !isAdmin) {
    res.status(403);
    throw new Error("Not authorized to update this appointment");
  }

  if (status === "completed" && !isDoctor && !isAdmin) {
    res.status(403);
    throw new Error("Only doctors can mark appointments as completed");
  }

  if (appointment.status !== "upcoming") {
    res.status(400);
    throw new Error(`Cannot change status of a ${appointment.status} appointment`);
  }

  appointment.status = status;
  if (req.body.notes) appointment.notes = req.body.notes;
  if (req.body.prescription) appointment.prescription = req.body.prescription;

  await appointment.save();

  const populated = await appointment.populate([
    { path: "doctor", select: "name specialization" },
    { path: "patient", select: "name email" },
  ]);

  res.json({ success: true, data: populated });
});

// @desc    Get single appointment
// @route   GET /api/appointments/:id
// @access  Private
export const getAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id)
    .populate("doctor", "name specialization")
    .populate("patient", "name email phone");

  if (!appointment) {
    res.status(404);
    throw new Error("Appointment not found");
  }

  // Only related patient, doctor, or admin can view
  const isPatient = appointment.patient._id.toString() === req.user._id.toString();
  const isDoctor = appointment.doctor._id.toString() === req.user._id.toString();
  const isAdmin = req.user.role === "admin";

  if (!isPatient && !isDoctor && !isAdmin) {
    res.status(403);
    throw new Error("Not authorized to view this appointment");
  }

  res.json({ success: true, data: appointment });
});
