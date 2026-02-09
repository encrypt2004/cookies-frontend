// src/pages/Profile.jsx
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get("/auth/profile").then((res) => setUser(res.data)).catch(() => alert("Not authorized"));
  }, []);

  const logout = async () => {
    const refreshToken = localStorage.getItem("refreshToken");
    await api.post("/auth/logout", { refreshToken });
    localStorage.clear();
    window.location.href = "/login";
  };

  if (!user) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold mb-4">Your Profile 👤</h2>
        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
        <button onClick={logout} className="mt-6 w-full rounded-lg bg-red-500 py-2 text-white font-semibold">
          Logout
        </button>
      </div>
    </div>
  );
}
