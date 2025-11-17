import React from "react";
import { motion } from "framer-motion";

export default function MovieDetails({ movie, onClose }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
    >
      <motion.div 
        initial={{ scale: 0.8 }} 
        animate={{ scale: 1 }} 
        exit={{ scale: 0.8 }}
        className="bg-white rounded-xl p-6 max-w-lg w-full relative"
      >
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-gray-900 font-bold text-xl">&times;</button>
        <img src={movie.poster} alt={movie.title} className="w-full h-64 object-cover rounded-lg mb-4"/>
        <h2 className="text-2xl font-bold mb-2">{movie.title}</h2>
        <p className="text-gray-600 mb-2">{movie.genre} | {movie.year}</p>
        <p className="text-yellow-500 font-semibold mb-4">⭐ {movie.rating}</p>
        <p>{movie.description}</p>
      </motion.div>
    </motion.div>
  );
}
