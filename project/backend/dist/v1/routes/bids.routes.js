import { Router } from "express";
import { z } from "zod";
import { bids, listings } from "../store.js";
import { requireAuth } from "../middleware/auth.js";
export const router = Router();
router.get("/by-listing/:listingId", (_req, res) => {
    return res.json({ message: "Use GET /api/listings/:id/bids" });
});
// Nested under listings as well (configured in listings.routes with mount)
router.get("/:id", requireAuth, (req, res) => {
    const bid = bids.find((b) => b.id === req.params.id);
    if (!bid)
        return res.status(404).json({ error: "Not found" });
    if (req.user.role === "farmer") {
        const listing = listings.find((l) => l.id === bid.listingId);
        if (!listing || listing.farmerId !== req.user.id)
            return res.status(403).json({ error: "Forbidden" });
    }
    else if (req.user.role === "dealer" && bid.dealerId !== req.user.id) {
        return res.status(403).json({ error: "Forbidden" });
    }
    return res.json({ bid });
});
const updateSchema = z.object({
    status: z.enum(["pending", "accepted", "rejected"]),
});
router.patch("/:id", requireAuth, (req, res) => {
    const idx = bids.findIndex((b) => b.id === req.params.id);
    if (idx === -1)
        return res.status(404).json({ error: "Not found" });
    const bid = bids[idx];
    // Farmers owning the listing or admin can change status
    const listing = listings.find((l) => l.id === bid.listingId);
    if (!listing)
        return res.status(404).json({ error: "Listing not found" });
    if (listing.farmerId !== req.user.id && req.user.role !== "admin") {
        return res.status(403).json({ error: "Forbidden" });
    }
    const parsed = updateSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    bids[idx] = { ...bid, ...parsed.data };
    return res.json({ bid: bids[idx] });
});
// Helper mount function used by listings.routes
export function attachListingBidsRoutes(listingRouter) {
    const createSchema = z.object({
        amount: z.number().positive(),
        quantity: z.number().positive(),
        message: z.string().optional(),
    });
    listingRouter.get("/:id/bids", requireAuth, (req, res) => {
        const listing = listings.find((l) => l.id === req.params.id);
        if (!listing)
            return res.status(404).json({ error: "Listing not found" });
        if (req.user.role === "farmer" && listing.farmerId !== req.user.id) {
            return res.status(403).json({ error: "Forbidden" });
        }
        const listingBids = bids.filter((b) => b.listingId === listing.id);
        return res.json({ bids: listingBids });
    });
    listingRouter.post("/:id/bids", requireAuth, (req, res) => {
        if (req.user.role !== "dealer")
            return res.status(403).json({ error: "Only dealers can bid" });
        const listing = listings.find((l) => l.id === req.params.id);
        if (!listing)
            return res.status(404).json({ error: "Listing not found" });
        const parsed = createSchema.safeParse(req.body);
        if (!parsed.success)
            return res.status(400).json({ error: parsed.error.flatten() });
        const bid = {
            id: Date.now().toString(),
            listingId: listing.id,
            dealerId: req.user.id,
            dealerName: req.user.name,
            status: "pending",
            createdAt: new Date().toISOString(),
            ...parsed.data,
        };
        bids.unshift(bid);
        return res.status(201).json({ bid });
    });
}
