import React, { useState } from "react";

const BookingForm = ({ movie, onBooking }) => {
  const [name, setName] = useState("");
  const [seats, setSeats] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    onBooking({ name, seats: Number(seats), movieTitle: movie.title });
    alert(`🎟️ Booked ${seats} seats for ${movie.title} by ${name}`);
    setName("");
    setSeats(1);
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="number"
        min="1"
        value={seats}
        onChange={(e) => setSeats(e.target.value)}
        required
      />
      <button type="submit">Confirm Booking</button>
    </form>
  );
};

export default BookingForm;
