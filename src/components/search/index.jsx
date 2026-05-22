export default function Search({ search, setSearch, handleSearch }) {
  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      handleSearch();
    }
  }

  return (
    <div className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-md w-full max-w-md">
      <input
        type="text"
        placeholder="Enter city name..."
        name="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-1 rounded-xl border border-gray-300 bg-gray-100 px-4 py-2 text-gray-700 outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-300"
      />

      <button
        onClick={handleSearch}
        className="rounded-xl bg-blue-500 px-5 py-2 font-semibold text-white transition-all duration-200 hover:bg-blue-600 active:scale-95 hover:cursor-pointer shadow-sm"
      >
        Search
      </button>
    </div>
  );
}