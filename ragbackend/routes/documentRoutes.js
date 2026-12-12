import express from "express";

import {
    uploadDocument,
    askQuestion
} from "../controllers/documentController.js";

import upload from "../middleware/upload.js";

const router = express.Router();

// Temporary demo user
router.use((req, res, next) => {
    req.userId = "user_001";
    next();
});

// Upload PDF with error logging
router.post("/upload", (req, res, next) => {
    upload.single("file")(req, res, (err) => {
        if (err) {
            console.error("UPLOAD ERROR:", err.message);

            return res.status(400).json({
                success: false,
                message: err.message
            });
        }

        console.log("FILE RECEIVED:", req.file);
        next();
    });
}, uploadDocument);

// Ask question
router.post("/ask", askQuestion);

export default router;