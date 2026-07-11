import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

const Navbar = () => {
  const { userInfo, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-primary-600">
            ShopEase
          </Link>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-600 hover:text-primary-600 font-medium">
              Home
            </Link>
            {userInfo && (
              <Link to="/orders" className="text-gray-600 hover:text-primary-600 font-medium">
                My Orders
              </Link>
            )}
            {userInfo?.role === "admin" && (
              <Link to="/admin/dashboard" className="text-gray-600 hover:text-primary-600 font-medium">
                Admin
              </Link>
            )}
            <Link to="/cart" className="relative text-gray-600 hover:text-primary-600 font-medium">
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-primary-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            {userInfo ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">Hi, {userInfo.name.split(" ")[0]}</span>
                <button onClick={handleLogout} className="btn-secondary text-sm">
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="text-gray-600 hover:text-primary-600 font-medium">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-sm">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-3">
            <Link to="/" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-primary-600 font-medium">
              Home
            </Link>
            {userInfo && (
              <Link to="/orders" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-primary-600 font-medium">
                My Orders
              </Link>
            )}
            {userInfo?.role === "admin" && (
              <Link to="/admin/dashboard" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-primary-600 font-medium">
                Admin Dashboard
              </Link>
            )}
            <Link to="/cart" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-primary-600 font-medium">
              Cart ({cartCount})
            </Link>
            {userInfo ? (
              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="btn-secondary text-sm w-fit"
              >
                Logout
              </button>
            ) : (
              <div className="flex gap-3">
                <Link to="/login" onClick={() => setMenuOpen(false)} className="text-gray-600 hover:text-primary-600 font-medium">
                  Login
                </Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary text-sm">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
