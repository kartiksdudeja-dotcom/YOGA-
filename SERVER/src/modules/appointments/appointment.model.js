import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },

    date: { type: Date, required: true },
    timeSlot: { type: String, required: true }, // e.g. "10:00 AM"

    sessionType: {
      type: String,
      enum: ["Consultation", "Yoga Session", "Health Assessment", "Group Class", "Other"],
      default: "Consultation",
    },

    healthCondition: { type: String, trim: true }, // e.g. "Back Pain"
    message: { type: String, trim: true },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled", "Completed", "No-Show"],
      default: "Pending",
    },

    assignedTo: { type: String, trim: true }, // Founder/Instructor name

    adminNotes: { type: String },

    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Index for date-based queries
appointmentSchema.index({ date: 1, status: 1 });
appointmentSchema.index({ email: 1 });

export default mongoose.model("Appointment", appointmentSchema);
