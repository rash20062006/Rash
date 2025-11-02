'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import ProductCard from '@/components/ProductCard';
import { getProductsByCategory } from '@/lib/products';

function ShopContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get('category') || 'all';
  const products = getProductsByCategory(category);

  const categoryTitles: { [key: string]: string } = {
    all: 'All Products',
    men: "Men's Collection",
    women: "Women's Collection",
    accessories: 'Accessories',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {categoryTitles[category] || 'Shop'}
        </h1>
        <p className="text-gray-600">
          Showing {products.length} {products.length === 1 ? 'product' : 'products'}
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-4 mb-8">
        <a
          href="/shop?category=all"
          className={`px-6 py-2 rounded-full font-semibold transition-colors ${
            category === 'all'
              ? 'bg-gray-900 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          All
        </a>
        <a
          href="/shop?category=men"
          className={`px-6 py-2 rounded-full font-semibold transition-colors ${
            category === 'men'
              ? 'bg-gray-900 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Men
        </a>
        <a
          href="/shop?category=women"
          className={`px-6 py-2 rounded-full font-semibold transition-colors ${
            category === 'women'
              ? 'bg-gray-900 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Women
        </a>
        <a
          href="/shop?category=accessories"
          className={`px-6 py-2 rounded-full font-semibold transition-colors ${
            category === 'accessories'
              ? 'bg-gray-900 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Accessories
        </a>
      </div>

      {/* Products Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products found in this category.</p>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}
