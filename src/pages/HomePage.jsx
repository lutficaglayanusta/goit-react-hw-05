import { useEffect, useState } from "react";
import { fetchMovies } from "../filmApi";
import MovieList from "../components/MovieList/MovieList";

const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    const fetchMoviesApi = async () => {
      try {
        setLoading(true);
        const movies = await fetchMovies();
        setMovies(movies.results);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchMoviesApi();
  }, []);
  return (
    <div>
      {loading && <p>Please wait Loading...</p>}
      {error && <p>Error Something went wrong</p>}
      <MovieList movies={movies} />
    </div>
  );
};

export default HomePage;
