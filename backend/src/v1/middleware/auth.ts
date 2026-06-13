import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User, IUser } from "../models/User.model.js";
import { Role } from "../types.js";

export interface AuthRequest extends Request {
  user?: IUser;
}

export function signToken(user: any): string {
  const secret = process.env.JWT_SECRET || "dev-secret";
  const userId = user._id?.toString() || user.id;
  return jwt.sign({ sub: userId, role: user.role }, secret, {
    expiresIn: "7d",
  });
}

export async function requireAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : undefined;
  if (!token) return res.status(401).json({ error: "Missing token" });
  try {
    const secret = process.env.JWT_SECRET || "dev-secret";
    const decoded = jwt.verify(token, secret) as { sub: string; role: Role };
    const user = await User.findById(decoded.sub);
    if (!user) return res.status(401).json({ error: "User not found" });
    req.user = user;
    next();
  } catch (e) {
    return res.status(401).json({ error: "Invalid token" });
  }
}

export function requireRole(roles: Role[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ error: "Unauthorized" });
    if (!roles.includes(req.user.role as Role))
      return res.status(403).json({ error: "Forbidden" });
    next();
  };
}

