import React from "react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";

const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="text-center">
                <h1 className="text-7xl font-bold text-gray-800">404</h1>
                <p className="text-gray-500 mt-4 text-lg">
                    Oops! The page you are looking for does not exist.
                </p>

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
                >
                    <Home size={18} />
                    Go Home
                </Link>
            </div>
        </div>
    );
};

export default NotFound;