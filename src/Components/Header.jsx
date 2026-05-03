import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";

export default function Head({ isLogin, isSignup, handleLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-purple-800 via-purple-700 to-pink-700 shadow-lg px-6 py-4 flex justify-between items-center">
     
      <Link
        to="/"
        className="text-white font-extrabold text-2xl tracking-wide hover:text-pink-200 transition-colors duration-300"
      >
        BrainBolt
      </Link>

      {/* Hamburger Button (visible on mobile) */}
      <button
        className="md:hidden text-white text-3xl focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✖" : "☰"}
      </button>

      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-8 text-lg font-medium">
        {isLogin === false && isSignup === false && (
          <>
            <NavLink
              to="login"
              className={({ isActive }) =>
                `relative pb-1 transition-all duration-300 ${
                  isActive
                    ? "text-pink-300 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-pink-400"
                    : "text-white hover:text-pink-200"
                }`
              }
            >
              Login
            </NavLink>
            <NavLink
              to="signup"
              className={({ isActive }) =>
                `relative pb-1 transition-all duration-300 ${
                  isActive
                    ? "text-pink-300 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-pink-400"
                    : "text-white hover:text-pink-200"
                }`
              }
            >
              Signup
            </NavLink>
          </>
        )}

        {(isLogin === true || isSignup === true) && (
          <>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `relative pb-1 transition-all duration-300 ${
                  isActive
                    ? "text-pink-300 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-pink-400"
                    : "text-white hover:text-pink-200"
                }`
              }
            >
              Homepage
            </NavLink>
            <NavLink
              to="setup"
              className={({ isActive }) =>
                `relative pb-1 transition-all duration-300 ${
                  isActive
                    ? "text-pink-300 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-pink-400"
                    : "text-white hover:text-pink-200"
                }`
              }
            >
              Start Quiz
            </NavLink>
            <NavLink
              to="signup"
              onClick={handleLogout}
              className={({ isActive }) =>
                `relative pb-1 transition-all duration-300 ${
                  isActive
                    ? "text-pink-300 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-pink-400"
                    : "text-white hover:text-pink-200"
                }`
              }
            >
              Logout
            </NavLink>
          </>
        )}
      </nav>

      {/* Mobile Nav */}
      {menuOpen && (
        <nav className="absolute top-16 left-0 w-full bg-purple-800/95 flex flex-col items-center gap-6 py-6 text-lg font-medium md:hidden">
          {isLogin === false && isSignup === false && (
            <>
              <NavLink
                to="login"
                onClick={() => setMenuOpen(false)}
                className="text-white hover:text-pink-300"
              >
                Login
              </NavLink>
              <NavLink
                to="signup"
                onClick={() => setMenuOpen(false)}
                className="text-white hover:text-pink-300"
              >
                Signup
              </NavLink>
            </>
          )}

          {(isLogin === true || isSignup === true) && (
            <>
              <NavLink
                to="/"
                onClick={() => setMenuOpen(false)}
                className="text-white hover:text-pink-300"
              >
                Homepage
              </NavLink>
              <NavLink
                to="setup"
                onClick={() => setMenuOpen(false)}
                className="text-white hover:text-pink-300"
              >
                Start Quiz
              </NavLink>
              <NavLink
                to="signup"
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="text-white hover:text-pink-300"
              >
                Logout
              </NavLink>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
