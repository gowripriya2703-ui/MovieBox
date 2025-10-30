import express from "express";
import Movie from "../models/movie.model.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// get all movies
router.get("/", async (req, res) => {
    const movies = await Movie.findAll();
    res.json(movies);
});

// create new movie
router.post("/", verifyToken, async (req, res) => {
    try {
        const movie = await Movie.create(req.body);
        res.json(movie);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// update rating 
router.put("/:id", verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const movie = await Movie.findByPk(id);
        if (!movie) return res.status(404).json({ message: "Not found" });
        await movie.update(req.body);
        res.json(movie);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// delete movie
router.delete("/:id", verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const movie = await Movie.findByPk(id);
        if (!movie) return res.status(404).json({ message: "Not found" });
        await movie.destroy();
        res.json({ message: "Deleted" });
    } catch (err) { res.status(500).json({ error: err.message }); }
});


export default router;