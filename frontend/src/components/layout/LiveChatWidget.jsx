import React, { useState, useEffect } from 'react';
import { api } from '../../api';
import { uploadToCloudinary } from '../../utils/uploadImage';
import { useContactLinks } from '../../hooks/useContactLinks';

// ফ্লোটিং WhatsApp, Telegram ও লাইভ সাপোর্ট চ্যাট উইজেট
export default function LiveChatWidget({ user }) {
  const { getWhatsAppUrl, getTelegramUrl } = useContactLinks();
  const [chatOpen, setChatOpen] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [showEmojis, setShowEmojis] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [sessionId, setSessionId] = useState(() => localStorage.getItem('ogs_chat_session') || '');

  const quickEmojis = ['😊', '👍', '🙏', '✅', '❤️', '🔥', '💳', '⚡'];

  useEffect(() => {
    if (!user) {
      setMessages([]);
      setOrderId('');
      setChatOpen(false);
      const freshId = 'CHAT-' + Math.floor(100000 + Math.random() * 900000);
      localStorage.setItem('ogs_chat_session', freshId);
      setSessionId(freshId);
    }
  }, [user]);

  useEffect(() => {
    if (!chatOpen || !sessionId) return;
    const fetchHistory = () => {
      api.getChatSession(sessionId).then((data) => {
        if (data && Array.isArray(data.messages)) setMessages(data.messages);
      }).catch(() => {});
    };
    fetchHistory();
    const interval = setInterval(fetchHistory, 4000);
    return () => clearInterval(interval);
  }, [chatOpen, sessionId]);

  if (user?.role === 'admin') return null;

  const dispatchMessage = async (textToSend, fileUrl = '') => {
    if (!textToSend && !fileUrl) return;
    setMessages((prev) => [...prev, { sender: 'customer', text: textToSend, fileUrl }]);
    const updated = await api.sendChat({
      sessionId,
      customerName: user?.name || 'Guest Buyer',
      customerEmail: user?.email || 'Guest Buyer',
      orderId: messages.length === 0 ? orderId : '',
      text: textToSend,
      fileUrl
    });
    if (updated?.messages) setMessages(updated.messages);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    const txt = message.trim();
    setMessage('');
    setShowEmojis(false);
    dispatchMessage(txt);
  };

  const handleFileAttach = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingFile(true);
    try {
      const url = await uploadToCloudinary(file);
      await dispatchMessage('📎 Attached Screenshot', url);
    } catch (err) {
      alert(err.message);
    } finally {
      setUploadingFile(false);
    }
  };

  return (
    <div className="fixed bottom-4 left-0 right-0 z-40 pointer-events-none px-4">
      <div className="max-w-7xl mx-auto flex flex-col items-end">
        {chatOpen && (
          <div className="pointer-events-auto bg-white w-80 sm:w-96 rounded-xl shadow-2xl border border-gray-200 overflow-hidden mb-3">
            <div className="bg-[#0b1120] text-white px-4 py-3 flex justify-between items-center">
              <div>
                <h4 className="font-bold text-xs sm:text-sm">Live & Post-Delivery Support</h4>
                <span className="text-[10px] text-emerald-400">● Online Now • Auto-clears 24h after solved</span>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-gray-300 hover:text-white font-bold cursor-pointer">✕</button>
            </div>

            <div className="p-3 h-56 overflow-y-auto space-y-2.5 bg-gray-50 text-xs">
              <div className="p-2.5 rounded-lg max-w-[85%] bg-white border border-gray-200 text-gray-700">
                Hello! Share your Order ID (optional) or attach a screenshot for instant help.
              </div>
              {messages.map((item, idx) => (
                <div key={idx} className={`p-2.5 rounded-lg max-w-[85%] space-y-1.5 ${item.sender === 'customer' ? 'bg-indigo-600 text-white ml-auto' : 'bg-gray-900 text-white'}`}>
                  {item.text && <div>{item.text}</div>}
                  {item.fileUrl && (
                    <a href={item.fileUrl} target="_blank" rel="noreferrer">
                      <img src={item.fileUrl} alt="attachment" className="rounded-md max-h-36 w-auto border border-white/20" />
                    </a>
                  )}
                </div>
              ))}
              {uploadingFile && <div className="text-[11px] text-indigo-600 font-bold text-right">Uploading...</div>}
            </div>

            {showEmojis && (
              <div className="px-3 py-1.5 bg-gray-100 border-t flex justify-between text-base">
                {quickEmojis.map((em) => (
                  <button key={em} type="button" onClick={() => setMessage((prev) => prev + em)} className="hover:scale-125 cursor-pointer">{em}</button>
                ))}
              </div>
            )}

            <form onSubmit={handleSend} className="p-2.5 bg-white border-t space-y-2">
              {messages.length === 0 && (
                <input type="text" value={orderId} onChange={(e) => setOrderId(e.target.value)} placeholder="Order ID (Optional)" className="w-full text-xs px-2.5 py-1.5 border rounded bg-gray-50" />
              )}
              <div className="flex items-center gap-1.5">
                <button type="button" onClick={() => setShowEmojis(!showEmojis)} className="p-1.5 text-base hover:bg-gray-100 rounded cursor-pointer">😊</button>
                <label className="p-1.5 text-base hover:bg-gray-100 rounded cursor-pointer">
                  📎<input type="file" accept="image/*" onChange={handleFileAttach} className="hidden" />
                </label>
                <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type message..." className="flex-1 text-xs px-2.5 py-1.5 border rounded" />
                <button type="submit" className="bg-indigo-600 text-white text-xs font-bold px-3 py-1.5 rounded hover:bg-indigo-700 cursor-pointer">Send</button>
              </div>
            </form>
          </div>
        )}

        {/* ডায়নামিক ফ্লোটিং Telegram ও WhatsApp বাটন */}
        <div className="pointer-events-auto flex items-center gap-2 bg-white/95 backdrop-blur-md p-1.5 rounded-full shadow-lg border border-gray-200">
          <a href={getTelegramUrl()} target="_blank" rel="noreferrer" title="Telegram" className="bg-sky-500 hover:bg-sky-600 text-white w-9 h-9 rounded-full flex items-center justify-center text-sm">✈️</a>
          <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" title="WhatsApp" className="bg-emerald-500 hover:bg-emerald-600 text-white w-9 h-9 rounded-full flex items-center justify-center text-base">💬</a>
          <button onClick={() => setChatOpen(!chatOpen)} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-3.5 py-2 rounded-full cursor-pointer">
            🎧 Live Chat
          </button>
        </div>
      </div>
    </div>
  );
}
