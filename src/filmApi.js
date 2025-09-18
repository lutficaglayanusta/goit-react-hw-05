import axios from "axios";


export const fetchMovies = async () => {
    const options = {
      method: "GET",
      url: "https://api.themoviedb.org/3/trending/movie/day?language=en-US",
      headers: {
        accept: "application/json",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0ZTY0ZjJlMGExOTdhYTdjNWQxMTcwNzczNTUzMzIwYyIsIm5iZiI6MTc1MjQzODQzNC43MDcsInN1YiI6IjY4NzQxNmEyOGRlNDdlOGE3ZTcwNTY0ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.lXS1waEckNmmh2jsw8Tjw2VURDamogDVqlmpV3Gxj7A",
      },
    };

    const response = await axios.request(options)
      
    return response.data
}
export const fetchOneMovie = async (id) => {
    const options = {
      method: "GET",
      url: `https://api.themoviedb.org/3/movie/${id}?language=en-US`,
      headers: {
        accept: "application/json",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0ZTY0ZjJlMGExOTdhYTdjNWQxMTcwNzczNTUzMzIwYyIsIm5iZiI6MTc1MjQzODQzNC43MDcsInN1YiI6IjY4NzQxNmEyOGRlNDdlOGE3ZTcwNTY0ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.lXS1waEckNmmh2jsw8Tjw2VURDamogDVqlmpV3Gxj7A",
      },
    };

    const response = await axios.request(options)
    return response.data
}
export const searchOneMovie = async (input) => {
  const options = {
    method: "GET",
    url: `https://api.themoviedb.org/3/search/movie?query=${input}&include_adult=false&language=en-US&page=1`,
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0ZTY0ZjJlMGExOTdhYTdjNWQxMTcwNzczNTUzMzIwYyIsIm5iZiI6MTc1MjQzODQzNC43MDcsInN1YiI6IjY4NzQxNmEyOGRlNDdlOGE3ZTcwNTY0ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.lXS1waEckNmmh2jsw8Tjw2VURDamogDVqlmpV3Gxj7A",
    },
  };

  const response = await axios.request(options)
  return response.data
}   
export const fetchCredits = async (id) => {
  
const options = {
  method: "GET",
  url: `https://api.themoviedb.org/3/movie/${id}/credits?language=en-US`,
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0ZTY0ZjJlMGExOTdhYTdjNWQxMTcwNzczNTUzMzIwYyIsIm5iZiI6MTc1MjQzODQzNC43MDcsInN1YiI6IjY4NzQxNmEyOGRlNDdlOGE3ZTcwNTY0ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.lXS1waEckNmmh2jsw8Tjw2VURDamogDVqlmpV3Gxj7A",
  },
};

  const response = await axios.request(options)
  return response.data
}
export const fetchReviews = async (id) => {
  const options = {
    method: "GET",
    url: `https://api.themoviedb.org/3/movie/${id}/reviews?language=en-US&page=1`,
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0ZTY0ZjJlMGExOTdhYTdjNWQxMTcwNzczNTUzMzIwYyIsIm5iZiI6MTc1MjQzODQzNC43MDcsInN1YiI6IjY4NzQxNmEyOGRlNDdlOGE3ZTcwNTY0ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.lXS1waEckNmmh2jsw8Tjw2VURDamogDVqlmpV3Gxj7A",
    },
  };

  const response = await axios.request(options)
  return response.data
}