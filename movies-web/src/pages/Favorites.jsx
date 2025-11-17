import { useState } from "react";

export default function Favorites() {
  const [favorites] = useState([]); // Example placeholder
  return (
    <div className="p-4 text-white">
      <h1 className="text-2xl font-bold">Favorites</h1>
      {favorites.length === 0 ? <p>No favorite movies yet.</p> : null}
    </div>
  );
}
