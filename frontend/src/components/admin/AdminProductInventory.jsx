import React from 'react';

// ডান পাশে সব প্রোডাক্টের লিস্ট, Edit এবং Remove বাটন দেখানোর কম্পোনেন্ট
export default function AdminProductInventory({ products, onEdit, onDelete }) {
  return (
    <div className="lg:col-span-7 bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
      <h3 className="text-sm font-extrabold text-gray-900 border-b pb-2 mb-4">
        Active Store Inventory ({products.length})
      </h3>

      <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
        {products.map((item) => {
          const itemId = item._id || item.id;
          return (
            <div key={itemId} className="flex items-center justify-between gap-3 p-3 bg-gray-50 border border-gray-200 rounded-xl">
              {/* প্রোডাক্টের ছবি বা ব্যাজ ও টাইটেল */}
              <div className="flex items-center gap-3 min-w-0">
                {item.images?.[0] ? (
                  <img src={item.images[0]} alt="" className="w-11 h-11 rounded-lg object-cover border shrink-0" />
                ) : (
                  <div className="w-11 h-11 rounded-lg bg-indigo-600 text-white font-black text-[10px] flex items-center justify-center shrink-0">
                    {item.category.slice(0, 4).toUpperCase()}
                  </div>
                )}
                <div className="truncate">
                  <span className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded mr-1.5">
                    {item.category}
                  </span>
                  <span className="font-bold text-gray-900">{item.title}</span>
                  <div className="text-darazOrange font-extrabold mt-0.5">${Number(item.price).toFixed(2)} USD</div>
                </div>
              </div>

              {/* Edit এবং Remove বাটন */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onEdit(item)}
                  className="bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(itemId)}
                  className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
