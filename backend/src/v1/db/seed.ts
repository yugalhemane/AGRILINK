import { connectDB, disconnectDB } from "./connection.js";
import { User } from "../models/User.model.js";
import { Listing } from "../models/Listing.model.js";
import { hashPassword } from "../services/otp.js";

async function seed() {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Listing.deleteMany({});

    // Create users
    const farmerPassword = await hashPassword("farmer123");
    const dealerPassword = await hashPassword("dealer123");
    const adminPassword = await hashPassword("admin123");

    const farmer = new User({
      email: "farmer@agrilink.com",
      name: "Rajesh Kumar",
      role: "farmer",
      profileComplete: true,
      verified: true,
      location: "Punjab, India",
      password: farmerPassword,
    });

    const dealer = new User({
      email: "dealer@agrilink.com",
      name: "Agri Traders Ltd",
      role: "dealer",
      profileComplete: true,
      verified: true,
      location: "Delhi, India",
      businessId: "AT123456",
      password: dealerPassword,
    });

    const admin = new User({
      email: "admin@agrilink.com",
      name: "Admin User",
      role: "admin",
      profileComplete: true,
      verified: true,
      password: adminPassword,
    });

    await farmer.save();
    await dealer.save();
    await admin.save();

    // Create listings
    const listing1 = new Listing({
      farmerId: farmer._id,
      farmerName: farmer.name,
      cropType: "Wheat",
      variety: "HD-2967",
      quantity: 50,
      unit: "quintals",
      pricePerUnit: 2100,
      grade: "A",
      harvestDate: "2024-04-15",
      location: "Ludhiana, Punjab",
      description: "High quality wheat, properly dried and cleaned. Ready for immediate delivery.",
      images: [
        "https://images.pexels.com/photos/326082/pexels-photo-326082.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750",
      ],
      status: "active",
      contactPhone: "+91-9876543210",
    });

    const listing2 = new Listing({
      farmerId: farmer._id,
      farmerName: farmer.name,
      cropType: "Rice",
      variety: "Basmati 1121",
      quantity: 25,
      unit: "quintals",
      pricePerUnit: 4500,
      grade: "Premium",
      harvestDate: "2024-03-20",
      location: "Amritsar, Punjab",
      description: "Premium Basmati rice with long grains and excellent aroma.",
      images: [
        "https://images.pexels.com/photos/33199/wheat-field-wheat-yellow-grain.jpg?auto=compress&cs=tinysrgb&w=1260&h=750",
      ],
      status: "active",
      contactPhone: "+91-9876543210",
    });

    await listing1.save();
    await listing2.save();

    console.log("✅ Database seeded successfully!");
    console.log("Users created:");
    console.log("  - farmer@agrilink.com / farmer123");
    console.log("  - dealer@agrilink.com / dealer123");
    console.log("  - admin@agrilink.com / admin123");

    await disconnectDB();
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    await disconnectDB();
    process.exit(1);
  }
}

seed();

