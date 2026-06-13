import { hashPassword } from "./services/otp.js";
// Initialize users with hashed passwords
const initializeUsers = async () => {
    const farmerPassword = await hashPassword("farmer123");
    const dealerPassword = await hashPassword("dealer123");
    const adminPassword = await hashPassword("admin123");
    return [
        {
            id: "1",
            email: "farmer@agrilink.com",
            name: "Rajesh Kumar",
            role: "farmer",
            profileComplete: true,
            verified: true,
            location: "Punjab, India",
            password: farmerPassword,
        },
        {
            id: "2",
            email: "dealer@agrilink.com",
            name: "Agri Traders Ltd",
            role: "dealer",
            profileComplete: true,
            verified: true,
            location: "Delhi, India",
            businessId: "AT123456",
            password: dealerPassword,
        },
        {
            id: "3",
            email: "admin@agrilink.com",
            name: "Admin User",
            role: "admin",
            profileComplete: true,
            verified: true,
            password: adminPassword,
        },
    ];
};
export const users = [];
export const listings = [
    {
        id: "1",
        farmerId: "1",
        farmerName: "Rajesh Kumar",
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
        createdAt: "2024-01-15T10:30:00Z",
        contactPhone: "+91-9876543210",
    },
    {
        id: "2",
        farmerId: "1",
        farmerName: "Rajesh Kumar",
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
        createdAt: "2024-01-10T14:20:00Z",
        contactPhone: "+91-9876543210",
    },
];
export const bids = [];
export const messages = [];
// Initialize users on startup
initializeUsers().then((initializedUsers) => {
    users.push(...initializedUsers);
    console.log("Users initialized with passwords");
});
