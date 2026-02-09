// src/pages/Login.jsx
import { useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);
      window.location.href = "/profile";
    } catch {
      alert("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 px-4">
      <form onSubmit={handleLogin} className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-5">
        <h2 className="text-2xl font-bold text-center">Welcome Back 👋</h2>
        <input className="w-full rounded-lg border px-4 py-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="w-full rounded-lg border px-4 py-2" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button disabled={loading} className="w-full rounded-lg bg-indigo-600 py-2 text-white font-semibold">
          {loading ? "Logging in..." : "Login"}
        </button>
        <p className="text-center text-sm">
          New user? <Link to="/register" className="text-indigo-600 font-semibold">Register</Link>
        </p>
      </form>
    </div>
  );
}
