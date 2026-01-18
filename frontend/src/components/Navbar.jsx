import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Pizza, Users, GraduationCap } from "lucide-react";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname.startsWith(path)
      ? "border-b-2 border-p-secondary font-bold rounded-md text-p-accent"
      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900";
  };

  return (
    <nav
      className="fixed max-w-7xl mx-auto top-4 left-4 right-4 z-50 bg-white/60 backdrop-blur-xl border border-white/30 shadow-lg rounded-xl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="shrink-0 flex items-center">
            <Link
              to="/"
              className="text-xl font-bold text-gray-600 flex items-center gap-2"
            >
              EDZY Canteen
            </Link>
          </div>
          <div className="sm:ml-6 sm:flex gap-5 items-center sm:space-x-8">
            <Link
              to="/snacks"
              className={`inline-flex  items-center justify-center px-2 py-1 text-lg ${isActive("/snacks")}`}
            >
              <Pizza className="w-4 h-4 mr-2" />
              <span className="hidden md:block">Snacks</span>
            </Link>
            <Link
              to="/students"
              className={`inline-flex items-center justify-center px-2 py-1 text-lg ${isActive("/students")}`}
            >
              <Users className="w-4 h-4 mr-2" />
              <span className="hidden md:block">Students</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
