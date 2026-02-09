// src/pages/Register.jsx
import { useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await api.post("/auth/register", { name, email, password });
      window.location.href = "/login";
    } catch {
      alert("Register failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-500 to-teal-600 px-4">
      <form onSubmit={handleRegister} className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-5">
        <h2 className="text-2xl font-bold text-center">Create Account ✨</h2>
        <input className="w-full rounded-lg border px-4 py-2" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="w-full rounded-lg border px-4 py-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="w-full rounded-lg border px-4 py-2" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button disabled={loading} className="w-full rounded-lg bg-emerald-600 py-2 text-white font-semibold">
          {loading ? "Creating..." : "Register"}
        </button>
        <p className="text-center text-sm">
          Have an account? <Link to="/login" className="text-emerald-600 font-semibold">Login</Link>
        </p>
      </form>
    </div>
  );
}
