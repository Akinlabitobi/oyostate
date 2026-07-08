"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type NavState = "admin" | "member" | "guest";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [navState, setNavState] = useState<NavState>("guest");

  useEffect(() => {
    const adminToken = localStorage.getItem('adminToken');
    if (adminToken) {
      setNavState("admin");
      return;
    }

    const authToken = localStorage.getItem('authToken');
    const storedUser = localStorage.getItem('user');
    if (authToken && storedUser) {
      setNavState("member");
      return;
    }

    setNavState("guest");
  }, []);

  return (
    <nav className="bg-gradient-to-r from-blue-700 to-blue-600 p-4 shadow-lg">
      <div className="container mx-auto">
        <div className="flex items-center justify-between md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none hover:bg-blue-800 p-2 rounded-lg transition-all"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        <ul
          className={`${
            isOpen ? "block" : "hidden"
          } md:flex md:items-center md:justify-center space-y-2 md:space-y-0 md:space-x-2 mt-4 md:mt-0`}
        >
          {navState === "member" ? (
            <>
              <li>
                <Link href="/profile" className="nav-link block">
                  My Profile
                </Link>
              </li>
              <li>
                <Link href="/area-commands" className="nav-link block">
                  Area Commanders and Units
                </Link>
              </li>
            </>
          ) : navState === "guest" ? (
            <>
              <li>
                <Link href="/login" className="nav-link block">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/signup" className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-all block text-center">
                  Sign Up
                </Link>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link href="/" className="nav-link block">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="nav-link block">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/past-commanders" className="nav-link block">
                  Past State Commanders
                </Link>
              </li>
              <li>
                <Link href="/area-commands" className="nav-link block">
                  Area Commanders and Units
                </Link>
              </li>
              <li>
                <Link href="/contact" className="nav-link block">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/login" className="nav-link block">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/signup" className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-all block text-center">
                  Sign Up
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
