import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-pink-400 p-4 shadow-md text-white flex justify-between items-center">
      <h1 className="text-2xl font-bold">CineFlix</h1>
      <div>
        <a href="/" className="px-4 hover:underline">Home</a>
        <a href="/favorites" className="px-4 hover:underline">Favorites</a>
      </div>
    </nav>
  );
}
