import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchMovieById } from "../services/api";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function loadMovie() {
      const data = await fetchMovieById(id);
      setMovie(data);
    }
    loadMovie();
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div>
      <h1>{movie.title}</h1>
      <img src={movie.poster} alt={movie.title} />
      <p>{movie.overview}</p>
      <p><strong>Release Date:</strong> {movie.release_date}</p>

      <Link to={`/booking/${movie.id}`}>
        <button>Book Now</button>
      </Link>
    </div>
  );
}

export default MovieDetails;
