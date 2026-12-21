import React, { useEffect, useState } from 'react';
import { api } from '../../api';

// অ্যাডমিন প্যানেল থেকে কাস্টমারদের লাইভ চ্যাট দেখার ও রিপ্লাই দেওয়ার কম্পোনেন্ট
export default function AdminChatManager() {
  const [tickets, setTickets] = useState([]);
  const [selectedSession, setSelectedSession] = useState(null);
  const [replyText, setReplyText] = useState('');

  const loadChats = () => {
    api.getAllChats().then((data) => {
      if (Array.isArray(data)) {
        setTickets(data);
        setSelectedSession((prev) =>
          prev ? data.find((item) => item.sessionId === prev.sessionId) || prev : null
        );
      }
    }).catch(() => {});
  };

  useEffect(() => {
    loadChats();
    const timer = setInterval(loadChats, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleSendReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedSession) return;
    const updated = await api.replyChat(selectedSession.sessionId, replyText.trim());
    setSelectedSession(updated);
    setReplyText('');
    loadChats();
  };

  const handleResolve = async (sessionId) => {
    await api.resolveChat(sessionId);
    loadChats();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-white p-5 rounded-xl border border-gray-200 shadow-xs text-xs">
      {/* বাম পাশে: কাস্টমারদের চ্যাট লিস্ট */}
      <div className="border-r pr-4 space-y-2">
        <h3 className="text-sm font-extrabold text-gray-900 border-b pb-2 mb-3">
          Active Customer Chats ({tickets.length})
        </h3>
        {tickets.length === 0 ? (
          <p className="text-gray-400 py-8 text-center">No live chat messages yet.</p>
        ) : (
          tickets.map((ticket) => (
            <div
              key={ticket.sessionId}
              onClick={() => setSelectedSession(ticket)}
              className={`p-3 rounded-lg border cursor-pointer transition-all ${
                selectedSession?.sessionId === ticket.sessionId
                  ? 'border-indigo-600 bg-indigo-50'
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="flex justify-between items-center gap-2">
                <span className="font-bold text-gray-900 truncate">
                  {ticket.customerName || 'Guest'} ({ticket.customerEmail})
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${ticket.status === 'Resolved' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-800'}`}>
                  {ticket.status === 'Resolved' ? '24h Auto-Delete' : 'Open'}
                </span>
              </div>
              {ticket.orderId && <div className="text-[11px] text-indigo-600 font-semibold mt-0.5">Order: {ticket.orderId}</div>}
              <p className="text-gray-500 truncate mt-1">{ticket.messages[ticket.messages.length - 1]?.text}</p>
            </div>
          ))
        )}
      </div>

      {/* ডান পাশে: নির্দিষ্ট কাস্টমারের মেসেজ ও রিপ্লাই বক্স */}
      <div className="lg:col-span-2 flex flex-col justify-between min-h-[340px]">
        {selectedSession ? (
          <>
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <h4 className="font-extrabold text-gray-900 text-sm">
                  {selectedSession.customerName || 'Guest'} ({selectedSession.customerEmail})
                </h4>
                <span className="text-[11px] text-gray-400">Session: {selectedSession.sessionId}</span>
              </div>
              {selectedSession.status !== 'Resolved' && (
                <button
                  onClick={() => handleResolve(selectedSession.sessionId)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                >
                  ✓ Mark Solved (Auto-Delete in 24h)
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-2.5 max-h-64">
              {selectedSession.messages.map((m, i) => (
                <div key={i} className={`p-2.5 rounded-lg max-w-[80%] space-y-1.5 ${m.sender === 'admin' ? 'bg-indigo-600 text-white ml-auto' : 'bg-gray-100 text-gray-800'}`}>
                  <span className="block text-[9px] opacity-75 uppercase font-bold">{m.sender}</span>
                  {m.text && <div>{m.text}</div>}
                  {m.fileUrl && (
                    <a href={m.fileUrl} target="_blank" rel="noreferrer">
                      <img src={m.fileUrl} alt="customer attachment" className="rounded-md max-h-40 w-auto border border-gray-300 mt-1" />
                    </a>
                  )}
                </div>
              ))}

            </div>

            <form onSubmit={handleSendReply} className="pt-3 border-t flex gap-2">
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Write a reply to this specific customer..."
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
              />
              <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2 rounded-lg cursor-pointer">
                Reply ➔
              </button>
            </form>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            Select a customer conversation on the left to reply
          </div>
        )}
      </div>
    </div>
  );
}
