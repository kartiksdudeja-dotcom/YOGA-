import mongoose from "mongoose";

const successStorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    age: { type: Number },
    location: { type: String, trim: true },

    condition: { type: String, trim: true }, // Health condition they had
    duration: { type: String, trim: true },  // e.g. "3 months of yoga"

    story: { type: String, required: true, trim: true },
    shortQuote: { type: String, trim: true, maxlength: 200 },

    beforeImage: { type: String },  // Optional before photo URL
    afterImage: { type: String },   // Optional after photo URL
    profileImage: { type: String }, // Profile photo URL

    cloudinaryIds: {
      before: { type: String },
      after: { type: String },
      profile: { type: String },
    },

    rating: { type: Number, min: 1, max: 5, default: 5 },
    isApproved: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false },

    views: { type: Number, default: 0 },

    relatedCondition: { type: mongoose.Schema.Types.ObjectId, ref: "HealthCondition" },
    submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Founder" },
  },
  { timestamps: true }
);

successStorySchema.index({ isApproved: 1, isFeatured: 1, createdAt: -1 });

export default mongoose.model("SuccessStory", successStorySchema);
