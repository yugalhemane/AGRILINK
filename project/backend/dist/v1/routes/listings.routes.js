import { Router } from "express";
import { z } from "zod";
import { listings } from "../store.js";
import { attachListingBidsRoutes } from "./bids.routes.js";
import { requireAuth } from "../middleware/auth.js";
export const router = Router();
router.get("/", (_req, res) => {
    return res.json({ listings });
});
router.get("/:id", (req, res) => {
    const found = listings.find((l) => l.id === req.params.id);
    if (!found)
        return res.status(404).json({ error: "Not found" });
    return res.json({ listing: found });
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
});
router.post("/", requireAuth, (req, res) => {
    if (req.user.role !== "farmer")
        return res.status(403).json({ error: "Only farmers can create listings" });
    const parsed = createSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const now = new Date().toISOString();
    const listing = {
        id: Date.now().toString(),
        farmerId: req.user.id,
        farmerName: req.user.name,
        status: "active",
        contactPhone: req.user.email,
        createdAt: now,
        ...parsed.data,
    };
    listings.unshift(listing);
    return res.status(201).json({ listing });
});
const updateSchema = createSchema
    .partial()
    .extend({ status: z.enum(["active", "sold", "reserved"]).optional() });
router.patch("/:id", requireAuth, (req, res) => {
    const idx = listings.findIndex((l) => l.id === req.params.id);
    if (idx === -1)
        return res.status(404).json({ error: "Not found" });
    const listing = listings[idx];
    if (listing.farmerId !== req.user.id && req.user.role !== "admin") {
        return res.status(403).json({ error: "Forbidden" });
    }
    const parsed = updateSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    listings[idx] = { ...listing, ...parsed.data };
    return res.json({ listing: listings[idx] });
});
router.delete("/:id", requireAuth, (req, res) => {
    const idx = listings.findIndex((l) => l.id === req.params.id);
    if (idx === -1)
        return res.status(404).json({ error: "Not found" });
    const listing = listings[idx];
    if (listing.farmerId !== req.user.id && req.user.role !== "admin") {
        return res.status(403).json({ error: "Forbidden" });
    }
    listings.splice(idx, 1);
    return res.status(204).send();
});
// mount nested bids routes
attachListingBidsRoutes(router);
