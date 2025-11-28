import { Router } from "express";
import { z } from "zod";
import { requireAuth, AuthRequest } from "../middleware/auth.js";
import { User } from "../models/User.model.js";
import { normalizeDocument } from "../utils/response.js";

export const router = Router();

/**
 * @swagger
 * /api/users/me:
 *   get:
 *     summary: Get current user profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile
 */
router.get("/me", requireAuth, async (req: AuthRequest, res) => {
  try {
    const user = await User.findById(req.user!._id).select("-password").lean();
    return res.json({ user: normalizeDocument(user) });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});

const updateSchema = z.object({
  name: z.string().min(1).optional(),
  location: z.string().min(1).optional(),
  businessId: z.string().min(1).optional(),
  profileComplete: z.boolean().optional(),
});

/**
 * @swagger
 * /api/users/me:
 *   patch:
 *     summary: Update user profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               location:
 *                 type: string
 *               businessId:
 *                 type: string
 *               profileComplete:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Profile updated
 */
router.patch("/me", requireAuth, async (req: AuthRequest, res) => {
  try {
    const parsed = updateSchema.safeParse(req.body);
    if (!parsed.success)
      return res.status(400).json({ error: parsed.error.flatten() });

    const user = await User.findByIdAndUpdate(
      req.user!._id,
      parsed.data,
      { new: true }
    ).select("-password").lean();

    return res.json({ user: normalizeDocument(user) });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
});
