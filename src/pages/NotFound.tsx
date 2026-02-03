import { Link } from "react-router-dom";
import { AlertTriangle, Home } from "lucide-react";

const NotFound = () => {
  return (
    <div className="text-center mt-24 flex flex-col items-center gap-6">
      {/* ICON */}
      <AlertTriangle className="w-16 h-16 text-red-500" />

      {/* CODE */}
      <h1 className="text-6xl font-bold text-red-600">404</h1>

      {/* MESSAGE */}
      <p className="text-gray-600 text-lg">Page not found</p>

      {/* BUTTON */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        <Home className="w-5 h-5" />
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
