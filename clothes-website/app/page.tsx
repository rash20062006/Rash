import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/products';

export default function Home() {
  const featuredProducts = products.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Elevate Your Style
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Discover premium clothing and accessories crafted for the modern lifestyle
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/shop?category=all"
                className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Shop Now
              </Link>
              <Link
                href="/shop?category=women"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors"
              >
                Women&apos;s Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/shop?category=men" className="group relative overflow-hidden rounded-lg shadow-lg h-64">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700 group-hover:scale-105 transition-transform duration-300"></div>
            <div className="relative h-full flex items-center justify-center">
              <h3 className="text-3xl font-bold text-white">Men&apos;s</h3>
            </div>
          </Link>
          <Link href="/shop?category=women" className="group relative overflow-hidden rounded-lg shadow-lg h-64">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-rose-700 group-hover:scale-105 transition-transform duration-300"></div>
            <div className="relative h-full flex items-center justify-center">
              <h3 className="text-3xl font-bold text-white">Women&apos;s</h3>
            </div>
          </Link>
          <Link href="/shop?category=accessories" className="group relative overflow-hidden rounded-lg shadow-lg h-64">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-indigo-700 group-hover:scale-105 transition-transform duration-300"></div>
            <div className="relative h-full flex items-center justify-center">
              <h3 className="text-3xl font-bold text-white">Accessories</h3>
            </div>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
          <Link href="/shop?category=all" className="text-gray-600 hover:text-gray-900 font-semibold">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Stay Updated</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for exclusive offers, style tips, and new arrivals
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
            <button className="bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
