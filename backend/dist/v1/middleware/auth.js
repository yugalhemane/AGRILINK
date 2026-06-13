import jwt from "jsonwebtoken";
import { User } from "../models/User.model.js";
export function signToken(user) {
    const secret = process.env.JWT_SECRET || "dev-secret";
    const userId = user._id?.toString() || user.id;
    return jwt.sign({ sub: userId, role: user.role }, secret, {
        expiresIn: "7d",
    });
}
export async function requireAuth(req, res, next) {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : undefined;
    if (!token)
        return res.status(401).json({ error: "Missing token" });
    try {
        const secret = process.env.JWT_SECRET || "dev-secret";
        const decoded = jwt.verify(token, secret);
        const user = await User.findById(decoded.sub);
        if (!user)
            return res.status(401).json({ error: "User not found" });
        req.user = user;
        next();
    }
    catch (e) {
        return res.status(401).json({ error: "Invalid token" });
    }
}
export function requireRole(roles) {
    return (req, res, next) => {
        if (!req.user)
            return res.status(401).json({ error: "Unauthorized" });
        if (!roles.includes(req.user.role))
            return res.status(403).json({ error: "Forbidden" });
        next();
    };
}
