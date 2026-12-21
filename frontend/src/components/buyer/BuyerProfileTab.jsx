import React, { useState } from 'react';
import { api } from '../../api';
import { uploadToCloudinary } from '../../utils/uploadImage';
import { useStore } from '../../context/StoreContext';
import UserAvatar from '../common/UserAvatar';
import CountrySelect from '../common/CountrySelect';

export default function BuyerProfileTab({ user, onUserUpdated }) {
  const { notify } = useStore();
  const [name, setName] = useState(user.name || '');
  const [avatar, setAvatar] = useState(user.avatar || '');
  const [country, setCountry] = useState(user.country || 'United States');
  const [address, setAddress] = useState(user.address || '');
  const [zipCode, setZipCode] = useState(user.zipCode || '');
  const [contactHandle, setContactHandle] = useState(user.contactHandle || '');
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [saving, setSaving] = useState(false);

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadToCloudinary(file);
      setAvatar(url);
      notify('Photo uploaded! Click Save Profile Changes.', 'success');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg('');
    try {
      const data = await api.updateProfile({
        name,
        avatar,
        country,
        address,
        zipCode,
        contactHandle,
        preferredPayment: user.preferredPayment,
        cryptoWallet: user.cryptoWallet
      });
      if (data.user) {
        localStorage.setItem('ogs_user', JSON.stringify(data.user));
        if (onUserUpdated) onUserUpdated(data.user);
        setStatusMsg('✓ Profile & billing details saved successfully!');
      }
    } catch {
      setStatusMsg('Server connection error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="bg-white rounded-xl border border-gray-200 shadow-xs p-5 text-xs space-y-3.5">
      <div className="border-b pb-2.5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-extrabold text-gray-900">Profile & Billing Information</h3>
          <p className="text-gray-400 text-[11px]">Auto-synced with your verified account details</p>
        </div>
        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
          ✓ Verified Account
        </span>
      </div>

      {statusMsg && <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-2.5 rounded-lg font-bold">{statusMsg}</div>}

      <div className="flex items-center gap-3.5 p-3 bg-gray-50 rounded-xl border border-gray-200">
        <UserAvatar user={{ ...user, avatar }} sizeClass="w-14 h-14" />
        <div>
          <label className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3.5 py-1.5 rounded-lg cursor-pointer">
            {uploading ? 'Uploading...' : '📷 Change Profile Photo'}
            <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
          </label>
          <p className="text-[10px] text-gray-400 mt-1">Auto-imported from Google or upload custom JPG/PNG</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block font-bold text-gray-700 mb-1">Full Name *</label>
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2" />
        </div>
        <div>
          <label className="block font-bold text-gray-700 mb-1">Verified Email</label>
          <input type="email" disabled value={user.email} className="w-full border border-gray-200 bg-gray-100 text-gray-500 rounded-lg px-3 py-2" />
        </div>
        <div>
          <label className="block font-bold text-gray-700 mb-1">Country / Billing Region</label>
          <CountrySelect value={country} onChange={setCountry} />
        </div>
        <div>
          <label className="block font-bold text-gray-700 mb-1">City / Billing Address</label>
          <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="e.g. New York, NY" className="w-full border border-gray-300 rounded-lg px-3 py-2" />
        </div>
        <div>
          <label className="block font-bold text-gray-700 mb-1">Zip / Postal Code</label>
          <input type="text" value={zipCode} onChange={(e) => setZipCode(e.target.value)} placeholder="e.g. 10001" className="w-full border border-gray-300 rounded-lg px-3 py-2 font-mono" />
        </div>
        <div>
          <label className="block font-bold text-gray-700 mb-1">WhatsApp / Telegram Handle</label>
          <input type="text" value={contactHandle} onChange={(e) => setContactHandle(e.target.value)} placeholder="@username or +1234567890" className="w-full border border-gray-300 rounded-lg px-3 py-2" />
        </div>
      </div>

      <button type="submit" disabled={saving || uploading} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2 rounded-lg cursor-pointer">
        {saving ? 'Saving...' : 'Save Profile Changes'}
      </button>
    </form>
  );
}
