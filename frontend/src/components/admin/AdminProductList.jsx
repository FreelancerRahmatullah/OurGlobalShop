import React from 'react';

// অ্যাডমিন প্যানেলের ডান পাশের অ্যাক্টিভ সার্ভিস ও স্টক লিস্ট
export default function AdminProductList({ products, onEditClick, onDeleteProduct }) {
  return (
    <div className="lg:col-span-7 bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
      <h3 className="text-sm font-extrabold text-gray-900 border-b pb-2 mb-4">
        Active Services & Stock ({products.length})
      </h3>
      <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
        {products.map((p) => {
          const vaultCount = Array.isArray(p.autoStockPool) ? p.autoStockPool.length : 0;
          const displayStock = vaultCount > 0 ? vaultCount : p.stock ?? 10;

          return (
            <div key={p.id} className="flex items-center justify-between p-3 bg-gray-50 border rounded-lg text-xs">
              <div className="flex items-center gap-3 min-w-0">
                {p.images?.[0] ? (
                  <img src={p.images[0]} alt={p.title} className="w-10 h-10 rounded-lg object-cover shrink-0 border" />
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-700 font-black text-[10px] flex items-center justify-center shrink-0">
                    {p.category.slice(0, 3).toUpperCase()}
                  </div>
                )}
                <div className="truncate">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-bold text-indigo-600 uppercase text-[10px]">{p.category}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {vaultCount > 0 ? `⚡ Auto-Vault: ${vaultCount}` : `Stock: ${displayStock}`}
                    </span>
                  </div>
                  <div className="font-bold text-gray-800 truncate mt-0.5">{p.title}</div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 ml-2">
                <span className="font-black text-darazOrange">${Number(p.price)}</span>
                <button
                  onClick={() => onEditClick(p)}
                  className="bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white px-2.5 py-1 rounded font-bold cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDeleteProduct(p.id)}
                  className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-2.5 py-1 rounded font-bold cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

