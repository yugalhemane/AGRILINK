import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/auth.js";
import { users } from "../store.js";
export const router = Router();
router.get("/me", requireAuth, (req, res) => {
    return res.json({ user: req.user });
});
const updateSchema = z.object({
    name: z.string().min(1).optional(),
    location: z.string().min(1).optional(),
    businessId: z.string().min(1).optional(),
    profileComplete: z.boolean().optional(),
});
router.patch("/me", requireAuth, (req, res) => {
    const parsed = updateSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const idx = users.findIndex((u) => u.id === req.user.id);
    users[idx] = { ...users[idx], ...parsed.data };
    return res.json({ user: users[idx] });
});
