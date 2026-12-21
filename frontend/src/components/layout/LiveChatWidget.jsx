import React, { useState, useEffect } from 'react';
import { api } from '../../api';
import { uploadToCloudinary } from '../../utils/uploadImage';
import { useContactLinks } from '../../hooks/useContactLinks';
import { useStore } from '../../context/StoreContext';

// ট্রান্সপারেন্ট ফ্লোটিং বার ও অফিসিয়াল WhatsApp / Telegram SVG আইকনসহ লাইভ চ্যাট উইজেট
export default function LiveChatWidget({ user }) {
  const { getWhatsAppUrl, getTelegramUrl } = useContactLinks();
  const { notify } = useStore();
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
      notify(err.message, 'error');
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

        {/* ট্রান্সপারেন্ট ফ্লোটিং বাটন ও অফিসিয়াল Telegram / WhatsApp SVG আইকন */}
        <div className="pointer-events-auto flex items-center gap-2.5 bg-transparent">
          {/* Official Telegram Icon */}
          <a
            href={getTelegramUrl()}
            target="_blank"
            rel="noreferrer"
            title="Chat on Telegram"
            className="bg-[#229ED9] hover:bg-[#1d8ec4] text-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
            </svg>
          </a>

          {/* Official WhatsApp Icon */}
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            title="Chat on WhatsApp"
            className="bg-[#25D366] hover:bg-[#20bd5a] text-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.984-3.595c-.607-1.052-.927-2.246-.926-3.468.001-3.825 3.113-6.937 6.937-6.937 1.856.001 3.598.723 4.907 2.034 1.31 1.311 2.031 3.054 2.03 4.908-.001 3.825-3.113 6.938-6.937 6.938z"/>
            </svg>
          </a>

          {/* Live Chat Button */}
          <button
            onClick={() => setChatOpen(!chatOpen)}
            className="bg-indigo-600/90 hover:bg-indigo-600 backdrop-blur-md text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-lg cursor-pointer transition-transform hover:scale-105 flex items-center gap-1.5"
          >
            <span>🎧</span>
            <span>Live Chat</span>
          </button>
        </div>
      </div>
    </div>
  );
}
