import { Router } from "express";
import { z } from "zod";
import { Bid } from "../models/Bid.model.js";
import { Listing } from "../models/Listing.model.js";
import { requireAuth } from "../middleware/auth.js";
import { normalizeDocument } from "../utils/response.js";
export const router = Router();
/**
 * @swagger
 * /api/bids:
 *   get:
 *     summary: Get all bids for current user
 *     tags: [Bids]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, accepted, rejected]
 *         description: Filter by bid status
 *     responses:
 *       200:
 *         description: List of bids
 */
router.get("/", requireAuth, async (req, res) => {
    try {
        const { status } = req.query;
        const query = { dealerId: req.user._id };
        if (status) {
            query.status = status;
        }
        const bids = await Bid.find(query)
            .populate("listingId", "cropType variety quantity pricePerUnit farmerName")
            .sort({ createdAt: -1 })
            .lean();
        return res.json({ bids: normalizeDocument(bids) });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
});
/**
 * @swagger
 * /api/bids/{id}:
 *   get:
 *     summary: Get bid by ID
 *     tags: [Bids]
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
 *         description: Bid details
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Bid not found
 */
router.get("/:id", requireAuth, async (req, res) => {
    try {
        const bid = await Bid.findById(req.params.id).lean();
        if (!bid)
            return res.status(404).json({ error: "Not found" });
        if (req.user.role === "farmer") {
            const listing = await Listing.findById(bid.listingId);
            if (!listing || listing.farmerId.toString() !== req.user._id.toString())
                return res.status(403).json({ error: "Forbidden" });
        }
        else if (req.user.role === "dealer" &&
            bid.dealerId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ error: "Forbidden" });
        }
        return res.json({ bid: normalizeDocument(bid) });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
});
const updateSchema = z.object({
    status: z.enum(["pending", "accepted", "rejected"]),
});
/**
 * @swagger
 * /api/bids/{id}:
 *   patch:
 *     summary: Update bid status
 *     tags: [Bids]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, accepted, rejected]
 *     responses:
 *       200:
 *         description: Bid updated
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Bid not found
 */
router.patch("/:id", requireAuth, async (req, res) => {
    try {
        const bid = await Bid.findById(req.params.id);
        if (!bid)
            return res.status(404).json({ error: "Not found" });
        const listing = await Listing.findById(bid.listingId);
        if (!listing)
            return res.status(404).json({ error: "Listing not found" });
        if (listing.farmerId.toString() !== req.user._id.toString() &&
            req.user.role !== "admin") {
            return res.status(403).json({ error: "Forbidden" });
        }
        const parsed = updateSchema.safeParse(req.body);
        if (!parsed.success)
            return res.status(400).json({ error: parsed.error.flatten() });
        bid.status = parsed.data.status;
        await bid.save();
        return res.json({ bid: normalizeDocument(bid) });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
});
// Helper mount function used by listings.routes
export function attachListingBidsRoutes(listingRouter) {
    const createSchema = z.object({
        amount: z.number().positive(),
        quantity: z.number().positive(),
        message: z.string().optional(),
    });
    /**
     * @swagger
     * /api/listings/{id}/bids:
     *   get:
     *     summary: Get bids for a listing
     *     tags: [Bids]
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
     *         description: List of bids
     *       403:
     *         description: Forbidden
     *       404:
     *         description: Listing not found
     */
    listingRouter.get("/:id/bids", requireAuth, async (req, res) => {
        try {
            const listing = await Listing.findById(req.params.id);
            if (!listing)
                return res.status(404).json({ error: "Listing not found" });
            if (req.user.role === "farmer" &&
                listing.farmerId.toString() !== req.user._id.toString()) {
                return res.status(403).json({ error: "Forbidden" });
            }
            const listingBids = await Bid.find({ listingId: listing._id })
                .sort({ createdAt: -1 })
                .lean();
            return res.json({ bids: normalizeDocument(listingBids) });
        }
        catch (error) {
            return res.status(500).json({ error: error.message });
        }
    });
    /**
     * @swagger
     * /api/listings/{id}/bids:
     *   post:
     *     summary: Place a bid on a listing
     *     tags: [Bids]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - amount
     *               - quantity
     *             properties:
     *               amount:
     *                 type: number
     *               quantity:
     *                 type: number
     *               message:
     *                 type: string
     *     responses:
     *       201:
     *         description: Bid placed
     *       403:
     *         description: Only dealers can bid
     *       404:
     *         description: Listing not found
     */
    listingRouter.post("/:id/bids", requireAuth, async (req, res) => {
        if (req.user.role !== "dealer")
            return res.status(403).json({ error: "Only dealers can bid" });
        try {
            const listing = await Listing.findById(req.params.id);
            if (!listing)
                return res.status(404).json({ error: "Listing not found" });
            const parsed = createSchema.safeParse(req.body);
            if (!parsed.success)
                return res.status(400).json({ error: parsed.error.flatten() });
            const bid = new Bid({
                listingId: listing._id,
                dealerId: req.user._id,
                dealerName: req.user.name,
                status: "pending",
                ...parsed.data,
            });
            await bid.save();
            return res.status(201).json({ bid: normalizeDocument(bid) });
        }
        catch (error) {
            return res.status(500).json({ error: error.message });
        }
    });
}
