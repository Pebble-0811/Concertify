import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import TheFooter from "./components/TheFooter";
import Concert from "./pages/Concert";
import TheHome from "./pages/TheHome";
import TheTickets from "./pages/TheTickets";
import TheGallery from "./pages/TheGallery";
import TheAbout from "./pages/TheAbout";
import TheContact from "./pages/TheContact";
import Booking from "./pages/Booking";
import './App.css';

function App() {
  return (
    <Router>
      {/* Navbar always visible */}
      <NavBar title="Concertify" />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<TheHome />} />
        <Route path="/concerts" element={<
          Concert />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/ticket" element={<TheTickets />} />
        <Route path="/gallery" element={<TheGallery />} />
        <Route path="/about" element={<TheAbout />} />
        <Route path="/contact" element={<TheContact />} />
      </Routes>

      {/* Footer always visible */}
      <TheFooter />
    </Router>
  );
}

export default App;
