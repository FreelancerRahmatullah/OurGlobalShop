import React, { useState } from 'react';
import ProductCard from './ProductCard';

// Price Sort ড্রপডাউন এবং Saved Wishlist (❤️) ফিল্টার বারসহ প্রোডাক্ট গ্রিড
export default function ProductGrid({
  products = [],
  selectedCategory = 'All',
  wishlist = [],
  onToggleWishlist,
  onSelectProduct,
  onQuickAddCart
}) {
  const [showAll, setShowAll] = useState(false);
  const [sortBy, setSortBy] = useState('default');
  const [onlyWishlist, setOnlyWishlist] = useState(false);

  // ১. ক্যাটাগরি এবং Wishlist ফিল্টার
  let filtered = products.filter((item) => {
    if (onlyWishlist && !wishlist.includes(item.id)) return false;
    if (selectedCategory === 'All') return true;
    return (
      item.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      item.title.toLowerCase().includes(selectedCategory.toLowerCase())
    );
  });

  // ২. দাম ও রেটিং অনুযায়ী সর্টিং
  if (sortBy === 'price-asc') {
    filtered = [...filtered].sort((a, b) => Number(a.price) - Number(b.price));
  } else if (sortBy === 'price-desc') {
    filtered = [...filtered].sort((a, b) => Number(b.price) - Number(a.price));
  } else if (sortBy === 'rating') {
    filtered = [...filtered].sort((a, b) => Number(b.rating) - Number(a.rating));
  }

  const visible = selectedCategory === 'All' && !onlyWishlist && !showAll ? filtered.slice(0, 6) : filtered;

  return (
    <section id="catalog" className="w-full">
      {/* হেডার ও Sort / Wishlist ফিল্টার বার */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs mb-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-black text-darazBlue flex items-center gap-2">
            ⚡ Featured Verified Accounts
            <span className="text-[10px] bg-darazOrange text-white px-2 py-0.5 rounded uppercase">In Stock</span>
          </h2>
          <span className="text-[11px] text-gray-400 font-medium">
            Showing {visible.length} of {filtered.length} verified services
          </span>
        </div>

        {/* ডানপাশে Saved Wishlist ও Sort ড্রপডাউন */}
        <div className="flex flex-wrap items-center gap-2 text-xs w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setOnlyWishlist(!onlyWishlist)}
            className={`px-3 py-2 rounded-xl font-bold border transition-colors cursor-pointer flex items-center gap-1.5 ${
              onlyWishlist
                ? 'bg-rose-50 border-rose-300 text-rose-600'
                : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span>{onlyWishlist ? '❤️' : '🤍'}</span>
            <span>Saved ({wishlist.length})</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 font-bold text-gray-700 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated (5★)</option>
          </select>
        </div>
      </div>

      {/* প্রোডাক্ট গ্রিড */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl p-10 text-center border border-gray-200">
          <p className="text-sm font-bold text-gray-700">
            {onlyWishlist ? 'Your wishlist is empty. Click ❤️ on any card to save it!' : `No accounts found for "${selectedCategory}".`}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visible.map((item, idx) => (
              <ProductCard
                key={item.id}
                item={item}
                index={idx}
                isWishlisted={wishlist.includes(item.id)}
                onToggleWishlist={onToggleWishlist}
                onSelectProduct={onSelectProduct}
                onQuickAddCart={onQuickAddCart}
              />
            ))}
          </div>

          {selectedCategory === 'All' && !onlyWishlist && filtered.length > 6 && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAll(!showAll)}
                className="btn-shine bg-darazOrange hover:bg-orange-600 text-white font-extrabold text-xs sm:text-sm px-8 py-3.5 rounded-full shadow-lg cursor-pointer"
              >
                {showAll ? '↑ Show Less Accounts' : `View All Products (+${filtered.length - 6} More) ➔`}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
