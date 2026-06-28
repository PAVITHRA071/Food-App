import { useCart } from "../context/CartContext";

const MenuCard = ({ item }) => {
  const { id, name, description, imgName, imageId, rating, ratingCount, defaultPrice, isVeg, inStock } = item;
  const { addItem, cart } = useCart();

  const price = defaultPrice / 100;
  const imgSrc = imgName ? `/images/${imgName}` : imageId ? `/images/${imageId}.avif` : "/images/food.jpeg";

  const cartItem = cart.find((i) => i.id === id);

  const handleAdd = () => {
    addItem({
      id,
      name,
      price,
      isVeg,
      imgSrc,
    });
  };

  return (
    <div className="flex items-start gap-4 py-4 border-b border-gray-100 last:border-0">
      {/* Veg/Non-Veg indicator */}
      <div className="mt-1 flex-shrink-0">
        <div className={`w-4 h-4 border-2 flex items-center justify-center ${isVeg ? "border-green-600" : "border-red-600"}`}>
          <div className={`w-2 h-2 rounded-full ${isVeg ? "bg-green-600" : "bg-red-600"}`}></div>
        </div>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-800 text-sm">{name}</h4>
        <p className="text-gray-800 font-medium text-sm mt-1">₹{price.toFixed(0)}</p>
        {rating && (
          <p className="text-green-600 text-xs mt-1 flex items-center gap-1">
            <span>★ {rating}</span>
            {ratingCount && <span className="text-gray-400">({ratingCount})</span>}
          </p>
        )}
        {description && (
          <p className="text-gray-500 text-xs mt-1 line-clamp-2">{description}</p>
        )}
      </div>

      {/* Image + Add button */}
      <div className="flex-shrink-0 relative">
        <img
          src={imgSrc}
          alt={name}
          className="w-28 h-20 object-cover rounded-xl"
          onError={(e) => { e.target.src = "/images/food.jpeg"; }}
        />
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
          {cartItem ? (
            <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-lg shadow">
              Added ✓
            </span>
          ) : (
            <button
              onClick={handleAdd}
              disabled={!inStock && inStock !== undefined}
              className="bg-white text-green-600 border border-green-600 text-xs font-bold px-4 py-1 rounded-lg shadow hover:bg-green-600 hover:text-white transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {!inStock && inStock !== undefined ? "OUT" : "ADD"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
