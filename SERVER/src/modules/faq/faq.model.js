import mongoose from "mongoose";

const faqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },

    category: {
      type: String,
      enum: ["General", "Yoga", "Health", "Booking", "Pricing", "Other"],
      default: "General",
    },

    displayOrder: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },

    views: { type: Number, default: 0 },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Founder" },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Founder" },
  },
  { timestamps: true }
);

faqSchema.index({ category: 1, displayOrder: 1 });

export default mongoose.model("FAQ", faqSchema);
