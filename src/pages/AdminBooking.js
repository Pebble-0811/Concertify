import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminBookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [error, setError] = useState("");

  // just for initial guard in render
  const storedUser = JSON.parse(localStorage.getItem("user"));

  //  Load all bookings (admin only)
  useEffect(() => {
    // 🔹 read user *inside* the effect so we don't depend on an object in deps
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || user.role !== "admin") {
      navigate("/login");
      return;
    }

    const fetchBookings = async () => {
      try {
        setLoading(true);

        const res = await fetch("http://localhost:3100/api/bookings", {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.message || "Failed to load bookings");
          return;
        }

        setBookings(data);
      } catch (err) {
        console.error(err);
        setError("Server error");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [navigate]); // ✅ no storedUser here anymore

  //  Update status / paymentStatus for a booking
  const handleUpdate = async (id, status, paymentStatus) => {
    try {
      setSavingId(id);
      setError("");

      // 🔹 read user again here
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) {
        setError("Not authenticated");
        setSavingId(null);
        return;
      }

      const res = await fetch(`http://localhost:3100/api/bookings/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({ status, paymentStatus }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to update booking");
        setSavingId(null);
        return;
      }

      // update in local state
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status, paymentStatus } : b))
      );
    } catch (err) {
      console.error(err);
      setError("Server error");
    } finally {
      setSavingId(null);
    }
  };

  // initial guard
  if (!storedUser || storedUser.role !== "admin") {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-10 px-4">
      <div className="max-w-6xl mx-auto bg-slate-900 rounded-2xl shadow-lg p-6 border border-slate-700">
        <h1 className="text-2xl font-bold mb-2">All Bookings</h1>
        <p className="text-slate-300 mb-4">
          Here you can see who booked which concert and manage their status.
        </p>

        {error && (
          <div className="mb-4 bg-red-500/80 text-white px-4 py-2 rounded-lg">
            {error}
          </div>
        )}

        {loading ? (
          <p>Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p>No bookings found.</p>
        ) : (
          <div className="overflow-x-auto mt-4">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-800">
                <tr>
                  <th className="px-3 py-2 border border-slate-700 text-left">
                    User Name
                  </th>
                  <th className="px-3 py-2 border border-slate-700 text-left">
                    User Email
                  </th>
                  <th className="px-3 py-2 border border-slate-700 text-left">
                    Concert
                  </th>
                  <th className="px-3 py-2 border border-slate-700 text-left">
                    Date
                  </th>
                  <th className="px-3 py-2 border border-slate-700 text-left">
                    Time
                  </th>
                  <th className="px-3 py-2 border border-slate-700 text-left">
                    Tickets
                  </th>
                  <th className="px-3 py-2 border border-slate-700 text-left">
                    Type
                  </th>
                  <th className="px-3 py-2 border border-slate-700 text-left">
                    Total (Rs)
                  </th>
                  <th className="px-3 py-2 border border-slate-700 text-left">
                    Status
                  </th>
                  <th className="px-3 py-2 border border-slate-700 text-left">
                    Payment
                  </th>
                  <th className="px-3 py-2 border border-slate-700 text-left">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr
                    key={b._id}
                    className="odd:bg-slate-900 even:bg-slate-950"
                  >
                    <td className="px-3 py-2 border border-slate-800">
                      {b.user?.name || b.fullName}
                    </td>
                    <td className="px-3 py-2 border border-slate-800">
                      {b.user?.email || b.email}
                    </td>
                    <td className="px-3 py-2 border border-slate-800">
                      {b.concertType}
                    </td>
                    <td className="px-3 py-2 border border-slate-800">
                      {b.bookingDate
                        ? new Date(b.bookingDate).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="px-3 py-2 border border-slate-800">
                      {b.bookingTime}
                    </td>
                    <td className="px-3 py-2 border border-slate-800">
                      {b.numberOfTickets}
                    </td>
                    <td className="px-3 py-2 border border-slate-800">
                      {b.ticketType}
                    </td>
                    <td className="px-3 py-2 border border-slate-800">
                      {b.totalPrice}
                    </td>

                    {/* Status + Payment controls */}
                    <td className="px-3 py-2 border border-slate-800">
                      <select
                        value={b.status}
                        onChange={(e) =>
                          setBookings((prev) =>
                            prev.map((x) =>
                              x._id === b._id
                                ? { ...x, status: e.target.value }
                                : x
                            )
                          )
                        }
                        className="bg-slate-900 border border-slate-700 rounded px-1 py-0.5"
                      >
                        <option value="pending">pending</option>
                        <option value="confirmed">confirmed</option>
                        <option value="cancelled">cancelled</option>
                      </select>
                    </td>
                    <td className="px-3 py-2 border border-slate-800">
                      <select
                        value={b.paymentStatus}
                        onChange={(e) =>
                          setBookings((prev) =>
                            prev.map((x) =>
                              x._id === b._id
                                ? { ...x, paymentStatus: e.target.value }
                                : x
                            )
                          )
                        }
                        className="bg-slate-900 border border-slate-700 rounded px-1 py-0.5"
                      >
                        <option value="pending">pending</option>
                        <option value="paid">paid</option>
                        <option value="failed">failed</option>
                      </select>
                    </td>

                    <td className="px-3 py-2 border border-slate-800">
                      <button
                        onClick={() =>
                          handleUpdate(b._id, b.status, b.paymentStatus)
                        }
                        disabled={savingId === b._id}
                        className="bg-indigo-500 hover:bg-indigo-600 disabled:opacity-60 text-white text-xs px-3 py-1 rounded"
                      >
                        {savingId === b._id ? "Saving..." : "Save"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
