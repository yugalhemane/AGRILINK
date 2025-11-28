import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { router as authRouter } from "../v1/routes/auth.routes.js";
import { router as usersRouter } from "../v1/routes/users.routes.js";
import { router as listingsRouter } from "../v1/routes/listings.routes.js";
import { router as bidsRouter } from "../v1/routes/bids.routes.js";
import { router as messagesRouter } from "../v1/routes/messages.routes.js";
const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});
app.use("/api/auth", authRouter);
app.use("/api/users", usersRouter);
app.use("/api/listings", listingsRouter);
app.use("/api/bids", bidsRouter);
app.use("/api/messages", messagesRouter);
app.use((err, _req, res, _next) => {
    // eslint-disable-next-line no-console
    console.error(err);
    const status = err.status || 500;
    res.status(status).json({ error: err.message || "Internal Server Error" });
});
export default app;
