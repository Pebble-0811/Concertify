import React from "react";
import { useState } from "react";

import { collection, addDoc } from "firebase/firestore";
import { db } from "../services/firebase";   

export default function TheForm() {
  const [name, setName] = useState("");
  const [conctype, setConcType] = useState("");
  const [concdate, setConcDate] = useState("");
  const [conctime, setConcTime] = useState("");
  const [ticket, setTicket] = useState(1);
  const [msg, setMsg] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState('');

  const handlechangename = (e) => {
    setName(e.target.value);
  };

  const handlechangemail = (e) => {
    setEmail(e.target.value);
  };

  const handlechangephone = (e) => {
    setPhone(e.target.value);
  };

  const handlechangetype = (e) => {
    setConcType(e.target.value);
  };

  const handlechangeticket = (e) => {
    setTicket(Number(e.target.value));
  };

  const handlechangedate = (e) => {
    setConcDate(e.target.value);
  };

  const handlechangetime = (e) => {
    setConcTime(e.target.value);
  };
  const handlechangemsg = (e) => {
    setMsg(e.target.value);
  };

  const increaseticketcount = () =>
  {
    setTicket(ticket+1);
  };

    const decreaseticketcount = () =>
  {
    if (ticket <= 1) return; 
    setTicket(ticket-1);
  };

// THIS sends data to Firebase
  const handleSubmit = async (e) => {
    e.preventDefault(); // stop page reload

    try {
      await addDoc(collection(db, "bookings"), {
        concertType: conctype, name, email, phone,
        date: concdate,
        time: conctime,
        tickets: ticket,
        message: msg,
        createdAt: new Date()
      });

      alert("Booking saved to Firebase!");

      // optional: clear form
      setConcType("");
      setName("");
      setEmail("");
      setPhone("");
      setConcDate("");
      setConcTime("");
      setTicket(1);
      setMsg("");
    } catch (error) {
      console.error("Error saving booking:", error);
      alert("Could not save booking. See console for details.");
    }
  };


  return (
    <form className="booking-form mx-auto border rounded-2xl p-10" onSubmit={handleSubmit} >
      <label htmlFor="selectconcerts">Please select concert</label>
      <select
        name="selection"
        id="selectconcerts"
        value={conctype}
        onChange={handlechangetype}
        required
      >
        <option value="">Select concert</option>
        <option value="rock">Rock Concert</option>
        <option value="jazz">Jazz Concert</option>
        <option value="classical">Classical Concert</option>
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

      <label htmlFor="tickets">Number of Tickets</label>
      <div className="ticket-control">
        <button type="button" onClick={decreaseticketcount}>-</button>
        <input
          type="number"
          id="tickets"
          name="tickets"
          min="1"
          value={ticket}
          onChange={handlechangeticket}
          required
        />
        <button type="button" onClick={increaseticketcount}>+</button>
      </div>

      <label htmlFor="message">Message/Special Request(s)</label>
      <textarea
        id="message"
        name="message"
        placeholder="Message/Request"
        rows="3"
        value={msg}
        onChange={handlechangemsg}
      ></textarea>

      <button type="submit" className="submit-btn">
        PROCEED TO PAYMENT
      </button>
    </form>
  );
}
