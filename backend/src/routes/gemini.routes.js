import express from "express";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();

// POST /api/gemini/summarize
router.post("/summarize", async (req, res) => {
    try {
        const { title } = req.body;
        if (!title) return res.status(400).json({ error: "Movie title is required" });

        const prompt = `Write a short, engaging 3 sentence synopsis for the movie titled "${title}".`;

        const response = await axios.post(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
            {
                contents: [{ parts: [{ text: prompt }] }]
            },
            {
                headers: { "Content-Type": "application/json" },
                params: { key: process.env.GEMINI_API_KEY }
            }
        );

        const summary =
            response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
            "No summary generated.";

        res.json({ title, summary });
    } catch (error) {
        console.error("Gemini error:", error.response?.data || error.message);
        res.status(500).json({ error: "Failed to generate summary" });
    }
});

export default router;