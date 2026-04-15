import { Link } from "react-router-dom";
import { LOGO_URL } from "../utilis/constants";
import { useState, useContext } from "react";
import useOnlineStatus from "../utilis/useOnlineStatus";
import userContext from "../utilis/UserContext";
import { useSelector } from "react-redux";

const Header = () => {
  const [btnName, setBtnName] = useState("Login");

  const onlineStatus = useOnlineStatus();
  const { isLoggedUser } = useContext(userContext);

  const cartItems = useSelector((store) => store.cart.items);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">

      <div className="flex items-center justify-between px-6 py-3">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img className="h-12 w-auto" src={LOGO_URL} alt="logo" />
        </div>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-gray-700 font-medium">

          <span className="text-sm">
            Status:{" "}
            {onlineStatus ? (
              <span className="text-green-500">Online</span>
            ) : (
              <span className="text-red-500">Offline</span>
            )}
          </span>

          <Link className="hover:text-indigo-600 transition" to="/">
            Home
          </Link>

          <Link className="hover:text-indigo-600 transition" to="/about">
            About
          </Link>

          <Link className="hover:text-indigo-600 transition" to="/contact">
            Contact
          </Link>

          <Link className="hover:text-indigo-600 transition" to="/grocery">
            Grocery
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative bg-green-500 text-white px-3 py-1 rounded-full hover:bg-green-600 transition"
          >
            Cart ({cartItems.length})
          </Link>

          {/* Login Button */}
          <button
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-1 rounded-full transition"
            onClick={() =>
              setBtnName(btnName === "Login" ? isLoggedUser : "Login")
            }
          >
            {btnName}
          </button>
        </nav>

      </div>
    </header>
  );
};

export default Header;