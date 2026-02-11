import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchMovieById } from "../services/api";
import BookingForm from "../components/BookingForm";
import "./Booking.css";

function Booking({ bookings = [], setBookings }) {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function loadMovie() {
      const data = await fetchMovieById(id);
      setMovie(data);
    }
    loadMovie();
  }, [id]);

  const handleBooking = (booking) => {
    setBookings((prev) => [...prev, booking]);
  };

  if (!movie) return <p>Loading movie details...</p>;

  // Safe filter usage with default empty array
  const movieBookings = bookings.filter((b) => b.movieTitle === movie.title);

  return (
    <div className="booking-page">
      <h2>🎟️ Book Tickets for {movie.title}</h2>
      <BookingForm movie={movie} onBooking={handleBooking} />

      <div className="movie-bookings">
        <h3>📋 Booked Seats</h3>
        {movieBookings.length === 0 ? (
          <p>No bookings yet for this movie.</p>
        ) : (
          <ul>
            {movieBookings.map((b, idx) => (
              <li key={idx}>
                {b.name} booked {b.seats} seat{b.seats > 1 ? "s" : ""}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Booking;
