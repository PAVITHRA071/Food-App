import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <div className="text-8xl font-extrabold text-orange-500 mb-4">404</div>
      <div className="text-6xl mb-4">🍽️</div>
      <h2 className="text-2xl font-bold text-gray-700 mb-2">Page Not Found</h2>
      <p className="text-gray-400 mb-8 max-w-md">
        Looks like this page went missing — just like that last slice of pizza! Let's get you back on track.
      </p>
      <Link
        to="/"
        className="bg-orange-500 hover:bg-orange-400 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
