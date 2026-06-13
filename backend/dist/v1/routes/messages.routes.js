import { Router } from "express";
import { z } from "zod";
import { Message } from "../models/Message.model.js";
import { requireAuth } from "../middleware/auth.js";
import { normalizeDocument } from "../utils/response.js";
export const router = Router();
/**
 * @swagger
 * /api/messages:
 *   get:
 *     summary: Get user messages
 *     tags: [Messages]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: withUser
 *         schema:
 *           type: string
 *         description: Filter messages with specific user
 *       - in: query
 *         name: listingId
 *         schema:
 *           type: string
 *         description: Filter messages by listing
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
 *           default: 50
 *         description: Items per page
 *     responses:
 *       200:
 *         description: List of messages
 */
router.get("/", requireAuth, async (req, res) => {
    try {
        const { withUser, listingId, page = "1", limit = "50" } = req.query;
        const pageNum = parseInt(page, 10);
        const limitNum = parseInt(limit, 10);
        const skip = (pageNum - 1) * limitNum;
        const query = {
            $or: [
                { senderId: req.user._id },
                { receiverId: req.user._id },
            ],
        };
        if (withUser) {
            query.$and = [
                {
                    $or: [
                        { senderId: req.user._id, receiverId: withUser },
                        { senderId: withUser, receiverId: req.user._id },
                    ],
                },
            ];
        }
        if (listingId) {
            query.listingId = listingId;
        }
        const total = await Message.countDocuments(query);
        const messages = await Message.find(query)
            .populate("senderId", "name email")
            .populate("receiverId", "name email")
            .populate("listingId", "cropType variety")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limitNum)
            .lean();
        return res.json({
            messages: normalizeDocument(messages),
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
const createSchema = z.object({
    receiverId: z.string().min(1),
    listingId: z.string().optional(),
    message: z.string().min(1),
});
/**
 * @swagger
 * /api/messages:
 *   post:
 *     summary: Send a message
 *     tags: [Messages]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - receiverId
 *               - message
 *             properties:
 *               receiverId:
 *                 type: string
 *               listingId:
 *                 type: string
 *               message:
 *                 type: string
 *     responses:
 *       201:
 *         description: Message sent
 */
router.post("/", requireAuth, async (req, res) => {
    try {
        const parsed = createSchema.safeParse(req.body);
        if (!parsed.success)
            return res.status(400).json({ error: parsed.error.flatten() });
        const msg = new Message({
            senderId: req.user._id,
            read: false,
            ...parsed.data,
        });
        await msg.save();
        await msg.populate("senderId", "name email");
        await msg.populate("receiverId", "name email");
        return res.status(201).json({ message: normalizeDocument(msg) });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
});
