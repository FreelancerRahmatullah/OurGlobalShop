import React, { useState } from "react";
import ProductGallery from "../components/product/ProductGallery";
import ProductPurchaseBox from "../components/product/ProductPurchaseBox";
import ProductDetailsTabs from "../components/product/ProductDetailsTabs";
import ProductSeoSchema from "../components/product/ProductSeoSchema";
import { useStore } from "../context/StoreContext";

// Google Rich Snippet Schema, Direct Link ও কম্প্যাক্ট Product Details Page
export default function ProductDetailsPage({
  product,
  relatedProducts = [],
  onBack,
  onAddToCart,
  onProceedCheckout,
  onSelectRelated,
}) {
  const { formatPrice, notify } = useStore();
  const [copiedLink, setCopiedLink] = useState(false);

  if (!product) return null;

  const handleCopyProductLink = () => {
    const shareUrl = `${window.location.origin}/?product=${product.id}#details`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    notify("Direct service link copied! Ready to share.", "success");
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 my-4 animate-fade-up">
      <ProductSeoSchema product={product} />

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500 mb-3">
        <div className="flex items-center gap-1.5 truncate">
          <button onClick={onBack} className="hover:text-indigo-600 font-semibold cursor-pointer">Home</button>
          <span>/</span>
          <span className="hover:text-indigo-600 font-semibold">{product.category}</span>
          <span>/</span>
          <span className="text-gray-900 font-bold truncate">{product.title}</span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCopyProductLink}
            className="bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white font-bold px-2.5 py-1 rounded-md transition-colors cursor-pointer"
          >
            {copiedLink ? "✓ Link Copied!" : "🔗 Share Service Link"}
          </button>
          <button onClick={onBack} className="text-indigo-600 hover:underline font-bold cursor-pointer">
            ← Back to Store
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <ProductGallery product={product} />
        <ProductPurchaseBox product={product} onAddToCart={onAddToCart} onProceedCheckout={onProceedCheckout} />
      </div>

      <ProductDetailsTabs product={product} />

      {relatedProducts.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-extrabold text-gray-900 mb-3">Related Business Solutions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {relatedProducts.slice(0, 3).map((rel) => (
              <div key={rel.id} onClick={() => onSelectRelated && onSelectRelated(rel)} className="bg-white p-3.5 rounded-xl border border-gray-200 hover:border-indigo-600 hover:shadow-sm cursor-pointer transition-all flex justify-between items-center group">
                <div className="min-w-0 pr-2">
                  <span className="text-[10px] font-extrabold uppercase text-indigo-600">{rel.category}</span>
                  <h4 className="text-xs font-bold text-gray-900 group-hover:text-indigo-600 truncate mt-0.5">{rel.title}</h4>
                  <span className="text-sm font-black text-gray-900 mt-0.5 block">{formatPrice(rel.price)}</span>
                </div>
                <span className="text-xs font-bold text-indigo-600 shrink-0">View ➔</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
