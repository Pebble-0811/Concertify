import React from "react";
import PropTypes from "prop-types";
import ThemeToggle from "./ThemeToggle";
import { Link, useNavigate } from "react-router-dom";

export default function NavBar({ title }) {
  const navigate = useNavigate();

  // Read flat user object from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-gray-900/80 text-gray-100 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">

        {/* Title */}
        <h1 className="text-xl font-semibold tracking-wide">
          {title}
        </h1>

        <div className="flex items-center gap-6 text-sm font-medium">

          <Link to="/" className="hover:text-indigo-300">Home</Link>
          <Link to="/concerts" className="hover:text-indigo-300">Concerts</Link>
          <Link to="/booking" className="hover:text-indigo-300">Booking</Link>
          <Link to="/gallery" className="hover:text-indigo-300">Gallery</Link>
          <Link to="/about" className="hover:text-indigo-300">About</Link>
          <Link to="/contact" className="hover:text-indigo-300">Contact</Link>

          {/* Only show for ADMIN */}
          {user && user.role === "admin" && (
            <Link to="/admin/dashboard" className="hover:text-indigo-300 font-semibold text-yellow-300">
              Dashboard
            </Link>
          )}

          {/* When NOT LOGGED IN */}
          {!user && (
            <Link to="/login" className="hover:text-indigo-300">
              Login
            </Link>
          )}

          {/* When LOGGED IN */}
          {user && (
            <button
              onClick={handleLogout}
              className="px-3 py-1 rounded-md bg-gray-700 hover:bg-gray-600"
            >
              Logout
            </button>
          )}
        </div>

        {/* Display Logged-in User Info */}
        {user && (
          <div className="flex flex-col items-end text-xs">
            <span className="font-semibold">{user.name}</span>
            <span className="mt-0.5 rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] uppercase tracking-wide">
              {user.role}
            </span>
          </div>
        )}

      </div>
      <ThemeToggle/>
    </nav>
  );
}

NavBar.propTypes = {
  title: PropTypes.string.isRequired,
};

NavBar.defaultProps = {
  title: "Concertify",
};
