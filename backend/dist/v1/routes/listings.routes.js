import { Router } from "express";
import { z } from "zod";
import { Listing } from "../models/Listing.model.js";
import { attachListingBidsRoutes } from "./bids.routes.js";
import { requireAuth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { uploadImage } from "../services/cloudinary.js";
import { normalizeDocument } from "../utils/response.js";
export const router = Router();
/**
 * @swagger
 * /api/listings:
 *   get:
 *     summary: Get all listings with search, filter, and pagination
 *     tags: [Listings]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search term for crop type, variety, description, or location
 *       - in: query
 *         name: cropType
 *         schema:
 *           type: string
 *         description: Filter by crop type
 *       - in: query
 *         name: location
 *         schema:
 *           type: string
 *         description: Filter by location
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [active, sold, reserved]
 *         description: Filter by status
 *       - in: query
 *         name: minPrice
 *         schema:
 *           type: number
 *         description: Minimum price per unit
 *       - in: query
 *         name: maxPrice
 *         schema:
 *           type: number
 *         description: Maximum price per unit
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *         description: Items per page
 *     responses:
 *       200:
 *         description: List of listings
 */
router.get("/", async (req, res) => {
    try {
        const { search, cropType, location, status, minPrice, maxPrice, page = "1", limit = "20", } = req.query;
        const pageNum = parseInt(page, 10);
        const limitNum = parseInt(limit, 10);
        const skip = (pageNum - 1) * limitNum;
        // Build query
        const query = {};
        if (status) {
            query.status = status;
        }
        if (cropType) {
            query.cropType = new RegExp(cropType, "i");
        }
        if (location) {
            query.location = new RegExp(location, "i");
        }
        if (minPrice || maxPrice) {
            query.pricePerUnit = {};
            if (minPrice)
                query.pricePerUnit.$gte = parseFloat(minPrice);
            if (maxPrice)
                query.pricePerUnit.$lte = parseFloat(maxPrice);
        }
        // Text search
        if (search) {
            query.$text = { $search: search };
        }
        // Execute query
        let listingsQuery = Listing.find(query).sort({ createdAt: -1 });
        if (search) {
            listingsQuery = listingsQuery.sort({ score: { $meta: "textScore" } });
        }
        const total = await Listing.countDocuments(query);
        const listings = await listingsQuery.skip(skip).limit(limitNum).lean();
        return res.json({
            listings: normalizeDocument(listings),
            pagination: {
                page: pageNum,
                limit: limitNum,
                total,
                pages: Math.ceil(total / limitNum),
            },
        });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
});
/**
 * @swagger
 * /api/listings/{id}:
 *   get:
 *     summary: Get listing by ID
 *     tags: [Listings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Listing details
 *       404:
 *         description: Listing not found
 */
router.get("/:id", async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id).lean();
        if (!listing)
            return res.status(404).json({ error: "Not found" });
        return res.json({ listing: normalizeDocument(listing) });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
});
const createSchema = z.object({
    cropType: z.string().min(1),
    variety: z.string().min(1),
    quantity: z.number().positive(),
    unit: z.string().min(1),
    pricePerUnit: z.number().positive(),
    grade: z.string().min(1),
    harvestDate: z.string().min(1),
    location: z.string().min(1),
    description: z.string().min(1),
    images: z.array(z.string()).default([]),
    contactPhone: z.string().optional(),
});
/**
 * @swagger
 * /api/listings:
 *   post:
 *     summary: Create a new listing
 *     tags: [Listings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cropType
 *               - variety
 *               - quantity
 *               - unit
 *               - pricePerUnit
 *               - grade
 *               - harvestDate
 *               - location
 *               - description
 *             properties:
 *               cropType:
 *                 type: string
 *               variety:
 *                 type: string
 *               quantity:
 *                 type: number
 *               unit:
 *                 type: string
 *               pricePerUnit:
 *                 type: number
 *               grade:
 *                 type: string
 *               harvestDate:
 *                 type: string
 *               location:
 *                 type: string
 *               description:
 *                 type: string
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Listing created
 *       403:
 *         description: Only farmers can create listings
 */
router.post("/", requireAuth, async (req, res) => {
    if (req.user.role !== "farmer")
        return res.status(403).json({ error: "Only farmers can create listings" });
    const parsed = createSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    try {
        const listing = new Listing({
            farmerId: req.user._id,
            farmerName: req.user.name,
            status: "active",
            contactPhone: req.user.email,
            ...parsed.data,
        });
        await listing.save();
        return res.status(201).json({ listing: normalizeDocument(listing) });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
});
/**
 * @swagger
 * /api/listings/{id}:
 *   patch:
 *     summary: Update a listing
 *     tags: [Listings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Listing updated
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Listing not found
 */
const updateSchema = createSchema
    .partial()
    .extend({ status: z.enum(["active", "sold", "reserved"]).optional() });
router.patch("/:id", requireAuth, async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);
        if (!listing)
            return res.status(404).json({ error: "Not found" });
        if (listing.farmerId.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json({ error: "Forbidden" });
        }
        const parsed = updateSchema.safeParse(req.body);
        if (!parsed.success)
            return res.status(400).json({ error: parsed.error.flatten() });
        Object.assign(listing, parsed.data);
        await listing.save();
        return res.json({ listing: normalizeDocument(listing) });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
});
/**
 * @swagger
 * /api/listings/{id}:
 *   delete:
 *     summary: Delete a listing
 *     tags: [Listings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Listing deleted
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Listing not found
 */
router.delete("/:id", requireAuth, async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);
        if (!listing)
            return res.status(404).json({ error: "Not found" });
        if (listing.farmerId.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json({ error: "Forbidden" });
        }
        await Listing.findByIdAndDelete(req.params.id);
        return res.status(204).send();
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
});
/**
 * @swagger
 * /api/listings/{id}/upload:
 *   post:
 *     summary: Upload images for a listing
 *     tags: [Listings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       200:
 *         description: Images uploaded
 */
router.post("/:id/upload", requireAuth, upload.array("images", 5), async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);
        if (!listing)
            return res.status(404).json({ error: "Not found" });
        if (listing.farmerId.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json({ error: "Forbidden" });
        }
        const files = req.files;
        if (!files || files.length === 0) {
            return res.status(400).json({ error: "No files uploaded" });
        }
        const isCloudinaryConfigured = process.env.CLOUDINARY_CLOUD_NAME &&
            process.env.CLOUDINARY_API_KEY &&
            process.env.CLOUDINARY_API_SECRET;
        let imageUrls = [];
        if (!isCloudinaryConfigured) {
            // Graceful fallback for local development if Cloudinary is not set up
            const mockUrls = [
                "https://images.pexels.com/photos/2252584/pexels-photo-2252584.jpeg?auto=compress&cs=tinysrgb&w=600", // Wheat
                "https://images.pexels.com/photos/259280/pexels-photo-259280.jpeg?auto=compress&cs=tinysrgb&w=600", // Corn
                "https://images.pexels.com/photos/2990610/pexels-photo-2990610.jpeg?auto=compress&cs=tinysrgb&w=600", // Potatoes
                "https://images.pexels.com/photos/1112080/pexels-photo-1112080.jpeg?auto=compress&cs=tinysrgb&w=600", // Tomatoes
                "https://images.pexels.com/photos/1483880/pexels-photo-1483880.jpeg?auto=compress&cs=tinysrgb&w=600", // Cotton
                "https://images.pexels.com/photos/265242/pexels-photo-265242.jpeg?auto=compress&cs=tinysrgb&w=600", // Rice
                "https://images.pexels.com/photos/2255459/pexels-photo-2255459.jpeg?auto=compress&cs=tinysrgb&w=600" // Carrots
            ];
            imageUrls = files.map((_, index) => {
                return mockUrls[(index + Math.floor(Math.random() * mockUrls.length)) % mockUrls.length];
            });
        }
        else {
            const uploadPromises = files.map((file) => uploadImage(file, "agrilink/listings"));
            const uploadResults = await Promise.all(uploadPromises);
            imageUrls = uploadResults.map((result) => result.secure_url);
        }
        listing.images = [...listing.images, ...imageUrls];
        await listing.save();
        return res.json({ listing: normalizeDocument(listing), uploadedImages: imageUrls });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
});
// mount nested bids routes
attachListingBidsRoutes(router);
