import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  email: string;
  name: string;
  role: "farmer" | "dealer" | "admin";
  profileComplete: boolean;
  verified: boolean;
  location?: string;
  businessId?: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    name: { type: String, required: true },
    role: { type: String, enum: ["farmer", "dealer", "admin"], required: true },
    profileComplete: { type: Boolean, default: false },
    verified: { type: Boolean, default: false },
    location: { type: String },
    businessId: { type: String },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>("User", UserSchema);

