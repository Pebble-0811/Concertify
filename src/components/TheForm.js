// src/components/TheForm.js (or wherever it lives)
import React, { useState } from "react";
import api from "../api";   // 🔥 use your Axios instance instead of Firebase

// simple price table per ticket type
const TICKET_PRICES = {
  Standard: 1000,
  VIP: 2000,
  VVIP: 3000,
};

export default function TheForm() {
  const [name, setName] = useState("");
  const [conctype, setConcType] = useState("");
  const [concdate, setConcDate] = useState("");
  const [conctime, setConcTime] = useState("");
  const [ticket, setTicket] = useState(1);
  const [msg, setMsg] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [ticketType, setTicketType] = useState("Standard"); // 🔥 new
  const [submitting, setSubmitting] = useState(false);

  const handlechangename = (e) => setName(e.target.value);
  const handlechangemail = (e) => setEmail(e.target.value);
  const handlechangephone = (e) => setPhone(e.target.value);
  const handlechangetype = (e) => setConcType(e.target.value);
  const handlechangeticket = (e) => setTicket(Number(e.target.value) || 1);
  const handlechangedate = (e) => setConcDate(e.target.value);
  const handlechangetime = (e) => setConcTime(e.target.value);
  const handlechangemsg = (e) => setMsg(e.target.value);

  const increaseticketcount = () => setTicket((prev) => prev + 1);

  const decreaseticketcount = () => {
    setTicket((prev) => (prev <= 1 ? 1 : prev - 1));
  };

  const totalPrice = ticket * (TICKET_PRICES[ticketType] || 0);

  // THIS now sends data to your backend API
const handleSubmit = async (e) => {
  e.preventDefault(); // stop page reload

  // basic validation
  if (!conctype) {
    alert("Please select a concert.");
    return;
  }

  // ✅ 1) Get token from localStorage
  const token = localStorage.getItem("token");
  if (!token) {
    alert("Please login first to place a booking.");
    return;
  }

  try {
    setSubmitting(true);

    const payload = {
      concertType: conctype,
      fullName: name,
      email,
      phone,
      bookingDate: concdate,
      bookingTime: conctime,
      numberOfTickets: ticket,
      ticketType,      // 🔥 new
      totalPrice,      // 🔥 new (backend can also recompute)
      message: msg,
    };

    // ✅ 2) Send token in Authorization header
    await api.post("/bookings", payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    alert(
      `Booking successful!\n\nConcert: ${conctype}\nTicket Type: ${ticketType}\nTickets: ${ticket}\nTotal Payment: Rs. ${totalPrice}`
    );

    // clear form
    setConcType("");
    setName("");
    setEmail("");
    setPhone("");
    setConcDate("");
    setConcTime("");
    setTicket(1);
    setTicketType("Standard");
    setMsg("");
  } catch (error) {
    console.error("Error saving booking:", error.response?.data || error.message);
    alert(error.response?.data?.message || "Could not complete booking. Please try again.");
  } finally {
    setSubmitting(false);
  }
};


  return (
    <form
      className="booking-form mx-auto border rounded-2xl p-10"
      onSubmit={handleSubmit}
    >
      <label htmlFor="selectconcerts">Please select concert</label>
      <select
        name="selection"
        id="selectconcerts"
        value={conctype}
        onChange={handlechangetype}
        required
      >
        <option value="">Select concert</option>
        <option value="Rock Concert">Rock Concert</option>
        <option value="Jazz Concert">Jazz Concert</option>
        <option value="Classical Concert">Classical Concert</option>
      </select>

      <label htmlFor="fullname">Full Name</label>
      <input
        type="text"
        id="fullname"
        name="fullname"
        placeholder="Your Full Name"
        value={name}
        onChange={handlechangename}
        required
      />

      <label htmlFor="email">Email Address</label>
      <input
        type="email"
        id="email"
        name="email"
        placeholder="you@example.com"
        value={email}
        onChange={handlechangemail}
        required
      />

      <label htmlFor="phone">Phone Number</label>
      <input
        type="tel"
        id="phone"
        name="phone"
        placeholder="phone"
        value={phone}
        onChange={handlechangephone}
      />

      <div className="row">
        <div>
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            name="date"
            value={concdate}
            onChange={handlechangedate}
            required
          />
        </div>

        <div>
          <label htmlFor="time">Time</label>
          <input
            type="time"
            id="time"
            name="time"
            value={conctime}
            onChange={handlechangetime}
            required
          />
        </div>
      </div>

      {/*  Ticket type selection */}
      <label className="mt-4 block">Ticket Type</label>
      <div className="ticket-type-options flex gap-4 mb-4">
        <label>
          <input
            type="radio"
            name="ticketType"
            value="Standard"
            checked={ticketType === "Standard"}
            onChange={(e) => setTicketType(e.target.value)}
          />{" "}
          Standard (Rs. {TICKET_PRICES.Standard} / ticket)
        </label>
        <label>
          <input
            type="radio"
            name="ticketType"
            value="VIP"
            checked={ticketType === "VIP"}
            onChange={(e) => setTicketType(e.target.value)}
          />{" "}
          VIP (Rs. {TICKET_PRICES.VIP} / ticket)
        </label>
        <label>
          <input
            type="radio"
            name="ticketType"
            value="VVIP"
            checked={ticketType === "VVIP"}
            onChange={(e) => setTicketType(e.target.value)}
          />{" "}
          VVIP (Rs. {TICKET_PRICES.VVIP} / ticket)
        </label>
      </div>

      <label htmlFor="tickets">Number of Tickets</label>
      <div className="ticket-control">
        <button type="button" onClick={decreaseticketcount}>
          -
        </button>
        <input
          type="number"
          id="tickets"
          name="tickets"
          min="1"
          value={ticket}
          onChange={handlechangeticket}
          required
        />
        <button type="button" onClick={increaseticketcount}>
          +
        </button>
      </div>

      {/* 🔥 Live total payment display */}
      <p className="mt-3 mb-4 font-semibold">
        Total Payment: Rs. {totalPrice}
      </p>

      <label htmlFor="message">Message/Special Request(s)</label>
      <textarea
        id="message"
        name="message"
        placeholder="Message/Request"
        rows="3"
        value={msg}
        onChange={handlechangemsg}
      ></textarea>

      <button type="submit" className="submit-btn" disabled={submitting}>
        {submitting ? "PROCESSING..." : "PROCEED TO PAYMENT"}
      </button>
    </form>
  );
}
