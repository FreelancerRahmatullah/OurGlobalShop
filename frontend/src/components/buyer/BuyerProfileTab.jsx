import React, { useState } from 'react';
import { api } from '../../api';
import { uploadToCloudinary } from '../../utils/uploadImage';
import UserAvatar from '../common/UserAvatar';

// বায়ারের প্রোফাইল ছবি (Cloudinary) এবং তথ্য আপডেট করার ট্যাব
export default function BuyerProfileTab({ user, onUserUpdated }) {
  const [name, setName] = useState(user.name || '');
  const [avatar, setAvatar] = useState(user.avatar || '');
  const [country, setCountry] = useState(user.country || 'United States');
  const [contactHandle, setContactHandle] = useState(user.contactHandle || '');
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [saving, setSaving] = useState(false);

  // প্রোফাইল ছবি আপলোড হ্যান্ডলার
  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file);
      setAvatar(url);
    } catch (err) {
      alert(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg('');
    try {
      const data = await api.updateProfile({ name, avatar, country, contactHandle, preferredPayment: user.preferredPayment, cryptoWallet: user.cryptoWallet });
      if (data.user) {
        localStorage.setItem('ogs_user', JSON.stringify(data.user));
        if (onUserUpdated) onUserUpdated(data.user);
        setStatusMsg('✓ Profile & photo saved successfully!');
      }
    } catch {
      setStatusMsg('Server connection error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="bg-white rounded-xl border border-gray-200 shadow-xs p-6 text-xs space-y-4">
      <div className="border-b pb-3 flex items-center justify-between">
        <div>
          <h3 className="text-base font-extrabold text-gray-900">Profile Information</h3>
          <p className="text-gray-400 text-[11px]">Upload your profile photo and update account details</p>
        </div>
      </div>

      {statusMsg && <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-lg font-bold">{statusMsg}</div>}

      {/* প্রোফাইল ছবি আপলোড সেকশন */}
      <div className="flex items-center gap-4 p-3.5 bg-gray-50 rounded-xl border border-gray-200">
        <UserAvatar user={{ ...user, avatar }} sizeClass="w-16 h-16" />
        <div>
          <label className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2 rounded-lg cursor-pointer">
            {uploading ? 'Uploading...' : '📷 Upload Profile Photo'}
            <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
          </label>
          <p className="text-[11px] text-gray-400 mt-1">JPG, PNG or WEBP • Stored securely on Cloud CDN</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-bold text-gray-700 mb-1">Full Name *</label>
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5" />
        </div>
        <div>
          <label className="block font-bold text-gray-700 mb-1">Verified Email</label>
          <input type="email" disabled value={user.email} className="w-full border border-gray-200 bg-gray-100 text-gray-500 rounded-lg px-3 py-2.5" />
        </div>
        <div>
          <label className="block font-bold text-gray-700 mb-1">Country / Billing Region</label>
          <select value={country} onChange={(e) => setCountry(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 bg-white">
            <option value="United States">🇺🇸 United States (USA)</option>
            <option value="United Kingdom">🇬🇧 United Kingdom (UK)</option>
            <option value="Canada">🇨🇦 Canada</option>
            <option value="European Union">🇪🇺 European Union (EU)</option>
            <option value="Global / Other">🌍 Global / Other</option>
          </select>
        </div>
        <div>
          <label className="block font-bold text-gray-700 mb-1">WhatsApp / Telegram Handle</label>
          <input type="text" value={contactHandle} onChange={(e) => setContactHandle(e.target.value)} placeholder="@username or +1234567890" className="w-full border border-gray-300 rounded-lg px-3 py-2.5" />
        </div>
      </div>

      <button type="submit" disabled={saving || uploading} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2.5 rounded-lg cursor-pointer">
        {saving ? 'Saving...' : 'Save Profile Changes'}
      </button>
    </form>
  );
}
