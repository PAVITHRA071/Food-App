import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, removeItem, increaseQuantity, decreaseQuantity, clearCart, totalAmount } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
        <img
          src="/images/Cart_empty.png"
          alt="Empty cart"
          className="w-64 h-64 object-contain mb-6"
          onError={(e) => {
            e.target.src = "/images/2xempty_cart_yfxml0.avif";
            e.target.onError = () => { e.target.style.display = "none"; };
          }}
        />
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty!</h2>
        <p className="text-gray-400 mb-6">Add items from a restaurant to get started</p>
        <Link
          to="/"
          className="bg-orange-500 hover:bg-orange-400 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
        >
          Browse Restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Your Cart</h1>
          <button
            onClick={clearCart}
            className="text-sm text-red-500 hover:text-red-600 font-medium border border-red-300 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
          >
            Clear Cart
          </button>
        </div>

        {/* Cart Items */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center gap-4 p-4 border-b border-gray-100 last:border-0">
              <img
                src={item.imgSrc}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-xl flex-shrink-0"
                onError={(e) => { e.target.src = "/images/food.jpeg"; }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  {item.isVeg !== undefined && (
                    <div className={`w-3 h-3 border flex items-center justify-center flex-shrink-0 ${item.isVeg ? "border-green-600" : "border-red-600"}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? "bg-green-600" : "bg-red-600"}`}></div>
                    </div>
                  )}
                  <p className="font-semibold text-gray-800 truncate text-sm">{item.name}</p>
                </div>
                <p className="text-orange-500 font-bold mt-1">₹{(item.price * item.quantity).toFixed(0)}</p>
                <p className="text-gray-400 text-xs">₹{item.price.toFixed(0)} × {item.quantity}</p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => decreaseQuantity(item.id)}
                  className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100 font-bold transition-colors"
                >
                  −
                </button>
                <span className="w-6 text-center font-semibold text-gray-800">{item.quantity}</span>
                <button
                  onClick={() => increaseQuantity(item.id)}
                  className="w-8 h-8 rounded-full border border-orange-400 flex items-center justify-center text-orange-500 hover:bg-orange-50 font-bold transition-colors"
                >
                  +
                </button>
                <button
                  onClick={() => removeItem(item.id)}
                  className="w-8 h-8 rounded-full border border-red-300 flex items-center justify-center text-red-500 hover:bg-red-50 ml-1 transition-colors"
                  title="Remove item"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="font-bold text-gray-800 mb-4 text-lg">Order Summary</h3>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>₹{totalAmount.toFixed(0)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Delivery Fee</span>
              <span className="text-green-600">FREE</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Taxes & Charges</span>
              <span>₹{(totalAmount * 0.05).toFixed(0)}</span>
            </div>
          </div>
          <div className="border-t pt-4 flex justify-between font-bold text-gray-800 text-lg">
            <span>Total</span>
            <span>₹{(totalAmount + totalAmount * 0.05).toFixed(0)}</span>
          </div>
          <button className="w-full mt-6 bg-orange-500 hover:bg-orange-400 text-white font-bold py-3.5 rounded-xl transition-colors text-lg shadow">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
