import React, { useState } from 'react';
import { useContactLinks } from '../hooks/useContactLinks';
import { useStore } from '../context/StoreContext';
import { api } from '../api';

// সাধারণ alert() ছাড়া প্রফেশনাল নোটিফিকেশনসহ Contact Us & Custom Request পেজ
export default function ContactPage({ onBack }) {
  const { notify } = useStore();
  const { supportEmail, getWhatsAppUrl, getTelegramUrl } = useContactLinks();
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [platform, setPlatform] = useState('PayPal (USA / UK / EU Personal or Business)');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.submitCustomRequest({ name, contact, platform, details });
      setSubmitted(true);
      notify('Custom inquiry submitted successfully!', 'success');
    } catch {
      notify('Failed to submit inquiry. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 my-8 animate-fade-up">
      <div className="bg-darazBlue text-white p-6 sm:p-8 rounded-2xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black">Contact Us & Custom Account Request</h1>
          <p className="text-xs sm:text-sm text-gray-300 mt-1">
            Need a specific region account, bulk order discount, or post-delivery assistance? Reach out anytime.
          </p>
        </div>
        <button
          onClick={onBack}
          className="bg-darazOrange hover:bg-orange-600 text-white text-xs font-bold px-4 py-2 rounded-lg cursor-pointer shrink-0"
        >
          ← Back to Storefront
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4 h-fit text-xs">
          <h2 className="text-base font-extrabold text-gray-900 border-b pb-2.5">
            Instant Messaging Channels
          </h2>
          <p className="text-gray-500 leading-relaxed">
            Our verification specialists are online 24/7 to help with account previews, Pay-on-Delivery verification, and login setup.
          </p>

          <div className="space-y-2.5 pt-1">
            <a
              href={getWhatsAppUrl('Hello OGS! I need help with a verified account.')}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <span>💬</span>
              <span>WhatsApp Live Support (Fastest)</span>
            </a>

            <a
              href={getTelegramUrl()}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <span>✈️</span>
              <span>Telegram Official Channel</span>
            </a>
          </div>

          <div className="pt-3 border-t border-gray-100 space-y-1.5 text-gray-600">
            <div>Official Domain: <strong className="text-gray-900">ourglobalservice.com</strong></div>
            <div>Support Email: <strong className="text-gray-900">{supportEmail}</strong></div>
            <div>Response Time: <strong className="text-emerald-600">Under 5 Minutes</strong></div>
          </div>
        </div>

        <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-xs text-xs">
          <h2 className="text-base font-extrabold text-gray-900 border-b pb-2.5 mb-5">
            Submit a Custom Account / Bulk Order Inquiry
          </h2>

          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center space-y-3">
              <div className="text-3xl">✓</div>
              <h3 className="text-base font-extrabold text-emerald-900">Custom Inquiry Received!</h3>
              <p className="text-emerald-700">
                Thank you <strong>{name}</strong>! Your request has been sent to our admin team. You can also message us directly on WhatsApp for instant response.
              </p>
              <div className="pt-2 flex justify-center gap-3">
                <a
                  href={getWhatsAppUrl(`Custom Inquiry from ${name} (${contact}): ${platform} - ${details}`)}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-600 text-white font-bold px-5 py-2.5 rounded-lg"
                >
                  💬 Send via WhatsApp Now
                </a>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setDetails('');
                  }}
                  className="border border-gray-300 px-4 py-2.5 rounded-lg font-bold cursor-pointer"
                >
                  New Request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Your Name *</label>
                  <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Morgan" className="w-full border border-gray-300 rounded-lg px-3 py-2.5" />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Email or Telegram/WhatsApp *</label>
                  <input type="text" required value={contact} onChange={(e) => setContact(e.target.value)} placeholder="alex@example.com / @alex" className="w-full border border-gray-300 rounded-lg px-3 py-2.5" />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Account Category Needed *</label>
                <select value={platform} onChange={(e) => setPlatform(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 bg-white">
                  <option>PayPal (USA / UK / EU Personal or Business)</option>
                  <option>Venmo / Cash App / Chime (USA Verified)</option>
                  <option>Wise Multi-Currency Business / Personal</option>
                  <option>WeChat / Alipay / Crypto Exchange</option>
                  <option>Custom Bulk Order</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Account Requirements & Quantity *</label>
                <textarea rows="4" required value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Describe country, verification level, or quantity needed..." className="w-full border border-gray-300 rounded-lg p-3"></textarea>
              </div>

              <button type="submit" disabled={submitting} className="bg-darazOrange hover:bg-orange-600 text-white font-extrabold px-6 py-3 rounded-lg shadow-xs cursor-pointer">
                {submitting ? 'Sending...' : 'Send Custom Request ➔'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
