import { Router } from "express";
import { z } from "zod";
import { messages } from "../store.js";
import { requireAuth } from "../middleware/auth.js";
export const router = Router();
router.get("/", requireAuth, (req, res) => {
    const { withUser, listingId } = req.query;
    let result = messages.filter((m) => m.senderId === req.user.id || m.receiverId === req.user.id);
    if (withUser) {
        result = result.filter((m) => (m.senderId === req.user.id && m.receiverId === withUser) ||
            (m.receiverId === req.user.id && m.senderId === withUser));
    }
    if (listingId) {
        result = result.filter((m) => m.listingId === listingId);
    }
    return res.json({ messages: result });
});
const createSchema = z.object({
    receiverId: z.string().min(1),
    listingId: z.string().optional(),
    message: z.string().min(1),
});
router.post("/", requireAuth, (req, res) => {
    const parsed = createSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const msg = {
        id: Date.now().toString(),
        senderId: req.user.id,
        read: false,
        timestamp: new Date().toISOString(),
        ...parsed.data,
    };
    messages.push(msg);
    return res.status(201).json({ message: msg });
});
