export type Role = "farmer" | "dealer" | "admin";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  profileComplete: boolean;
  verified: boolean;
  location?: string;
  businessId?: string;
  password?: string; // Only for internal use, never sent to client
}

export interface Listing {
  id: string;
  farmerId: string;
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
  createdAt: string;
  contactPhone?: string;
}

export interface Bid {
  id: string;
  listingId: string;
  dealerId: string;
  dealerName: string;
  amount: number;
  quantity: number;
  message?: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  listingId?: string;
  message: string;
  timestamp: string;
  read: boolean;
}
