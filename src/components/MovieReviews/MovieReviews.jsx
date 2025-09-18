import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchReviews } from "../../filmApi";

const MovieReviews = () => {
  const { movieId } = useParams();
  const [loading, setLoading] = useState(false);
  const [previews, setPreviews] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPreviews = async () => {
      try {
        setError(false);
        setLoading(true);
        const newPreviews = await fetchReviews(movieId);
        setPreviews(newPreviews.results);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPreviews();
  }, [movieId]);

  return (
    <div>
      {loading && <p>Loading please wait ...</p>}
      {error && <p>Something went wrong</p>}
      <ul>
        {previews.length === 0 ? (
          <p>We dont have any previews</p>
        ) : (
          previews.map((preview) => (
            <li key={preview.id}>
              <p>Author:{preview.author}</p>
              <p>{preview.content}</p>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default MovieReviews;
