import React from "react";
import PropTypes from "prop-types";
import ThemeToggle from "./ThemeToggle";
import { Link } from "react-router-dom";

export default function NavBar({ title }) {
  return (
<nav className="sticky top-0 z-50 bg-gray-900/80 text-gray-100 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        {/* Logo / title */}
        <h1 className="text-xl font-semibold tracking-wide">
          {title}
        </h1>

        {/* Nav links */}
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-indigo-300">
            Home
          </Link>
          <Link to="/concerts" className="hover:text-indigo-300">
            Concerts
          </Link>
          <Link to="/booking" className="hover:text-indigo-300">
            Booking
          </Link>
          <Link to="/ticket" className="hover:text-indigo-300">
            Ticket
          </Link>
          <Link to="/gallery" className="hover:text-indigo-300">
            Gallery
          </Link>
          <Link to="/about" className="hover:text-indigo-300">
            About
          </Link>
          <Link to="/contact" className="hover:text-indigo-300">
            Contact
          </Link>
        </div>

        {/* Dark mode toggle */}
        <div className="flex items-center gap-2 text-sm">
          <span>Dark mode</span>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

NavBar.propTypes = {
  title: PropTypes.string.isRequired,
};

NavBar.defaultProps = {
  title: "Concertify",
};
