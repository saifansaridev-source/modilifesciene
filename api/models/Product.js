import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    composition: { type: String, trim: true },
    category: {
      type: String,
      required: true,
      enum: [
        "Tablets",
        "Syrups & Suspensions",
        "Injections",
        "Capsules",
        "Dry Syrup",
        "Gel & Ointment",
        "Oral Solution / Nano Shot",
      ],
    },
    description: { type: String, trim: true },
    packSize: { type: String, trim: true },
    imageUrl: { type: String, required: true },
    imagePublicId: { type: String, required: true },
    isFeatured: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
