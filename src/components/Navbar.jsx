"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b  bg-gray-800 backdrop-blur-md text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="flex h-16 items-center justify-between">
          {/* Left Side - Logo */}
          <div className="flex items-center gap-3">
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>

            <Link href="/" className="text-2xl font-bold">
              HireLoop
            </Link>
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/jobs"
              className="text-sm font-medium text-gray-300 hover:text-white transition"
            >
              Browse Jobs
            </Link>

            <Link
              href="/company"
              className="text-sm font-medium text-gray-300 hover:text-white transition"
            >
              Company
            </Link>

            <Link
              href="/pricing"
              className="text-sm font-medium text-gray-300 hover:text-white transition"
            >
              Pricing
            </Link>

            {/* Vertical Divider */}
            <div className="h-6 w-px bg-gray-500" />

            <Link
              href="/signin"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Sign In
            </Link>

            <Link
              href="/signup"
              className="rounded-md bg-blue-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Get Started
            </Link>
          </div>
        </header>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-gray-200 md:hidden">
          <div className="space-y-1 px-4 py-4">
            <Link
              href="/jobs"
              className="block py-3"
              onClick={() => setIsMenuOpen(false)}
            >
              Browse Jobs
            </Link>

            <Link
              href="/company"
              className="block py-3"
              onClick={() => setIsMenuOpen(false)}
            >
              Company
            </Link>

            <Link
              href="/pricing"
              className="block py-3"
              onClick={() => setIsMenuOpen(false)}
            >
              Pricing
            </Link>

            <div className="mt-4 border-t pt-4">
              <Link
                href="/signin"
                className="block py-3 font-medium text-blue-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign In
              </Link>

              <Link
                href="/signup"
                className="mt-2 block rounded-md bg-blue-600 px-4 py-3 text-center font-medium text-white"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}