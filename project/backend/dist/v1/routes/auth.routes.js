import { Router } from "express";
import { z } from "zod";
import { users } from "../../v1/store.js";
import { signToken } from "../middleware/auth.js";
import { comparePassword, hashPassword } from "../services/otp.js";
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
    const user = users.find((u) => u.email === email);
    if (!user)
        return res.status(401).json({ error: "Invalid credentials" });
    if (!user.password)
        return res.status(500).json({ error: "User not properly initialized" });
    const isValidPassword = await comparePassword(password, user.password);
    if (!isValidPassword)
        return res.status(401).json({ error: "Invalid credentials" });
    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;
    const token = signToken(userWithoutPassword);
    return res.json({ token, user: userWithoutPassword });
});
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
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
        return res.status(409).json({ error: "User already exists" });
    }
    // Hash password
    const hashedPassword = await hashPassword(password);
    // Create new user
    const newUser = {
        id: Date.now().toString(),
        email,
        name,
        role,
        profileComplete: true,
        verified: true,
        location,
        businessId,
        password: hashedPassword,
    };
    users.push(newUser);
    // Remove password from response
    const { password: _, ...userWithoutPassword } = newUser;
    const token = signToken(userWithoutPassword);
    return res.status(201).json({ token, user: userWithoutPassword });
});
router.post("/logout", (_req, res) => {
    return res.json({ success: true });
});
