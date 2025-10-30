import { useState } from "react";
import api from "../api/axiosInstance";
import "./auth.css";

export default function Auth() {
    const [mode, setMode] = useState("login"); // 'login' | 'register'
    const [form, setForm] = useState({ username: "", password: "" });
    const [error, setError] = useState("");

    const switchMode = () => {
        setError("");
        setMode(mode === "login" ? "register" : "login");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            if (mode === "login") {
                const res = await api.post("/auth/login", form);
                localStorage.setItem("token", res.data.token);
                window.location.href = "/movies";
            } else {
                await api.post("/auth/register", form);
                // success -> switch to login
                alert("Registration successful! Please log in.");
                setMode("login");
            }
        } catch (err) {
            const msg =
                err?.response?.data?.message ||
                err?.response?.data?.error ||
                err?.message ||
                "Something went wrong";
            // Handle duplicate user (Sequelize unique or custom 409)
            if (msg.toLowerCase().includes("unique") || err?.response?.status === 409) {
                setError("Username already exists. Please choose another.");
            } else if (msg.toLowerCase().includes("invalid")) {
                setError("Invalid username or password.");
            } else {
                setError(msg);
            }
        }
    };

    return (
        <div className="auth-bg">
            <div className="auth-overlay" />
            <div className="auth-container">
                <form className="auth-card" onSubmit={handleSubmit}>
                    <h1 className="brand">🎬 MovieBox</h1>
                    <h2>{mode === "login" ? "Welcome back" : "Create an account"}</h2>

                    {error && <div className="error">{error}</div>}

                    <input
                        className="input"
                        placeholder="User ID"
                        value={form.username}
                        onChange={(e) => setForm({ ...form, username: e.target.value })}
                    />
                    <input
                        className="input"
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />

                    <button className="btn-primary" type="submit">
                        {mode === "login" ? "Login" : "Register"}
                    </button>

                    <p className="switch">
                        {mode === "login" ? (
                            <>
                                Don’t have an account?{" "}
                                <span className="link" onClick={switchMode}>
                                    Register now
                                </span>
                            </>
                        ) : (
                            <>
                                Already have an account?{" "}
                                <span className="link" onClick={switchMode}>
                                    Login
                                </span>
                            </>
                        )}
                    </p>
                </form>
            </div>
        </div>
    );
}
