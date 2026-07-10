import React, { useContext } from "react";
import logo from "../../assets/logo.webp";
import cart_icon from "../../assets/cart_icon.png";
import { NavLink, Link } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContextProvider";

const Navbar = () => {
  const { getTotalCartItems } = useContext(ShopContext);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="flex items-center justify-between px-8 py-4 mx-auto max-w-7xl">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Logo" className="w-12 h-12" />
          <h1 className="text-2xl font-bold text-gray-800">
            ShopSphere
          </h1>
        </Link>

        {/* Menu */}
        <ul className="flex items-center gap-8 text-lg font-medium text-gray-700">

          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-pink-600 border-b-2 border-pink-600 pb-1"
                  : "hover:text-pink-600"
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/mens"
              className={({ isActive }) =>
                isActive
                  ? "text-pink-600 border-b-2 border-pink-600 pb-1"
                  : "hover:text-pink-600"
              }
            >
              Men
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/womens"
              className={({ isActive }) =>
                isActive
                  ? "text-pink-600 border-b-2 border-pink-600 pb-1"
                  : "hover:text-pink-600"
              }
            >
              Women
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/kids"
              className={({ isActive }) =>
                isActive
                  ? "text-pink-600 border-b-2 border-pink-600 pb-1"
                  : "hover:text-pink-600"
              }
            >
              Kids
            </NavLink>
          </li>

        </ul>

        {/* Login & Cart */}
        <div className="flex items-center gap-5">

          <Link to="/login">
            <button className="px-5 py-2 transition border rounded-full hover:bg-pink-600 hover:text-white">
              Login
            </button>
          </Link>

          <Link to="/cart" className="relative">
            <img
              src={cart_icon}
              alt="Cart"
              className="w-8 h-8"
            />

            <span className="absolute flex items-center justify-center w-5 h-5 text-xs text-white bg-red-500 rounded-full -top-2 -right-2">
              {getTotalCartItems()}
            </span>
          </Link>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;