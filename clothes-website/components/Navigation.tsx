'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-gray-900">
            LUXE
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-gray-900 transition-colors">
              Home
            </Link>
            <Link href="/shop?category=all" className="text-gray-700 hover:text-gray-900 transition-colors">
              Shop All
            </Link>
            <Link href="/shop?category=men" className="text-gray-700 hover:text-gray-900 transition-colors">
              Men
            </Link>
            <Link href="/shop?category=women" className="text-gray-700 hover:text-gray-900 transition-colors">
              Women
            </Link>
            <Link href="/shop?category=accessories" className="text-gray-700 hover:text-gray-900 transition-colors">
              Accessories
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/cart" className="text-gray-700 hover:text-gray-900 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700 hover:text-gray-900"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link href="/" className="block py-2 text-gray-700 hover:text-gray-900">
              Home
            </Link>
            <Link href="/shop?category=all" className="block py-2 text-gray-700 hover:text-gray-900">
              Shop All
            </Link>
            <Link href="/shop?category=men" className="block py-2 text-gray-700 hover:text-gray-900">
              Men
            </Link>
            <Link href="/shop?category=women" className="block py-2 text-gray-700 hover:text-gray-900">
              Women
            </Link>
            <Link href="/shop?category=accessories" className="block py-2 text-gray-700 hover:text-gray-900">
              Accessories
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
