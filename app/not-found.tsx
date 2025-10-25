"use client";

import type { Metadata } from "next";
import Link from "next/link";
import { Home, Compass } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { useEffect } from "react";

export default function NotFound() {
  useEffect(() => {
    // Set a flag for LayoutWrapper to detect
    document.body.setAttribute('data-not-found', 'true');
    return () => {
      document.body.removeAttribute('data-not-found');
    };
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-32 bg-gray-50">
        <div className="max-w-2xl w-full text-center">
          {/* 404 Illustration */}
          <div className="mb-12">
            <div className="inline-block relative">
              <div className="text-[120px] md:text-[180px] font-bold leading-none select-none bg-gradient-to-br from-purple-600 to-blue-600 bg-clip-text text-transparent">
                404
              </div>
              <div className="absolute -top-4 -right-4 md:-top-6 md:-right-6">
                <div className="rounded-full p-3 md:p-4 bg-purple-100">
                  <Compass className="w-8 h-8 md:w-12 md:h-12 text-purple-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Message */}
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 font-display">
            Page Not Found
          </h1>
          <p className="text-lg md:text-xl mb-10 text-gray-600">
            It seems like you&apos;re lost.<br />
            Don&apos;t worry, let&apos;s get you back on track.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link
              href="/"
              className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-xl transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg group"
            >
              <Home className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
              Back to Home
            </Link>

            <Link
              href="/how-it-works"
              className="inline-flex items-center px-8 py-4 text-lg font-semibold text-purple-600 bg-white border-2 border-purple-600 hover:bg-purple-50 rounded-xl transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg group"
            >
              <Compass className="mr-2 w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
              Learn More
            </Link>
          </div>

          {/* Additional Help */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="mb-4 text-gray-600">
              Looking for something specific?
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/how-it-works"
                className="text-sm hover:underline transition-colors text-purple-600"
              >
                How It Works
              </Link>
              <span className="text-gray-300">•</span>
              <Link
                href="/contact"
                className="text-sm hover:underline transition-colors text-purple-600"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </main>
  );
}
