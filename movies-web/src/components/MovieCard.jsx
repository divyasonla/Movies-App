import React from "react";
import { motion } from "framer-motion";

export default function MovieCard({ movie, onClick }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer"
      onClick={() => onClick(movie)}
    >
      <img src={movie.poster} alt={movie.title} className="w-full h-64 object-cover"/>
      <div className="p-4">
        <h2 className="font-bold text-lg">{movie.title}</h2>
        <p className="text-gray-600">{movie.genre} | {movie.year}</p>
        <p className="text-yellow-500 font-semibold">⭐ {movie.rating}</p>
      </div>
    </motion.div>
  );
}
