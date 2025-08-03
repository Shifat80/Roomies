import React, { useState } from "react";
import { TbHomeSearch } from "react-icons/tb";
import { Link } from "react-router";
import { useAuth } from "./Context/Authprovider";
import { HiMenu, HiX } from "react-icons/hi";

const Nav = () => {
  const { user, logOut } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="navbar bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50 px-4 md:px-8">
      <div className="flex-1">
        <Link to={"/"} className="flex items-center gap-2">
          <TbHomeSearch className="text-3xl text-blue-500" />
          <span className="font-bold text-xl text-blue-600 hidden sm:inline-block">Roomies</span>
        </Link>
      </div>

      {/* Mobile menu button */}
      <div className="md:hidden">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 rounded-md text-gray-700 hover:bg-gray-100"
        >
          {isMenuOpen ? <HiX className="text-2xl" /> : <HiMenu className="text-2xl" />}
        </button>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-6 text-gray-700">
        <Link to={"/findroommates"} className="nav-link hover:text-blue-500 transition-colors">
          Add to Find Roommate Page
        </Link>
        <Link to={"/lists"} className="nav-link hover:text-blue-500 transition-colors">
          Browse Listings
        </Link>
        <Link to={"/mylists"} className="nav-link hover:text-blue-500 transition-colors">
          My Listings
        </Link>
      </div>

      <div className="hidden md:flex ml-6">
        {!user ? (
          <div className="flex gap-3">
            <Link to="/login">
              <button className="px-4 py-2 text-blue-500 font-medium hover:bg-blue-50 rounded-lg transition-colors">Sign In</button>
            </Link>
            <Link to="/signup">
              <button className="px-4 py-2 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition-colors">Sign Up</button>
            </Link>
          </div>
        ) : (
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full border-2 border-blue-100">
                {user.photoURL ? (
                  <img
                    alt={user.displayName || "User avatar"}
                    src={user.photoURL}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-blue-500 text-white text-xl">
                    {user.displayName ? user.displayName[0].toUpperCase() :
                     user.email ? user.email[0].toUpperCase() : "U"}
                  </div>
                )}
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-white rounded-lg z-10 mt-3 w-52 p-2 shadow-lg text-gray-700"
            >
              <li>
                <Link to="/mylists" className="py-2 hover:bg-blue-50">
                  <span>My List</span>
                  <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">New</span>
                </Link>
              </li>
              <li>
                <Link to="/settings" className="py-2 hover:bg-blue-50">Settings</Link>
              </li>
              <li>
                <button onClick={logOut} className="py-2 hover:bg-red-50 text-red-500">Logout</button>
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-white text-black shadow-lg z-50 p-4 flex flex-col gap-4 border-t">
          <Link to={"/findmate"} className="py-3 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>
            Find Roommate
          </Link>
          <Link to={"/lists"} className="py-3 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>
            Browse Listings
          </Link>
          <Link to={"/mylists"} className="py-3 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>
            My Listings
          </Link>

          {!user ? (
            <div className="flex flex-col gap-3 pt-2">
              <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                <button className="w-full py-2 text-blue-500 font-medium border border-blue-500 rounded-lg">Sign In</button>
              </Link>
              <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                <button className="w-full py-2 bg-blue-500 text-white font-medium rounded-lg">Sign Up</button>
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-2 pt-2">
              <Link to="/mylists" className="py-2 hover:bg-blue-50 rounded-lg px-3" onClick={() => setIsMenuOpen(false)}>
                My Lists
              </Link>
              <Link to="/settings" className="py-2 hover:bg-blue-50 rounded-lg px-3" onClick={() => setIsMenuOpen(false)}>
                Settings
              </Link>
              <button onClick={() => {logOut(); setIsMenuOpen(false);}} className="py-2 text-left hover:bg-red-50 text-red-500 rounded-lg px-3">
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Nav;