import { useEffect, useState } from "react"
import MovieList from "../components/MovieList/MovieList"
import { searchOneMovie } from "../filmApi";
import { useSearchParams } from "react-router-dom";


const MoviesPage = () => {
  const [films, setFilms] = useState([])
  const [searchParams,setSearchParams] = useSearchParams()
  const film = searchParams.get("film");

  
  useEffect(() => {
    if (film === "" || film === null) return;

    const fetchFilm = async () => {
      const newFilms = await searchOneMovie(film)
      setFilms(newFilms.results)

    }


    fetchFilm()
  },[film])


  const handleSubmit = (e) => {
    e.preventDefault()

    setSearchParams({film:e.target.elements.search.value})

    e.target.reset()
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="search" name="search" />
        <button type="submit">Submit</button>
      </form>
      {films && <MovieList movies={films} />}
    </div>
  )
}

export default MoviesPage
