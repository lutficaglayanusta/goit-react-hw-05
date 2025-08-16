import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchOneMovie } from "../filmApi";

const MovieDetailsPage = () => {
  const { movieId } = useParams();
  const [movie, setMovie] = useState({});

  useEffect(() => {
    const fetchOneMovieApi = async () => {
      try {
        const oneMovies = await fetchOneMovie(movieId);
      
        setMovie(oneMovies);
      } catch (error) {
        console.log(error)
      }
      
    };

    fetchOneMovieApi();
  }, [movieId]);
  return (
    <div>
      <img
        src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
        alt=""
      />
      <h1>{movie.title}</h1>
      <p>User Score {movie.vote_average} </p>
      <h2>Overview</h2>
      <p>{movie.overview}</p>
      <h2>Genres</h2>
      <ul>
         {movie?.genres?.map((genre) => (
    <li key={genre.id}>{genre.name}</li>
  )) ?? <li>No genres available</li>}
      </ul>
    </div>
  );
};

export default MovieDetailsPage;
