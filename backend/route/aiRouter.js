import express from "express";
import { askGemini } from "../controller/aiController.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";

const router = express.Router();

// POST - Ask Gemini AI
router.post("/ask", aiRateLimiter, askGemini);

export default router;