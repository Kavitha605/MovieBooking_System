import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchMovieById } from "../services/api";
import BookingForm from "../components/BookingForm";

function Booking() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function loadMovie() {
      const data = await fetchMovieById(id);
      setMovie(data);
    }
    loadMovie();
  }, [id]);

  if (!movie) return <p>Loading movie details...</p>;

  return (
    <div>
      <h2>🎟️ Book Tickets for {movie.title}</h2>
      <BookingForm movie={movie} />
    </div>
  );
}

export default Booking;
