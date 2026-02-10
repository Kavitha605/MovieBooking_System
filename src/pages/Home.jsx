import { useEffect, useState } from "react";
import { fetchMovies } from "../services/api";
import MovieCard from "../components/MovieCard";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMovies() {
      const data = await fetchMovies();
      setMovies(data);
      setLoading(false);
    }
    loadMovies();
  }, []);

  if (loading) return <p>Loading movies...</p>;

  return (
    <div>
      <h1>🎬 Popular Movies</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {
        movies.length > 0 ? (movies.map((movie) => <MovieCard key={movie.id} movie={movie} />) ) 
          : 
          ( <p>Hold On , We Are Working...</p>)}
      </div>
    </div>
  );
}

export default Home;
