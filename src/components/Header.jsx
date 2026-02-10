import React from "react";
import { Link } from "react-router-dom";
import './Header.css'

function Header({ bookings, onSearch }) {
  return (
    <header className="header">
      {}
      <div className="logo">
        <Link to="/" style={{ color: "#e50914", textDecoration: "none" }}>
          🎬 MovieBooking
        </Link>
      </div>

      {}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search movies..."
          onChange={(e) => onSearch(e.target.value)}
        />
        <button>🔍</button>
      </div>

      {}
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/booking">Booking</Link>
      </nav>

      {}
      <div className="booking-summary">
        🎟️ Seats Booked: <strong>{bookings.length}</strong>
      </div>

      {}
      <button className="login-btn">Login</button>
    </header>
  );
}

export default Header;
