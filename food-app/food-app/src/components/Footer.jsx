import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🍕</span>
            <span className="text-xl font-bold text-white">
              Foodie<span className="text-orange-400">Express</span>
            </span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            Delivering happiness to your doorstep. Fresh food from the best local restaurants.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-orange-400 transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-orange-400 transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-orange-400 transition-colors">Contact</Link></li>
            <li><Link to="/cart" className="hover:text-orange-400 transition-colors">Cart</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-4">Contact Info</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>📧 support@foodieexpress.com</li>
            <li>📞 1800-123-4567</li>
            <li>📍 Raj Nagar, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-500">
        © 2024 FoodieExpress. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
