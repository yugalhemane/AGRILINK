import { Router } from "express";
import { z } from "zod";
import { User } from "../models/User.model.js";
import { signToken } from "../middleware/auth.js";
import { comparePassword, hashPassword } from "../services/otp.js";
import { normalizeDocument } from "../utils/response.js";
/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: User login
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 minLength: 6
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 */
export const router = Router();
const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});
router.post("/login", async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const { email, password } = parsed.data;
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user)
        return res.status(401).json({ error: "Invalid credentials" });
    const isValidPassword = await comparePassword(password, user.password);
    if (!isValidPassword)
        return res.status(401).json({ error: "Invalid credentials" });
    // Sign token before normalization (needs _id)
    const token = signToken(user);
    // Remove password from response and normalize
    const userObj = normalizeDocument(user);
    delete userObj.password;
    return res.json({ token, user: userObj });
});
/**
 * @swagger
 * /api/auth/signup:
 *   post:
 *     summary: User registration
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - name
 *               - role
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 minLength: 6
 *               name:
 *                 type: string
 *               role:
 *                 type: string
 *                 enum: [farmer, dealer]
 *               location:
 *                 type: string
 *               businessId:
 *                 type: string
 *     responses:
 *       201:
 *         description: User created successfully
 *       409:
 *         description: User already exists
 */
const signupSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    name: z.string().min(2),
    role: z.enum(["farmer", "dealer"]),
    location: z.string().optional(),
    businessId: z.string().optional(),
});
router.post("/signup", async (req, res) => {
    const parsed = signupSchema.safeParse(req.body);
    if (!parsed.success)
        return res.status(400).json({ error: parsed.error.flatten() });
    const { email, password, name, role, location, businessId } = parsed.data;
    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
        return res.status(409).json({ error: "User already exists" });
    }
    // Hash password
    const hashedPassword = await hashPassword(password);
    // Create new user
    const newUser = new User({
        email: email.toLowerCase(),
        name,
        role,
        profileComplete: true,
        verified: true,
        location,
        businessId,
        password: hashedPassword,
    });
    await newUser.save();
    // Sign token before normalization (needs _id)
    const token = signToken(newUser);
    // Remove password from response and normalize
    const userObj = normalizeDocument(newUser);
    delete userObj.password;
    return res.status(201).json({ token, user: userObj });
});
/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: User logout
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: Logout successful
 */
router.post("/logout", (_req, res) => {
    return res.json({ success: true });
});
