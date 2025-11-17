import axios from "axios";

// TMDB API configuration
const TMDB_API_KEY = "YOUR_TMDB_API_KEY"; // Replace with your TMDB API key
const TMDB_BASE_URL = "https://api.themoviedb.org/3";

// Fetch popular movies from TMDB
export const fetchPopularMovies = async () => {
  try {
    const res = await axios.get(`${TMDB_BASE_URL}/movie/popular`, {
      params: { api_key: TMDB_API_KEY }
    });
    return res.data.results;
  } catch (error) {
    console.error("Error fetching popular movies:", error);
    return [];
  }
};

// Search movies by query on TMDB
export const searchMovies = async (query) => {
  try {
    const res = await axios.get(`${TMDB_BASE_URL}/search/movie`, {
      params: { api_key: TMDB_API_KEY, query }
    });
    return res.data.results;
  } catch (error) {
    console.error("Error searching movies:", error);
    return [];
  }
};

// Fetch movie details including credits & videos
export const fetchMovieDetails = async (id) => {
  try {
    const res = await axios.get(`${TMDB_BASE_URL}/movie/${id}`, {
      params: { api_key: TMDB_API_KEY, append_to_response: "credits,videos" }
    });
    return res.data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    return null;
  }
};

// Fetch list of genres
export const fetchGenres = async () => {
  try {
    const res = await axios.get(`${TMDB_BASE_URL}/genre/movie/list`, {
      params: { api_key: TMDB_API_KEY }
    });
    return res.data.genres;
  } catch (error) {
    console.error("Error fetching genres:", error);
    return [];
  }
};

// RANDOM MOVIE API (RapidAPI)
export const fetchRandomMovie = async () => {
  try {
    const res = await axios.get("https://random-movie-api2.p.rapidapi.com/api/random-movie", {
      headers: {
        "x-rapidapi-key": "0052cd369emsh33222f111cd727ep164045jsn54aaaf17a37c",
        "x-rapidapi-host": "random-movie-api2.p.rapidapi.com"
      }
    });
    return res.data;
  } catch (error) {
    console.error("Error fetching random movie:", error);
    return null;
  }
};
