import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Booking from "./pages/Booking";
import MovieDetails from "./components/MovieDetails";
import Header from "./components/Header";
import Login from "../src/components/Login.jsx";

import "./Style.css";

function App() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoggedIn, setLoggedIn] = useState(false); // global login state

  return (
    <Router>
      {/* Header receives bookings, search, and login state */}
      <Header bookings={bookings} onSearch={setSearch} isLoggedIn={isLoggedIn} />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home search={search} />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/booking/:id" element={<Booking setBookings={setBookings} />} />
          <Route path="/login" element={<Login onLogin={setLoggedIn} />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
