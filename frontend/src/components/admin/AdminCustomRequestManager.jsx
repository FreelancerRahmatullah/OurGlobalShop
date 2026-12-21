import React, { useEffect, useState } from 'react';
import { api } from '../../api';

// অ্যাডমিন প্যানেল থেকে বায়ারদের পাঠানো সব Custom Account / Bulk Order রিকোয়েস্ট দেখার ট্যাব
export default function AdminCustomRequestManager() {
  const [requests, setRequests] = useState([]);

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
    loadRequests();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this custom inquiry?')) return;
    await api.deleteCustomRequest(id);
    setRequests(requests.filter((r) => r._id !== id));
  };

  return (
    <div className="bg-white p-5 sm:p-6 rounded-xl border border-gray-200 shadow-xs text-xs">
      <div className="border-b pb-3 mb-4">
        <h3 className="text-base font-extrabold text-gray-900">
          Custom Account & Bulk Order Requests ({requests.length})
        </h3>
        <p className="text-[11px] text-gray-400">
          Inquiries submitted from the Contact Us & Custom Request page
        </p>
      </div>

      {requests.length === 0 ? (
        <p className="text-gray-400 py-8 text-center">No custom account requests submitted yet.</p>
      ) : (
        <div className="space-y-3">
          {requests.map((req) => (
            <div key={req._id} className="p-4 rounded-xl border border-gray-200 bg-gray-50 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-gray-900 text-sm">{req.name}</span>
                  <span className="bg-indigo-100 text-indigo-700 font-bold px-2 py-0.5 rounded text-[10px]">
                    {req.platform}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${req.status === 'Contacted' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>
                    {req.status}
                  </span>
                </div>
                <div className="text-gray-600">
                  Contact Handle / Email: <strong className="text-gray-900">{req.contact}</strong>
                </div>
                <p className="text-gray-700 bg-white p-2.5 rounded-lg border border-gray-100 mt-1.5">
                  {req.details}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {req.status !== 'Contacted' && (
                  <button
                    onClick={() => handleMarkContacted(req._id)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3.5 py-2 rounded-lg cursor-pointer"
                  >
                    ✓ Mark Contacted
                  </button>
                )}
                <button
                  onClick={() => handleDelete(req._id)}
                  className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white font-bold px-3 py-2 rounded-lg cursor-pointer"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
