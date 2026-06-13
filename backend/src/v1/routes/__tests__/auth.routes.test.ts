import request from "supertest";
import express from "express";
import { router as authRouter } from "../auth.routes.js";
import { connectDB, disconnectDB } from "../../db/connection.js";
import { User } from "../../models/User.model.js";
import { hashPassword } from "../../services/otp.js";

const app = express();
app.use(express.json());
app.use("/api/auth", authRouter);

describe("Auth Routes", () => {
  beforeAll(async () => {
    await connectDB();
  });

  afterAll(async () => {
    await disconnectDB();
  });

  beforeEach(async () => {
    await User.deleteMany({});
  });

  describe("POST /api/auth/signup", () => {
    it("should create a new user", async () => {
      const response = await request(app)
        .post("/api/auth/signup")
        .send({
          email: "test@example.com",
          password: "password123",
          name: "Test User",
          role: "farmer",
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty("token");
      expect(response.body.user).toHaveProperty("email", "test@example.com");
      expect(response.body.user).not.toHaveProperty("password");
    });

    it("should reject duplicate email", async () => {
      await request(app).post("/api/auth/signup").send({
        email: "test@example.com",
        password: "password123",
        name: "Test User",
        role: "farmer",
      });

      const response = await request(app).post("/api/auth/signup").send({
        email: "test@example.com",
        password: "password123",
        name: "Test User 2",
        role: "farmer",
      });

      expect(response.status).toBe(409);
    });
  });

  describe("POST /api/auth/login", () => {
    it("should login with valid credentials", async () => {
      const password = await hashPassword("password123");
      await User.create({
        email: "test@example.com",
        password,
        name: "Test User",
        role: "farmer",
      });

      const response = await request(app).post("/api/auth/login").send({
        email: "test@example.com",
        password: "password123",
      });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("token");
      expect(response.body.user).toHaveProperty("email", "test@example.com");
    });

    it("should reject invalid credentials", async () => {
      const response = await request(app).post("/api/auth/login").send({
        email: "test@example.com",
        password: "wrongpassword",
      });

      expect(response.status).toBe(401);
    });
  });
});

