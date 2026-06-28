import { useState, useEffect } from "react";
import RestaurantCard from "../components/RestaurantCard";
import SearchBar from "../components/SearchBar";
import ShimmerList from "../components/ShimmerList";
import restaurantData from "../utils/Restaurant.json";

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setRestaurants(restaurantData);
      setFiltered(restaurantData);
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleSearch = () => {
    applyFilters(search, activeFilter);
  };

  const applyFilters = (searchTerm, filter) => {
    let result = restaurantData;
    if (searchTerm.trim()) {
      result = result.filter(
        (r) =>
          r.info.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          r.info.cuisines.some((c) => c.toLowerCase().includes(searchTerm.toLowerCase())) ||
          r.info.areaName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (filter === "topRated") {
      result = result.filter((r) => r.info.avgRating > 4.2);
    } else if (filter === "veg") {
      result = result.filter((r) => r.info.veg === true);
    }
    setFiltered(result);
  };

  const handleFilterToggle = (filter) => {
    const newFilter = activeFilter === filter ? "all" : filter;
    setActiveFilter(newFilter);
    applyFilters(search, newFilter);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-orange-500 to-red-500 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 z-10">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
              Order Food<br />
              <span className="text-yellow-300">Delivered Fast</span>
            </h1>
            <p className="text-orange-100 text-lg mb-8">
              Discover the best food from restaurants near you. Fresh, hot, and delivered to your door.
            </p>
            <SearchBar value={search} onChange={setSearch} onSearch={handleSearch} />
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src="/images/food.jpeg"
              alt="Delicious food"
              className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full shadow-2xl border-4 border-white/30"
            />
          </div>
        </div>
        {/* Decorative circles */}
        <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/10 rounded-full" />
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-white/10 rounded-full" />
      </div>

      {/* Restaurant Listing */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Section Header + Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Restaurants near you
          </h2>
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={() => handleFilterToggle("topRated")}
              className={`px-4 py-2 rounded-full border text-sm font-semibold transition-all ${
                activeFilter === "topRated"
                  ? "bg-orange-500 text-white border-orange-500"
                  : "bg-white text-gray-700 border-gray-300 hover:border-orange-400"
              }`}
            >
              ⭐ Top Rated
            </button>
            <button
              onClick={() => handleFilterToggle("veg")}
              className={`px-4 py-2 rounded-full border text-sm font-semibold transition-all ${
                activeFilter === "veg"
                  ? "bg-green-600 text-white border-green-600"
                  : "bg-white text-gray-700 border-gray-300 hover:border-green-500"
              }`}
            >
              🥗 Veg Only
            </button>
          </div>
        </div>

        {/* Search bar (desktop inline version) */}
        <div className="mb-8 flex gap-3 items-center">
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              if (e.target.value === "") applyFilters("", activeFilter);
            }}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Search restaurants, cuisines..."
            className="flex-1 max-w-md px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:border-orange-400 text-sm"
          />
          <button
            onClick={handleSearch}
            className="bg-orange-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-orange-400 transition-colors"
          >
            Search
          </button>
        </div>

        {/* Loading shimmer */}
        {loading && <ShimmerList />}

        {/* Restaurant Grid */}
        {!loading && (
          <>
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🍽️</div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No restaurants found</h3>
                <p className="text-gray-400">Try a different search or filter</p>
                <button
                  onClick={() => { setSearch(""); setActiveFilter("all"); setFiltered(restaurantData); }}
                  className="mt-4 bg-orange-500 text-white px-6 py-2 rounded-xl font-semibold hover:bg-orange-400 transition-colors"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filtered.map((restaurant) => (
                  <RestaurantCard key={restaurant.info.id} restaurant={restaurant} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
