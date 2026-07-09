import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md  w-full z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="text-xl font-bold text-gray-800">Nexpioneer</div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-600 hover:text-black transition">
              Home
            </Link>
            <Link
              to="/about"
              className="text-gray-600 hover:text-black transition"
            >
              About
            </Link>
            <Link
              to="/services"
              className="text-gray-600 hover:text-black transition"
            >
              Services
            </Link>
            <Link
              to="/contact"
              className="text-gray-600 hover:text-black transition"
            >
              Contact
            </Link>
            <Link
              to="/login"
              className="text-gray-600 hover:text-black transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="text-gray-600 hover:text-black transition"
            >
              Signup
            </Link>
            <Link
              to="/weather"
              className="text-gray-600 hover:text-black transition"
            >
              Weather
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
            >
              {isOpen ? (
                // Close Icon
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                // Hamburger Icon
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <Link
            to="/"
            className="block px-4 py-2 text-gray-600 hover:bg-gray-100"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="block px-4 py-2 text-gray-600 hover:bg-gray-100"
          >
            About
          </Link>
          <Link
            to="/services"
            className="block px-4 py-2 text-gray-600 hover:bg-gray-100"
          >
            Services
          </Link>
          <Link
            to="/contact"
            className="block px-4 py-2 text-gray-600 hover:bg-gray-100"
          >
            Contact
          </Link>
          <Link
            to="/login"
            className="block px-4 py-2 text-gray-600 hover:bg-gray-100"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="block px-4 py-2 text-gray-600 hover:bg-gray-100"
          >
            Signup
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
