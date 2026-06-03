import Link from "next/link";
import {
  LogoFacebook,
  LogoLinkedin,
  LogoGithub,
} from "@gravity-ui/icons";

export default function Footer() {
  return (
    <footer className=" text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          {/* Left Side */}
          <div className="max-w-md">
            <Link href="/" className="text-3xl font-bold">
              HireLoop
            </Link>

            <p className="mt-4 text-gray-400 leading-relaxed">
             The AI-native career platform. Built for people who take their work seriously.
            </p>
          </div>

          {/* Right Side */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
            {/* Product */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-blue-400">
                Product
              </h3>

              <ul className="space-y-3">
                <li>
                  <Link
                    href="/jobs"
                    className="text-gray-400 transition hover:text-white"
                  >
                    Job Discovery
                  </Link>
                </li>

                <li>
                  <Link
                    href="/worker-ai"
                    className="text-gray-400 transition hover:text-white"
                  >
                    Worker AI
                  </Link>
                </li>

                <li>
                  <Link
                    href="/companies"
                    className="text-gray-400 transition hover:text-white"
                  >
                    Companies
                  </Link>
                </li>

                <li>
                  <Link
                    href="/salary-data"
                    className="text-gray-400 transition hover:text-white"
                  >
                    Salary Data
                  </Link>
                </li>
              </ul>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-blue-400">
                Navigation
              </h3>

              <ul className="space-y-3">
                <li>
                  <Link
                    href="/help-center"
                    className="text-gray-400 transition hover:text-white"
                  >
                    Help Center
                  </Link>
                </li>

                <li>
                  <Link
                    href="/career-library"
                    className="text-gray-400 transition hover:text-white"
                  >
                    Career Library
                  </Link>
                </li>

                <li>
                  <Link
                    href="/contact"
                    className="text-gray-400 transition hover:text-white"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-blue-400">
                Resources
              </h3>

              <ul className="space-y-3">
                <li>
                  <Link
                    href="/brand-guidelines"
                    className="text-gray-400 transition hover:text-white"
                  >
                    Brand Guidelines
                  </Link>
                </li>

                <li>
                  <Link
                    href="/newsroom"
                    className="text-gray-400 transition hover:text-white"
                  >
                    Newsroom
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t border-gray-700 pt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <Link
                href="#"
                className="text-gray-400 transition hover:text-white"
              >
                <LogoFacebook className="h-5 w-5" />
              </Link>

              <Link
                href="#"
                className="text-gray-400 transition hover:text-white"
              >
                <LogoGithub className="h-5 w-5" />
              </Link>

              <Link
                href="#"
                className="text-gray-400 transition hover:text-white"
              >
                <LogoLinkedin className="h-5 w-5" />
              </Link>
            </div>

            {/* Copyright */}
            <p className="text-sm text-gray-500">
              Copyright 2024-Programming Hero     Terms & Policy - Privacy Guideline
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}