import { useState } from "react";
import axios from "../api/axiosInstance";

export default function Login() {
    const [form, setForm] = useState({ username: "", password: "" });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await axios.post("/auth/login", form);
        localStorage.setItem("token", res.data.token);
        alert("Login successful!");
        window.location.href = "/movies";
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>
            <input placeholder="Username" onChange={(e) => setForm({ ...form, username: e.target.value })} />
            <input type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <button type="submit">Login</button>
        </form>
    );
}