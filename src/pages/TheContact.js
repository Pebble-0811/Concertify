import { useState } from "react";
import api from "../api"; // 🔥 make sure this path is correct

export default function TheContact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleName = (e) => {
    setName(e.target.value);
  };

  const handleEmail = (e) => {
    setEmail(e.target.value);
  };

  const handleMsg = (e) => {
    setMessage(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      // send to backend: POST /api/contact
      await api.post("/contact", {
        name,
        email,
        message,
      });

      alert("Your message has been sent. We will contact you soon.");

      // clear fields
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error(
        "Error sending contact message:",
        err.response?.data || err.message
      );
      alert("Could not send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-section px-6 py-20 bg-[#0f0f1a] text-gray-200">
      <h2 className="text-4xl font-bold text-center mb-10 bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
        Contact Us
      </h2>

      <div className="contact-grid grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {/* LEFT: FORM */}
        <div className="contact-form bg-[#151528] p-8 rounded-xl shadow-xl">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={handleName}
              required
              className="p-3 bg-[#1f1f2e] rounded-lg border border-gray-600 text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={handleEmail}
              required
              className="p-3 bg-[#1f1f2e] rounded-lg border border-gray-600 text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />

            <textarea
              placeholder="Your Message"
              rows="5"
              value={message}
              onChange={handleMsg}
              required
              className="p-3 bg-[#1f1f2e] rounded-lg border border-gray-600 text-gray-200 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
            ></textarea>

            <button
              type="submit"
              className="px-5 py-3 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-700 hover:scale-[1.02] transition disabled:opacity-60"
              disabled={submitting}
            >
              {submitting ? "SENDING..." : "Send Message"}
            </button>
          </form>
        </div>

        {/* RIGHT: INFO CARD */}
        <div className="contact-info bg-blue-900/80 p-8 rounded-xl shadow-xl text-gray-100">
          <h3 className="text-2xl font-bold mb-4">Reach Us</h3>
          <p className="mb-2">Email: support@concerthub.com</p>
          <p className="mb-2">Phone: +92 300 1234567</p>
          <p>Address: ConcertHub HQ, Lahore, Pakistan</p>
        </div>
      </div>
    </section>
  );
}
