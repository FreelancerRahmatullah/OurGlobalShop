import React, { useState } from 'react';
import { uploadToCloudinary } from '../../utils/uploadImage';

// Cloudinary ক্লাউডে ছবি আপলোড এবং থাম্বনেইল প্রিভিউ দেখানোর ছোট কম্পোনেন্ট
export default function AdminImageUploader({ images, setImages }) {
  const [uploading, setUploading] = useState(false);

  // একাধিক ছবি সিলেক্ট করলে Cloudinary-তে আপলোড হবে
  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploading(true);
    try {
      const urls = [];
      for (const file of files) {
        const uploadedUrl = await uploadToCloudinary(file);
        urls.push(uploadedUrl);
      }
      setImages((prev) => [...prev, ...urls]);
    } catch (err) {
      alert(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-gray-50 p-3 rounded-lg border border-dashed border-gray-300">
      <label className="block font-bold text-gray-700 mb-1">
        Upload Product Images (Cloudinary CDN)
      </label>
      <input type="file" multiple accept="image/*" onChange={handleFileChange} className="w-full text-[11px]" />
      {uploading && <p className="text-indigo-600 font-bold mt-1">Uploading to Cloudinary...</p>}

      {/* আপলোড হওয়া ছবির প্রিভিউ ও রিমুভ বাটন */}
      {images.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {images.map((url, idx) => (
            <div key={idx} className="relative w-12 h-12 rounded border overflow-hidden group">
              <img src={url} alt="preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setImages(images.filter((_, i) => i !== idx))}
                className="absolute inset-0 bg-black/60 text-white font-bold opacity-0 group-hover:opacity-100 cursor-pointer"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
