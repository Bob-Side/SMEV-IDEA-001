"use client";

import { useEffect, useState } from "react";

const LotusSVG = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 40 40"
    className="w-8 h-8 inline-block"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M20 34 C20 34 8 26 8 16 C8 10 14 6 20 10 C26 6 32 10 32 16 C32 26 20 34 20 34Z"
      fill="#B8860B"
      opacity="0.9"
    />
    <path
      d="M20 34 C20 34 10 22 12 14 C14 8 20 10 20 10 C20 10 26 8 28 14 C30 22 20 34 20 34Z"
      fill="#B8860B"
    />
    <path
      d="M20 34 C20 34 14 24 16 16 C17.5 11 20 10 20 10 C20 10 22.5 11 24 16 C26 24 20 34 20 34Z"
      fill="#F5F0E8"
    />
    <ellipse cx="20" cy="10" rx="2" ry="3" fill="#B8860B" />
  </svg>
);

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-white shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2 font-semibold text-lg">
          <LotusSVG />
          <span
            className="text-xl font-semibold"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Sun Massage
          </span>
        </a>
        <div className="flex items-center gap-6 text-sm font-medium">
          <a href="#massagen" className="hover:text-gold transition-colors">
            Massagen
          </a>
          <a href="#preise" className="hover:text-gold transition-colors">
            Preise
          </a>
          <a href="#ueber-uns" className="hover:text-gold transition-colors">
            Über uns
          </a>
        </div>
      </nav>
    </header>
  );
}
