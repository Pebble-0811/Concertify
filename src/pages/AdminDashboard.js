import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  // 🔐 change-password state
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwdMessage, setPwdMessage] = useState("");

  // get user from localStorage
  const storedUser = JSON.parse(localStorage.getItem("user"));

  // 👉 handle password change
  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwdMessage("");

    if (newPassword !== confirmPassword) {
      setPwdMessage("New passwords do not match");
      return;
    }

    try {
      const res = await fetch("http://localhost:3100/api/auth/change-password", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${storedUser?.token}`,
        },
        body: JSON.stringify({ oldPassword, newPassword }),
      });

      const data = await res.json();

      if (!res.ok) {
        setPwdMessage(data.message || "Failed to update password");
        return;
      }

      setPwdMessage("Password updated successfully ✅");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setPwdMessage("Server error");
    }
  };

  useEffect(() => {
    // if no user or not admin → kick to login
    if (!storedUser || storedUser.role !== "admin") {
      navigate("/login");
      return;
    }

    const fetchStats = async () => {
      try {
        const res = await fetch("http://localhost:3100/api/admin/stats", {
          headers: {
            Authorization: `Bearer ${storedUser.token}`,
          },
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.message || "Failed to load stats");
          return;
        }

        setStats(data);
      } catch (err) {
        setError("Server error");
      }
    };

    fetchStats();
  }, [navigate]); // storedUser is from localStorage, no need in deps

  if (!storedUser || storedUser.role !== "admin") {
    return null; // briefly blank while redirecting
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-700 text-white pt-24 pb-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Admin Dashboard</h1>
        <p className="text-gray-200 mb-8">
          Welcome back, <span className="font-semibold">{storedUser.name}</span>
        </p>

        {error && (
          <div className="mb-4 bg-red-500/80 rounded-lg px-4 py-2">
            {error}
          </div>
        )}

        {!stats ? (
          <p className="text-gray-200">Loading stats...</p>
        ) : (
          <>
            {/* Stats cards */}
            <div className="grid gap-6 md:grid-cols-3">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10">
                <h2 className="text-lg font-semibold mb-1">Total Users</h2>
                <p className="text-3xl font-bold">{stats.users}</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10">
                <h2 className="text-lg font-semibold mb-1">Concerts</h2>
                <p className="text-3xl font-bold">{stats.concerts}</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10">
                <h2 className="text-lg font-semibold mb-1">Gallery Items</h2>
                <p className="text-3xl font-bold">{stats.galleryItems}</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10">
                <h2 className="text-lg font-semibold mb-1">Total Bookings</h2>
                <p className="text-3xl font-bold">{stats.bookings}</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10">
                <h2 className="text-lg font-semibold mb-1">
                  Pending Bookings
                </h2>
                <p className="text-3xl font-bold">{stats.bookingsPending}</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10">
                <h2 className="text-lg font-semibold mb-1">
                  Confirmed Bookings
                </h2>
                <p className="text-3xl font-bold">
                  {stats.bookingsConfirmed}
                </p>
              </div>
            </div>

            {/* Manage All Bookings button */}
            <div className="mt-10">
              <button
                onClick={() => navigate("/admin/booking")}
                className="bg-white text-indigo-700 font-semibold px-5 py-2 rounded-xl shadow hover:bg-gray-100"
              >
                Manage All Bookings
              </button>
            </div>

            {/* 🔐 Change Password card */}
            <div className="mt-10 max-w-xl">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                <h2 className="text-2xl font-semibold mb-4">
                  Change My Password
                </h2>

                <form className="space-y-4" onSubmit={handleChangePassword}>
                  <div>
                    <label className="block text-sm mb-1">
                      Old Password
                    </label>
                    <input
                      type="password"
                      className="w-full rounded-lg px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-indigo-400"
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-1">
                      New Password
                    </label>
                    <input
                      type="password"
                      className="w-full rounded-lg px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-indigo-400"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm mb-1">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      className="w-full rounded-lg px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-indigo-400"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 bg-indigo-500 hover:bg-indigo-400 text-white font-semibold px-4 py-2 rounded-lg"
                  >
                    Update Password
                  </button>
                </form>

                {pwdMessage && (
                  <p
                    className={`mt-3 text-sm ${
                      pwdMessage.includes("✅") ? "text-green-300" : "text-red-300"
                    }`}
                  >
                    {pwdMessage}
                  </p>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
