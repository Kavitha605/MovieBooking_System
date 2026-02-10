const API_KEY = process.env.REACT_APP_MY_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";


export const fetchMovies = async () => {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    return data.results.map((movie) => ({
      id: movie.id,
      title: movie.title,
      poster: movie.poster_path ? `${IMAGE_URL}${movie.poster_path}` : null,
      overview: movie.overview,
      release_date: movie.release_date,
    }));
  } catch (error) {
    console.error("Error fetching movies:", error);
    return [];
  }
};

export const fetchMovieById = async (id) => {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`
    );
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const movie = await response.json();

    return {
      id: movie.id,
      title: movie.title,
      poster: movie.poster_path ? `${IMAGE_URL}${movie.poster_path}` : null,
      overview: movie.overview,
      release_date: movie.release_date,
    };
  } catch (error) {
    console.error("Error fetching movie:", error);
    return null;
  }
};
