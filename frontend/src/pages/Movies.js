import { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import StarRating from "../components/StarRating";
import Loader from "../components/Load";
import "./movies.css";

export default function Movies() {
    const [movies, setMovies] = useState([]);
    const [loadingId, setLoadingId] = useState(null); // for Gemini per-movie loader
    const [newMovie, setNewMovie] = useState({
        title: "",
        year: "",
        genre: "",
        description: "",
        rating: 0,
    });

    const fetchMovies = async () => {
        const res = await api.get("/movies");
        setMovies(res.data || []);
    };

    useEffect(() => {
        fetchMovies();
    }, []);

    const addMovie = async (e) => {
        e.preventDefault();
        await api.post("/movies", {
            title: newMovie.title,
            year: Number(newMovie.year),
            genre: newMovie.genre,
            description: newMovie.description,
            rating: Number(newMovie.rating) || 0,
        });
        setNewMovie({ title: "", year: "", genre: "", description: "", rating: 0 });
        await fetchMovies();
    };

    const updateRating = async (movieId, rating) => {
        // inline edit rating: PUT /movies/:id { rating }
        await api.put(`/movies/${movieId}`, { rating });
        setMovies((prev) => prev.map((m) => (m.id === movieId ? { ...m, rating } : m)));
    };

    const deleteMovie = async (movieId) => {
        const ok = window.confirm("Delete this movie?");
        if (!ok) return;
        await api.delete(`/movies/${movieId}`);
        setMovies((prev) => prev.filter((m) => m.id !== movieId));
    };

    const summarize = async (movie) => {
        setLoadingId(movie.id);
        try {
            const res = await api.post("/gemini/summarize", { title: movie.title });
            const summary = res.data?.summary || "No summary generated.";
            setMovies((prev) =>
                prev.map((m) => (m.id === movie.id ? { ...m, aiSummary: summary } : m))
            );
        } finally {
            setLoadingId(null);
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        window.location.href = "/";
    };

    return (
        <div className="page">
            <header className="topbar">
                <h1 className="brand">🎬 MovieBox</h1>
                <button className="btn-outline" onClick={logout}>Logout</button>
            </header>

            <main className="content">
                <section className="add-card">
                    <h2>Add a Movie</h2>
                    <form className="grid" onSubmit={addMovie}>
                        <input
                            className="input"
                            placeholder="Title"
                            value={newMovie.title}
                            onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
                            required
                        />
                        <input
                            className="input"
                            placeholder="Year"
                            value={newMovie.year}
                            onChange={(e) => setNewMovie({ ...newMovie, year: e.target.value })}
                            required
                        />
                        <input
                            className="input"
                            placeholder="Genre"
                            value={newMovie.genre}
                            onChange={(e) => setNewMovie({ ...newMovie, genre: e.target.value })}
                            required
                        />
                        <textarea
                            className="textarea"
                            placeholder="Plot / Description"
                            value={newMovie.description}
                            onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
                            required
                        />
                        <div className="rating-row">
                            <span>Rating:</span>
                            <StarRating
                                value={newMovie.rating}
                                onChange={(v) => setNewMovie({ ...newMovie, rating: v })}
                                size={24}
                            />
                        </div>
                        <div className="actions">
                            <button className="btn-primary" type="submit">Add Movie</button>
                        </div>
                    </form>
                </section>

                <section className="list">
                    {movies.map((m) => (
                        <article key={m.id} className="card">
                            <div className="card-header">
                                <div>
                                    <h3 className="title">{m.title}</h3>
                                    <div className="meta">{m.year} • {m.genre}</div>
                                </div>
                                <button className="btn-danger" onClick={() => deleteMovie(m.id)}>Delete</button>
                            </div>

                            <p className="plot">{m.description}</p>

                            <div className="rating-row">
                                <span>Rating:&nbsp;</span>
                                <StarRating
                                    value={Number(m.rating) || 0}
                                    onChange={(v) => updateRating(m.id, v)}
                                    size={22}
                                />
                            </div>

                            <div className="card-actions">
                                <button className="btn-secondary" onClick={() => summarize(m)}>
                                    {loadingId === m.id ? "Generating..." : "Get AI Summary"}
                                </button>
                            </div>

                            {loadingId === m.id && <Loader />}
                            {m.aiSummary && (
                                <div className="summary">
                                    <strong>AI Summary:</strong> {m.aiSummary}
                                </div>
                            )}
                        </article>
                    ))}
                </section>
            </main>
        </div>
    );
}