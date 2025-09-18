import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchCredits } from "../../filmApi";

const MovieCast = () => {
  const { movieId } = useParams();
  const [credits, setCredits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setError(false);
        setLoading(true);
        const newCredits = await fetchCredits(movieId);
        setCredits(newCredits.cast);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [movieId]);

  return (
    <div>
      {loading && <p>Loading Please Wait ...</p>}
      {error && <p>Something Went Wrong...</p>}
      <ul>
        {credits.length === 0 ? (
          <p>We dont have any cast</p>
        ) : (
          credits.map((credit) => (
            <li key={credit.cast_id}>
              <img
                src={`https://image.tmdb.org/t/p/w500/${credit.profile_path}`}
                width={100}
                alt=""
              />
              <p>{credit.original_name}</p>
              <p>Character: {credit.character}</p>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default MovieCast;
