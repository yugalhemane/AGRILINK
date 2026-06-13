import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { router as authRouter } from "../v1/routes/auth.routes.js";
import { router as usersRouter } from "../v1/routes/users.routes.js";
import { router as listingsRouter } from "../v1/routes/listings.routes.js";
import { router as bidsRouter } from "../v1/routes/bids.routes.js";
import { router as messagesRouter } from "../v1/routes/messages.routes.js";
import { router as marketRouter } from "../v1/routes/market.routes.js";
const app = express();
// Swagger configuration
const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "AgriLink API",
            version: "1.0.0",
            description: "Agricultural marketplace API documentation",
            contact: {
                name: "AgriLink Support",
                email: "support@agrilink.com",
            },
        },
        servers: [
            {
                url: `http://localhost:${process.env.PORT || 4000}`,
                description: "Development server",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
    },
    apis: ["./src/v1/routes/*.ts"],
};
const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
// Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get("/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});
app.use("/api/auth", authRouter);
app.use("/api/users", usersRouter);
app.use("/api/listings", listingsRouter);
app.use("/api/bids", bidsRouter);
app.use("/api/messages", messagesRouter);
app.use("/api/market", marketRouter);
app.use((err, _req, res, _next) => {
    // eslint-disable-next-line no-console
    console.error(err);
    const status = err.status || 500;
    res.status(status).json({ error: err.message || "Internal Server Error" });
});
export default app;
