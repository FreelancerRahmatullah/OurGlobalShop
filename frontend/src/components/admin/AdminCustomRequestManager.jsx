import React, { useEffect, useState } from 'react';
import { api } from '../../api';
import { useStore } from '../../context/StoreContext';

// ১-ক্লিক Reply Email, WhatsApp ও ইনলাইন ডিলিট কনফার্মসহ Custom Request & Ticket Manager
export default function AdminCustomRequestManager() {
  const { notify } = useStore();
  const [requests, setRequests] = useState([]);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const loadRequests = () => {
    api.getAdminCustomRequests()
      .then((data) => Array.isArray(data) && setRequests(data))
      .catch(() => {});
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleMarkContacted = async (id) => {
    await api.markCustomRequestContacted(id);
    notify('Marked as contacted!', 'success');
    loadRequests();
  };

  const handleDelete = async (id) => {
    await api.deleteCustomRequest(id);
    setRequests(requests.filter((r) => r._id !== id));
    setConfirmDeleteId(null);
    notify('Request removed.', 'warning');
  };

  // কাস্টমারের কন্টাক্ট ইমেইল নাকি হোয়াটসঅ্যাপ নম্বর তা চিনে ডাইরেক্ট লিংক বানানো
  const buildContactActions = (req) => {
    const raw = String(req.contact || req.contactHandle || '').trim();
    const isEmail = raw.includes('@');
    const cleanPhone = raw.replace(/[^0-9]/g, '');

    const subject = encodeURIComponent(`Regarding your OurGlobalShop Request: ${req.platform}`);
    const body = encodeURIComponent(`Hello ${req.name},\n\nWe received your request regarding "${req.platform}". Please let us know how we can assist you further.\n\nBest regards,\nOurGlobalShop Support Team`);

    return {
      emailHref: isEmail ? `mailto:${raw}?subject=${subject}&body=${body}` : null,
      waHref: !isEmail && cleanPhone.length >= 7
        ? `https://wa.me{cleanPhone}?text=${encodeURIComponent(`Hello ${req.name}, regarding your OurGlobalShop inquiry (${req.platform}): `)}`
        : null
    };
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs text-xs">
      <div className="border-b pb-3 mb-4">
        <h3 className="text-base font-extrabold text-gray-900">
          Support Tickets & Custom Requests ({requests.length})
        </h3>
        <p className="text-[11px] text-gray-400">
          Reply directly via Email or WhatsApp to any customer ticket or inquiry
        </p>
      </div>

      {requests.length === 0 ? (
        <p className="text-gray-400 py-8 text-center">No support tickets or custom requests submitted yet.</p>
      ) : (
        <div className="space-y-3">
          {requests.map((req) => {
            const { emailHref, waHref } = buildContactActions(req);
            return (
              <div key={req._id} className="p-4 rounded-xl border border-gray-200 bg-gray-50 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-extrabold text-gray-900 text-sm">{req.name}</span>
                    <span className="bg-indigo-100 text-indigo-700 font-bold px-2 py-0.5 rounded text-[10px]">
                      {req.platform}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${req.status === 'Contacted' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>
                      {req.status}
                    </span>
                  </div>
                  <div className="text-gray-600">
                    Contact: <strong className="text-gray-900">{req.contact || req.contactHandle}</strong>
                  </div>
                  <p className="text-gray-700 bg-white p-2.5 rounded-lg border border-gray-100 mt-1.5">
                    {req.details || req.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {emailHref && (
                    <a
                      href={emailHref}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3 py-2 rounded-lg"
                    >
                      ✉️ Reply Email
                    </a>
                  )}
                  {waHref && (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold px-3 py-2 rounded-lg"
                    >
                      💬 WhatsApp
                    </a>
                  )}
                  {req.status !== 'Contacted' && (
                    <button
                      onClick={() => handleMarkContacted(req._id)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-2 rounded-lg cursor-pointer"
                    >
                      ✓ Mark Contacted
                    </button>
                  )}

                  {confirmDeleteId === req._id ? (
                    <button
                      onClick={() => handleDelete(req._id)}
                      className="bg-red-600 text-white font-extrabold px-3 py-2 rounded-lg cursor-pointer"
                    >
                      Confirm?
                    </button>
                  ) : (
                    <button
                      onClick={() => setConfirmDeleteId(req._id)}
                      className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white font-bold px-3 py-2 rounded-lg cursor-pointer"
                    >
                      🗑️
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
