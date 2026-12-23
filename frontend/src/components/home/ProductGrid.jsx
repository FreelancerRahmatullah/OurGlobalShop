import React, { useState } from 'react';
import ProductCard from './ProductCard';
import CompareModal from './CompareModal';
import { useStore } from '../../context/StoreContext';

export default function ProductGrid({
  products = [],
  selectedCategory = 'All',
  wishlist = [],
  onToggleWishlist,
  onSelectProduct,
  onQuickAddCart
}) {
  const { setCheckoutProduct, notify } = useStore();
  const [showAll, setShowAll] = useState(false);
  const [sortBy, setSortBy] = useState('default');
  const [onlyWishlist, setOnlyWishlist] = useState(false);
  const [compareIds, setCompareIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) {
        notify('Maximum 3 solutions can be compared at once.', 'warning');
        return prev;
      }
      return [...prev, id];
    });
  };

  let filtered = products.filter((item) => {
    if (onlyWishlist && !wishlist.includes(item.id)) return false;
    if (selectedCategory === 'All') return true;
    return (
      item.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      item.title.toLowerCase().includes(selectedCategory.toLowerCase())
    );
  });

  if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => Number(a.price) - Number(b.price));
  else if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => Number(b.price) - Number(a.price));
  else if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => Number(b.rating) - Number(a.rating));

  const visible = selectedCategory === 'All' && !onlyWishlist && !showAll ? filtered.slice(0, 6) : filtered;
  const compareItems = products.filter((p) => compareIds.includes(p.id));

  return (
    <section id="catalog" className="w-full">
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-2xs mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-black text-darazBlue flex items-center gap-2">
            ⚡ Featured Business Solutions
            <span className="text-[10px] bg-darazOrange text-white px-2 py-0.5 rounded uppercase">Available</span>
          </h2>
          <span className="text-[11px] text-gray-400 font-medium">
            Click any card to view details, or select 2–3 cards below to compare side-by-side
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setOnlyWishlist(!onlyWishlist)}
            className={`px-3 py-2 rounded-xl font-bold border transition-colors cursor-pointer flex items-center gap-1.5 ${
              onlyWishlist ? 'bg-rose-50 border-rose-300 text-rose-600' : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span>{onlyWishlist ? '❤️' : '🤍'}</span>
            <span>Saved ({wishlist.length})</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort services"
            className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 font-bold text-gray-700 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated (5★)</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl p-10 text-center border border-gray-200">
          <p className="text-sm font-bold text-gray-700">
            {onlyWishlist ? 'Your wishlist is empty. Click ❤️ on any card to save it!' : `No solutions found for "${selectedCategory}".`}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visible.map((item, idx) => {
              const isAdded = compareIds.includes(item.id);
              return (
                <div key={item.id} className="flex flex-col">
                  <ProductCard
                    item={item}
                    index={idx}
                    isWishlisted={wishlist.includes(item.id)}
                    onToggleWishlist={onToggleWishlist}
                    onSelectProduct={onSelectProduct}
                    onQuickAddCart={onQuickAddCart}
                  />
                  <button
                    type="button"
                    onClick={() => toggleCompare(item.id)}
                    className={`mt-1.5 py-1.5 rounded-xl text-[11px] font-bold border transition-colors cursor-pointer ${
                      isAdded
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-400 hover:text-indigo-600'
                    }`}
                  >
                    {isAdded ? '✓ Added to Compare' : '+ Add to Compare'}
                  </button>
                </div>
              );
            })}
          </div>

          {selectedCategory === 'All' && !onlyWishlist && filtered.length > 6 && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAll(!showAll)}
                className="btn-shine bg-darazOrange hover:bg-orange-600 text-white font-extrabold text-xs sm:text-sm px-8 py-3.5 rounded-full shadow-lg cursor-pointer"
              >
                {showAll ? '↑ Show Less Solutions' : `View All Solutions (+${filtered.length - 6} More) ➔`}
              </button>
            </div>
          )}
        </>
      )}


      {/* নিচে ভাসমান Compare Bar (কমপক্ষে ২টি সিলেক্ট করলে Compare Now বাটন সক্রিয় হবে) */}
      {compareItems.length > 0 && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-40 bg-darazBlue text-white px-4 py-2.5 rounded-2xl shadow-2xl border border-white/15 flex items-center gap-3 text-xs animate-fade-up">
          <span className="font-bold whitespace-nowrap">
            ⇄ Compare ({compareItems.length}/3): <strong className="text-amber-300">{compareItems.map((i) => i.category).join(', ')}</strong>
          </span>
          {compareItems.length >= 2 ? (
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="bg-darazOrange hover:bg-orange-600 text-white font-extrabold px-3.5 py-1.5 rounded-lg cursor-pointer whitespace-nowrap"
            >
              Compare Now ➔
            </button>
          ) : (
            <span className="text-[11px] text-gray-300 italic whitespace-nowrap">
              Select 1 more to compare
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              setCompareIds([]);
              setCompareOpen(false);
            }}
            className="text-gray-400 hover:text-white font-bold cursor-pointer px-1"
            title="Clear Compare"
          >
            ✕
          </button>
        </div>
      )}

      <CompareModal
        isOpen={compareOpen}
        items={compareItems}
        onClose={() => setCompareOpen(false)}
        onRemove={(id) => {
          const next = compareIds.filter((x) => x !== id);
          setCompareIds(next);
          if (next.length < 2) setCompareOpen(false);
        }}
        onBuy={(prod) => setCheckoutProduct(prod)}
      />
    </section>
  );
}
