"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const headerRef = useRef<HTMLElement>(null);

  const [isFixed, setIsFixed] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // =========================
  // NAVBAR FIXED ON SCROLL
  // =========================
  useEffect(() => {
    const handleScroll = () => {
      if (!headerRef.current) return;
      const fixedNav = headerRef.current.offsetTop;

      if (window.pageYOffset > fixedNav) {
        setIsFixed(true);
      } else {
        setIsFixed(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // =========================
  // DARK MODE INIT
  // =========================
  useEffect(() => {
    if (
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  // =========================
  // TOGGLE DARK MODE
  // =========================
  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    } else {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    }
    setDarkMode(!darkMode);
  };

  // =========================
  // CLOSE MENU WHEN CLICK OUTSIDE
  // =========================
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const nav = document.getElementById("nav-menu");
      const btn = document.getElementById("hamburger");

      if (
        nav &&
        btn &&
        !nav.contains(e.target as Node) &&
        !btn.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <>
      {/* HEADER */}
      <header
        ref={headerRef}
        className={`w-full top-0 left-0 z-50 transition-all duration-300 ${
          isFixed
            ? "fixed bg-white shadow-md dark:bg-gray-900"
            : "absolute bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="font-bold text-xl dark:text-white">
            Bali Car Rent
          </Link>

          {/* DESKTOP MENU */}
          <nav className="hidden md:flex gap-8 ml-auto dark:text-white">
            <Link href="#">Home</Link>
            <Link href="#">Listing</Link>
            <Link href="#">About</Link>
            <Link href="#">Contact</Link>
          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4">
            {/* DARK TOGGLE */}
            {/* <button
              onClick={toggleDarkMode}
              className="text-sm px-3 py-1 border rounded dark:text-white"
            >
              {darkMode ? "Light" : "Dark"}
            </button> */}

            {/* HAMBURGER */}
            <button
              id="hamburger"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden flex flex-col gap-1"
            >
              <span
                className={`h-0.5 w-6 bg-black dark:bg-white transition ${
                  isOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`h-0.5 w-6 bg-black dark:bg-white ${
                  isOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 w-6 bg-black dark:bg-white transition ${
                  isOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          id="nav-menu"
          className={`md:hidden bg-white dark:bg-gray-900 px-6 py-4 space-y-4 ${
            isOpen ? "block" : "hidden"
          }`}
        >
          <Link href="#" className="block dark:text-white">
            Home
          </Link>
          <Link href="#" className="block dark:text-white">
            Listing
          </Link>
          <Link href="#" className="block dark:text-white">
            About
          </Link>
          <Link href="#" className="block dark:text-white">
            Contact
          </Link>
        </div>
      </header>

      {/* BACK TO TOP BUTTON */}
      {isFixed && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 bg-blue-600 text-white px-4 py-2 rounded shadow-lg"
        >
          ↑ Top
        </button>
      )}
    </>
  );
}