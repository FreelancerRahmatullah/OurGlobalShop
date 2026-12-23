import React, { useState } from 'react';
import { api } from '../../api';
import { useStore } from '../../context/StoreContext';

export default function OrderTicketModal({ order, onClose }) {
  const { user, notify } = useStore();
  const [issueType, setIssueType] = useState('Replacement Request (14-Day Warranty)');
  const [details, setDetails] = useState('');
  const [sending, setSending] = useState(false);

  if (!order) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!details.trim()) return;
    setSending(true);
    try {
      const ticketSummary = `Order: ${order.orderId} (${order.productTitle}) | Issue: ${details.trim()}`;
      const res = await api.submitCustomRequest({
        name: user?.name || order.buyerEmail,
        contact: order.buyerEmail,
        contactHandle: order.buyerEmail,
        platform: `🎫 Ticket [${order.orderId}] — ${issueType}`,
        details: ticketSummary,
        message: ticketSummary
      });
      if (res?._id || res?.message) {
        notify(`Priority ticket opened for ${order.orderId}!`, 'success');
        onClose();
      } else {
        notify('Could not submit ticket. Please try again.', 'error');
      }
    } catch {
      notify('Server error. Please try again.', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4">
      <div onClick={(e) => e.stopPropagation()} className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-fade-up text-xs">
        <div className="bg-darazBlue text-white px-5 py-3.5 flex justify-between items-center">
          <div>
            <span className="text-[10px] text-orange-400 font-bold uppercase">14-Day Buyer Protection</span>
            <h4 className="text-sm font-extrabold">Report Issue — {order.orderId}</h4>
          </div>
          <button onClick={onClose} className="bg-white/10 hover:bg-white/20 w-7 h-7 rounded-full font-bold cursor-pointer">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3">
          <div>
            <label className="block font-bold text-gray-700 mb-1">Select Request Type *</label>
            <select value={issueType} onChange={(e) => setIssueType(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white">
              <option value="Replacement Request (14-Day Warranty)">🔄 Request Free Replacement (14-Day Warranty)</option>
              <option value="Technical Onboarding Assistance">🛠️ Need Setup / Technical Assistance</option>
              <option value="Refund Request (14-Day Guarantee)">💸 Request Refund (14-Day Guarantee)</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-gray-700 mb-1">Describe the Issue *</label>
            <textarea
              required
              rows="3"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Explain what happened so our technical team can resolve it fast..."
              className="w-full border border-gray-300 rounded-lg p-2.5"
            />
          </div>

          <button type="submit" disabled={sending} className="w-full bg-darazOrange hover:bg-orange-600 text-white font-extrabold py-2.5 rounded-lg cursor-pointer">
            {sending ? 'Submitting Ticket...' : 'Submit Priority Ticket ➔'}
          </button>
        </form>
      </div>
    </div>
  );
}
