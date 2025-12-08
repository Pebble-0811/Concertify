import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import TheFooter from "./components/TheFooter";
import Concert from "./pages/Concert";
import TheHome from "./pages/TheHome";
import TheGallery from "./pages/TheGallery";
import TheAbout from "./pages/TheAbout";
import TheContact from "./pages/TheContact";
import Booking from "./pages/Booking";
import AdminDashboard from "./pages/AdminDashboard";
import AdminBooking from "./pages/AdminBooking";
import Login from "./pages/Login";   //  import Login
import "./App.css";

function App() {
  return (
    <Router>
      {/* Navbar always visible */}
      <NavBar title="Concertify" />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<TheHome />} />
        <Route path="/concerts" element={<Concert />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/gallery" element={<TheGallery />} />
        <Route path="/about" element={<TheAbout />} />
        <Route path="/contact" element={<TheContact />} />

        {/*  Login route */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/booking" element={<AdminBooking />} />
        <Route path="/login" element={<Login />} />

      </Routes>

      {/* Footer always visible */}
      <TheFooter />
    </Router>
  );
}

export default App;
