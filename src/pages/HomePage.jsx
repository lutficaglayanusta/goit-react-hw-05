import { useEffect, useState } from "react";
import { fetchMovies } from "../filmApi";
import MovieList from "../components/MovieList/MovieList"

const HomePage = () => {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    const fetchMoviesApi = async () => {
      const movies = await fetchMovies();
      setMovies(movies.results);
    };
    fetchMoviesApi();
  }, []);
  return (
    <div>
      <MovieList movies={movies}/>
    </div>
  )
}

export default HomePage
