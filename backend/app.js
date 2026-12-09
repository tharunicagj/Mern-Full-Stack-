import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import aiRouter from "./route/aiRouter.js";

const app = express();

// Allowed frontend URLs
const allowedOrigins = (process.env.CLIENT_URLS || "")
    .split(",")
    .map((url) => url.trim())
    .filter((url) => url !== "");

// CORS configuration
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use(cookieParser());

app.use(helmet());

// Student routes
app.use("/api/students", studentRouter);

// AI routes
app.use("/api/ai", aiRouter);

// Simple student API
app.get("/api/student", (req, res) => {
    res.json({
        message: "student api"
    });
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running"
    });
});

// Error handling middleware
app.use(errorHandler);

export default app;