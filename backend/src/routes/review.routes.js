import express from "express";
import Review from "../models/review.model.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

router.post("/", verifyToken, async (req, res) => {
    try {
        const { movieId, text, rating } = req.body;
        const review = await Review.create({ MovieId: movieId, text, rating, UserId: req.userId });
        res.json(review);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/:movieId", async (req, res) => {
    const reviews = await Review.findAll({ where: { MovieId: req.params.movieId } });
    res.json(reviews);
});

export default router;