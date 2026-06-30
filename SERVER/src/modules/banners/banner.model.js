import mongoose from "mongoose";

const bannerSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, trim: true },

    image: {
      url: { type: String, required: true },
      cloudinaryId: { type: String },
      alt: { type: String, default: "" },
    },

    ctaText: { type: String, trim: true },   // e.g. "Book Now"
    ctaLink: { type: String, trim: true },   // e.g. "/appointments"

    position: {
      type: String,
      enum: ["Hero", "About", "Services", "Contact", "Blog", "Custom"],
      default: "Hero",
    },

    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },

    startDate: { type: Date },
    endDate: { type: Date },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Founder" },
  },
  { timestamps: true }
);

bannerSchema.index({ position: 1, isActive: 1, displayOrder: 1 });

export default mongoose.model("Banner", bannerSchema);
