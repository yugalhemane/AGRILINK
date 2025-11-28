import mongoose, { Schema, Document } from "mongoose";

export interface IListing extends Document {
  farmerId: mongoose.Types.ObjectId;
  farmerName: string;
  cropType: string;
  variety: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  grade: string;
  harvestDate: string;
  location: string;
  description: string;
  images: string[];
  status: "active" | "sold" | "reserved";
  contactPhone?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ListingSchema = new Schema<IListing>(
  {
    farmerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    farmerName: { type: String, required: true },
    cropType: { type: String, required: true, index: true },
    variety: { type: String, required: true },
    quantity: { type: Number, required: true, min: 0 },
    unit: { type: String, required: true },
    pricePerUnit: { type: Number, required: true, min: 0 },
    grade: { type: String, required: true },
    harvestDate: { type: String, required: true },
    location: { type: String, required: true, index: true },
    description: { type: String, required: true },
    images: [{ type: String }],
    status: { type: String, enum: ["active", "sold", "reserved"], default: "active", index: true },
    contactPhone: { type: String },
  },
  { timestamps: true }
);

// Indexes for search
ListingSchema.index({ cropType: "text", variety: "text", description: "text", location: "text" });
ListingSchema.index({ status: 1, createdAt: -1 });

export const Listing = mongoose.model<IListing>("Listing", ListingSchema);

