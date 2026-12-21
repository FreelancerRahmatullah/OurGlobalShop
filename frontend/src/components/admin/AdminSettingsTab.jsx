import React, { useState } from 'react';
import { api } from '../../api';

// অ্যাডমিন প্যানেল থেকেই WhatsApp, Telegram, Support Email ও USDT Wallet পরিবর্তনের ট্যাব
export default function AdminSettingsTab({ settings, onSettingsSaved }) {
  const [whatsappNumber, setWhatsappNumber] = useState(settings?.whatsappNumber || '');
  const [telegramUsername, setTelegramUsername] = useState(settings?.telegramUsername || '');
  const [supportEmail, setSupportEmail] = useState(settings?.supportEmail || '');
  const [usdtWallet, setUsdtWallet] = useState(settings?.usdtWallet || '');
  const [announcementText, setAnnouncementText] = useState(settings?.announcementText || '');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      const updated = await api.updateStoreSettings({
        whatsappNumber: whatsappNumber.replace(/[^0-9]/g, ''),
        telegramUsername: telegramUsername.replace('@', '').trim(),
        supportEmail: supportEmail.trim(),
        usdtWallet: usdtWallet.trim(),
        announcementText: announcementText.trim()
      });
      if (updated._id) {
        onSettingsSaved && onSettingsSaved(updated);
        setMsg('✓ Store settings updated live across the entire website!');
      }
    } catch {
      setMsg('Failed to update settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs text-xs space-y-4 max-w-3xl">
      <div className="border-b pb-3">
        <h3 className="text-base font-extrabold text-gray-900">Store Contact & Wallet Settings</h3>
        <p className="text-gray-400 text-[11px]">Changes saved here immediately update Checkout, Live Chat, and Footer links</p>
      </div>

      {msg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-lg font-bold">
          {msg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-bold text-gray-700 mb-1">WhatsApp Number (With Country Code) *</label>
          <input type="text" required value={whatsappNumber} onChange={(e) => setWhatsappNumber(e.target.value)} placeholder="1234567890" className="w-full border border-gray-300 rounded-lg px-3 py-2.5 font-mono" />
        </div>
        <div>
          <label className="block font-bold text-gray-700 mb-1">Telegram Username (Without @) *</label>
          <input type="text" required value={telegramUsername} onChange={(e) => setTelegramUsername(e.target.value)} placeholder="yourusername" className="w-full border border-gray-300 rounded-lg px-3 py-2.5 font-mono" />
        </div>
        <div>
          <label className="block font-bold text-gray-700 mb-1">Official Support Email *</label>
          <input type="email" required value={supportEmail} onChange={(e) => setSupportEmail(e.target.value)} placeholder="support@ourglobalservice.com" className="w-full border border-gray-300 rounded-lg px-3 py-2.5" />
        </div>
        <div>
          <label className="block font-bold text-gray-700 mb-1">Top Navbar Announcement Text</label>
          <input type="text" value={announcementText} onChange={(e) => setAnnouncementText(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5" />
        </div>
      </div>

      <div>
        <label className="block font-bold text-gray-700 mb-1">Merchant USDT (TRC20) Address / Binance Pay ID *</label>
        <input type="text" required value={usdtWallet} onChange={(e) => setUsdtWallet(e.target.value)} placeholder="T... or Binance Pay ID" className="w-full border border-gray-300 rounded-lg px-3 py-2.5 font-mono" />
      </div>

      <button type="submit" disabled={saving} className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold px-6 py-2.5 rounded-lg cursor-pointer shadow-xs">
        {saving ? 'Saving Settings...' : 'Save Live Store Settings ✓'}
      </button>
    </form>
  );
}
