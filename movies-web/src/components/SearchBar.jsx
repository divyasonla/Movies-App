export default function SearchBar({ query, setQuery }) {
  return (
    <input
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search movies..."
      className="w-full p-2 mb-4 rounded border border-gray-700 bg-gray-900 text-white"
    />
  );
}
