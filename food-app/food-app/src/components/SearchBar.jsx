const SearchBar = ({ value, onChange, onSearch }) => {
  return (
    <div className="flex gap-2 w-full max-w-xl">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search for restaurants..."
        className="flex-1 px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-orange-400 text-sm shadow-sm"
        onKeyDown={(e) => e.key === "Enter" && onSearch && onSearch()}
      />
      <button
        onClick={onSearch}
        className="bg-orange-500 hover:bg-orange-400 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-colors shadow-sm"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
