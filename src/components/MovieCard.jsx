import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => (
  <div className="movie-card" style={{ width: "200px", textAlign: "center" }}>
    <Link to={`/movie/${movie.id}`} style={{ textDecoration: "none", color: "black" }}>
      <img
        src={movie.poster}
        alt={movie.title}
        style={{ width: "100%", borderRadius: "8px" }}
      />
      <h3>{movie.title}</h3>
    </Link>
  </div>
);

export default MovieCard;
