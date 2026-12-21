import React, { useState } from 'react';
import { uploadToCloudinary } from '../../utils/uploadImage';

// অ্যাডমিন প্যানেল থেকে ৪টি আলাদা প্রিভিউ ছবিসহ (Main, KYC, Bank/Card, Security) প্রোডাক্ট যোগ ও এডিট ফর্ম
export default function AdminProductForm({ products, onAddProduct, onUpdateProduct, onDeleteProduct }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('PayPal');
  const [price, setPrice] = useState('');
  const [oldPrice, setOldPrice] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState(['', '', '', '']);
  const [uploadingIdx, setUploadingIdx] = useState(-1);
  const [editingId, setEditingId] = useState(null);

  const slotLabels = ['1. Main Cover', '2. KYC Proof', '3. Bank / Card', '4. Security Pack'];

  // নির্দিষ্ট স্লটে (০, ১, ২, ৩) Cloudinary ছবি আপলোড
  const handleSlotUpload = async (e, slotIndex) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingIdx(slotIndex);
    try {
      const url = await uploadToCloudinary(file);
      setImages((prev) => {
        const next = [...prev];
        next[slotIndex] = url;
        return next;
      });
    } catch (err) {
      alert(err.message);
    } finally {
      setUploadingIdx(-1);
    }
  };

  const resetForm = () => {
    setTitle('');
    setPrice('');
    setOldPrice('');
    setDescription('');
    setImages(['', '', '', '']);
    setEditingId(null);
  };

  const handleEditClick = (prod) => {
    setEditingId(prod.id);
    setTitle(prod.title);
    setCategory(prod.category);
    setPrice(prod.price);
    setOldPrice(prod.oldPrice);
    setDescription(prod.description || '');
    const existing = prod.images || [];
    setImages([existing[0] || '', existing[1] || '', existing[2] || '', existing[3] || '']);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !price) return;

    const cleanImages = images.filter((url) => url && url.trim() !== '');
    const payload = {
      category,
      title,
      price: Number(price),
      oldPrice: Number(oldPrice) || Number(price) + 25,
      description,
      images: cleanImages,
      badgeText: category.toUpperCase(),
      badgeColor: 'bg-indigo-600'
    };

    if (editingId) {
      await onUpdateProduct(editingId, payload);
    } else {
      await onAddProduct({
        id: 'prod-' + Date.now(),
        rating: 4.9,
        reviews: 35,
        delivery: 'Instant (5–15 Mins)',
        warranty: '14-Day Full Replacement',
        ...payload
      });
    }
    resetForm();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* বাম পাশে: প্রোডাক্ট ও ৪টি প্রিভিউ ছবি আপলোড ফর্ম */}
      <form onSubmit={handleSubmit} className="lg:col-span-5 bg-white p-5 rounded-xl border border-gray-200 shadow-xs space-y-3 text-xs h-fit">
        <div className="flex justify-between items-center border-b pb-2">
          <h3 className="text-sm font-extrabold text-gray-900">
            {editingId ? '✏️ Edit Verified Service' : '+ Add New Verified Service'}
          </h3>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-red-500 font-bold cursor-pointer">
              Cancel
            </button>
          )}
        </div>

        <div>
          <label className="block font-bold text-gray-700 mb-1">Category *</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white">
            <option value="PayPal">PayPal</option>
            <option value="Venmo">Venmo</option>
            <option value="CashApp">Cash App</option>
            <option value="Chime">Chime Bank</option>
            <option value="Wise">Wise</option>
            <option value="WeChat">WeChat</option>
            <option value="Crypto">Crypto Exchange</option>
            <option value="Social">Social / Ads</option>
          </select>
        </div>

        <div>
          <label className="block font-bold text-gray-700 mb-1">Service Title *</label>
          <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Verified USA Business PayPal" className="w-full border border-gray-300 rounded-lg px-3 py-2" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block font-bold text-gray-700 mb-1">Offer Price ($) *</label>
            <input type="number" required value={price} onChange={(e) => setPrice(e.target.value)} placeholder="65" className="w-full border border-gray-300 rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block font-bold text-gray-700 mb-1">Old Price ($)</label>
            <input type="number" value={oldPrice} onChange={(e) => setOldPrice(e.target.value)} placeholder="95" className="w-full border border-gray-300 rounded-lg px-3 py-2" />
          </div>
        </div>

        <div>
          <label className="block font-bold text-gray-700 mb-1">Service Description</label>
          <textarea rows="2" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Full login credentials, recovery email & clean IP setup..." className="w-full border border-gray-300 rounded-lg p-2"></textarea>
        </div>

        {/* ৪টি আলাদা প্রিভিউ ছবি আপলোড স্লট */}
        <div>
          <label className="block font-bold text-gray-700 mb-1.5">Product Details Gallery (Upload up to 4 Photos)</label>
          <div className="grid grid-cols-2 gap-2">
            {slotLabels.map((label, idx) => (
              <div key={idx} className="border border-dashed border-gray-300 rounded-lg p-2 bg-gray-50 flex flex-col justify-between">
                <span className="text-[10px] font-bold text-gray-600 mb-1">{label}</span>
                {images[idx] ? (
                  <div className="relative h-16 rounded overflow-hidden border bg-white">
                    <img src={images[idx]} alt={label} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setImages((prev) => prev.map((u, i) => (i === idx ? '' : u)))}
                      className="absolute top-0.5 right-0.5 bg-red-600 text-white w-4 h-4 rounded-full text-[9px] font-bold cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <label className="h-16 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-indigo-50 rounded text-[10px] text-indigo-600 font-bold">
                    {uploadingIdx === idx ? 'Uploading...' : '+ Upload Photo'}
                    <input type="file" accept="image/*" onChange={(e) => handleSlotUpload(e, idx)} className="hidden" />
                  </label>
                )}
              </div>
            ))}
          </div>
        </div>

        <button type="submit" disabled={uploadingIdx !== -1} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg cursor-pointer">
          {editingId ? 'Save Changes ✓' : 'Publish to Storefront ➔'}
        </button>
      </form>

      {/* ডান পাশে: বর্তমান প্রোডাক্ট লিস্ট */}
      <div className="lg:col-span-7 bg-white p-5 rounded-xl border border-gray-200 shadow-xs">
        <h3 className="text-sm font-extrabold text-gray-900 border-b pb-2 mb-4">Active Services ({products.length})</h3>
        <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
          {products.map((p) => (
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
                  <span className="font-bold text-indigo-600 uppercase text-[10px]">{p.category} • {p.images?.length || 0} Photos</span>
                  <div className="font-bold text-gray-800 truncate">{p.title}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-2">
                <span className="font-black text-darazOrange">${Number(p.price)}</span>
                <button onClick={() => handleEditClick(p)} className="bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white px-2.5 py-1 rounded font-bold cursor-pointer">
                  Edit
                </button>
                <button onClick={() => onDeleteProduct(p.id)} className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-2.5 py-1 rounded font-bold cursor-pointer">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
