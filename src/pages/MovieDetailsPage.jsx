import { useEffect, useRef, useState } from "react";
import { useLocation, useParams,Link,Outlet, NavLink } from "react-router-dom";
import { fetchOneMovie } from "../filmApi";

const MovieDetailsPage = () => {
  const { movieId } = useParams();
  
  const location = useLocation()
  const backLinkRef = useRef(location.state ?? "/movies");

  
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
  console.log(backLinkRef.current)
  
  return (
    <div>
      <Link to={backLinkRef.current}>
        Go back
      </Link>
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
      <h3>Additional Information</h3>
      <ul>
        <li>
          <NavLink  to="cast">Cast</NavLink>
        </li>
        <li>
          <NavLink  to="previews">Previews</NavLink>
        </li>
      </ul>
      <Outlet/>
    </div>
  );
};

export default MovieDetailsPage;
