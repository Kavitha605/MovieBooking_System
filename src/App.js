import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import MovieDetails from "./components/MovieDetails";
import Header from "./components/Header";
import "./Style.css"

function App() {
  const [bookings, setBookings] = useState([]); // store booking info
  const [search, setSearch] = useState(""); // search input state

  return (
    <Router>
      {/* ✅ Reusable Header */}
      <Header bookings={bookings} onSearch={setSearch} />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home search={search} />} />
          <Route
            path="/movie/:id"
            element={<MovieDetails setBookings={setBookings} />}
          />
          <Route
            path="/booking/:id"
            element={<Booking setBookings={setBookings} />}
          />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
