import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
    {
        recipient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        sender: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        type: {
            type: String,
            enum: ["appointment_booked", "appointment_cancelled", "order_placed", "message_received"],
            required: true,
        },
        message: {
            type: String,
            required: true,
        },
        metadata: {
            appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment" },
            orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
        },
        isRead: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

const Notification = mongoose.model("Notification", notificationSchema);

export default Notification;
