import React, { useState, useEffect } from "react";
import { movies as defaultMovies } from "../data/movies";
import MovieCard from "../components/MovieCard";
import MovieDetails from "../pages/MovieDetails";
import { fetchPopularMovies } from "../api/movieApi";

export default function Home() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [movies, setMovies] = useState(defaultMovies);

  useEffect(() => {
    // Uncomment this to use TMDB API
    // fetchPopularMovies().then(data => setMovies(data));
  }, []);

  return (
    <div className="p-8 bg-gradient-to-r from-purple-200 via-pink-200 to-yellow-200 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Trending Movies</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} onClick={setSelectedMovie} />
        ))}
      </div>

      {selectedMovie && (
        <MovieDetails movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
}

