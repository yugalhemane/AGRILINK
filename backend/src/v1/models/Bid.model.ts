import mongoose, { Schema, Document } from "mongoose";

export interface IBid extends Document {
  listingId: mongoose.Types.ObjectId;
  dealerId: mongoose.Types.ObjectId;
  dealerName: string;
  amount: number;
  quantity: number;
  message?: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: Date;
  updatedAt: Date;
}

const BidSchema = new Schema<IBid>(
  {
    listingId: { type: Schema.Types.ObjectId, ref: "Listing", required: true, index: true },
    dealerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    dealerName: { type: String, required: true },
    amount: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 0 },
    message: { type: String },
    status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending", index: true },
  },
  { timestamps: true }
);

BidSchema.index({ listingId: 1, status: 1 });

export const Bid = mongoose.model<IBid>("Bid", BidSchema);

