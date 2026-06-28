import { useParams, useNavigate } from "react-router-dom";
import Accordion from "../components/Accordion";
import restaurantData from "../utils/Restaurant.json";
import menuData from "../utils/menu.json";

const RestaurantMenu = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const restaurant = restaurantData.find((r) => r.info.id === id);

  if (!restaurant) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="text-6xl mb-4">🍽️</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Restaurant not found</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-orange-500 text-white px-6 py-2 rounded-xl font-semibold"
        >
          Go Back Home
        </button>
      </div>
    );
  }

  const { name, cloudinaryImageId, locality, areaName, cuisines, avgRating, avgRatingString, costForTwo, opened, totalRatingsString } = restaurant.info;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Restaurant Hero */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-500 hover:text-orange-500 mb-4 transition-colors text-sm font-medium"
          >
            <img src="/images/left.png" alt="back" className="w-4 h-4" onError={(e) => { e.target.style.display = "none"; }} />
            ← Back
          </button>

          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <img
              src={`/images/${cloudinaryImageId}.avif`}
              alt={name}
              className="w-full sm:w-64 h-44 object-cover rounded-2xl shadow"
              onError={(e) => { e.target.src = "/images/food.jpeg"; }}
            />
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{name}</h1>
              <p className="text-gray-500 mt-1">{cuisines.join(", ")}</p>
              <p className="text-gray-400 text-sm mt-1">{locality}, {areaName}</p>

              <div className="flex flex-wrap gap-4 mt-4">
                <div className="flex items-center gap-1 bg-green-50 px-3 py-1.5 rounded-lg border border-green-200">
                  <span className="text-green-600 font-bold">★ {avgRatingString || avgRating}</span>
                  {totalRatingsString && (
                    <span className="text-gray-400 text-xs">({totalRatingsString})</span>
                  )}
                </div>
                <div className="flex items-center bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
                  <span className="text-gray-600 text-sm">{costForTwo}</span>
                </div>
                <div className={`flex items-center px-3 py-1.5 rounded-lg border text-sm font-medium ${opened ? "bg-green-50 border-green-200 text-green-600" : "bg-red-50 border-red-200 text-red-600"}`}>
                  {opened ? "● Open Now" : "● Closed"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Menu</h2>

        {menuData.map((section, idx) => {
          const { title, itemCards } = section.card.card;
          const items = itemCards.map((c) => c.card.info);
          return <Accordion key={title + idx} title={title} items={items} />;
        })}
      </div>
    </div>
  );
};

export default RestaurantMenu;
