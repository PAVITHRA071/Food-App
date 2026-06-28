import { Link } from "react-router-dom";

const RestaurantCard = ({ restaurant }) => {
  const { id, name, cloudinaryImageId, locality, areaName, cuisines, avgRating, avgRatingString, costForTwo, opened, veg } = restaurant.info;

  return (
    <Link to={`/restaurant/${id}`} className="block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
        {/* Image */}
        <div className="relative overflow-hidden h-48">
          <img
            src={`/images/${cloudinaryImageId}.avif`}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = "/images/food.jpeg";
            }}
          />
          {/* Open/Closed Badge */}
          <div className={`absolute top-3 left-3 text-xs font-semibold px-2 py-1 rounded-full ${opened ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}>
            {opened ? "Open" : "Closed"}
          </div>
          {veg && (
            <div className="absolute top-3 right-3 bg-white text-green-600 text-xs font-bold px-2 py-1 rounded-full border border-green-500">
              Pure Veg
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-bold text-gray-800 text-lg truncate">{name}</h3>
          <p className="text-gray-500 text-sm truncate mt-1">{cuisines.join(", ")}</p>

          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-1">
              <span className={`flex items-center gap-1 text-sm font-semibold px-2 py-0.5 rounded ${avgRating >= 4.0 ? "bg-green-600 text-white" : "bg-yellow-500 text-white"}`}>
                ★ {avgRatingString || avgRating}
              </span>
            </div>
            <span className="text-gray-500 text-sm">{costForTwo}</span>
          </div>

          <p className="text-gray-400 text-xs mt-2">{locality}, {areaName}</p>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;
