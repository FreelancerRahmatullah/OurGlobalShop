import React, { useState } from "react";
import { useStore } from "../../context/StoreContext";
import { api } from "../../api";

// বায়ার ড্যাশবোর্ডের জন্য Refer & Earn ও $100+ USDT Payout রিকোয়েস্ট কার্ড
export default function BuyerReferralCard({ user }) {
  const { formatPrice, notify } = useStore();
  const [copiedType, setCopiedType] = useState("");
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [usdtAddress, setUsdtAddress] = useState(user?.cryptoWallet || "");
  const [sending, setSending] = useState(false);

  const refCode =
    user?.referralCode || `OGS-${String(user?.id || "VIP100").slice(-6).toUpperCase()}`;
  const refLink = `${window.location.origin}/?ref=${refCode}`;
  const walletBalance = Number(user?.walletBalance || 0);
  const referralCount = Number(user?.referralCount || 0);
  const isUnlocked = walletBalance >= 100;

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedType(label);
    notify(`${label} copied to clipboard!`, "success");
    setTimeout(() => setCopiedType(""), 2000);
  };

  const handleWithdrawSubmit = async (e) => {
    e.preventDefault();
    if (!usdtAddress.trim()) return;
    setSending(true);
    try {
      await api.submitCustomRequest({
        name: user.name,
        contact: user.email,
        platform: "Referral USDT Payout ($100+)",
        details: `Payout Request: $${walletBalance.toFixed(2)} USDT | Wallet Address: ${usdtAddress.trim()}`,
      });
      notify("USDT Payout request sent to Admin! Processed within 24h.", "success");
      setShowWithdraw(false);
    } catch {
      notify("Failed to submit payout request.", "error");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-[#001430] to-[#0f294a] text-white rounded-xl border border-blue-900/50 shadow-sm p-5 sm:p-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="space-y-1">
          <span className="inline-block bg-darazOrange/20 border border-darazOrange/40 text-orange-300 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
            🎁 Refer & Earn 10% Commission
          </span>
          <h3 className="text-base sm:text-lg font-black">
            Invite Friends & Earn USDT / Store Credits
          </h3>
          <p className="text-xs text-gray-300 max-w-xl">
            Share your unique referral link. When someone signs up via your link and orders, you earn{" "}
            <strong className="text-emerald-400">10% commission</strong>! Reach{" "}
            <strong className="text-amber-300">$100.00</strong> to unlock checkout or USDT payout.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 w-full lg:w-auto">
          <div className="flex-1 lg:flex-initial bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-center">
            <span className="text-[10px] text-gray-300 uppercase block">Wallet Balance</span>
            <strong className="text-base sm:text-lg font-black text-emerald-400">
              {formatPrice(walletBalance)}
            </strong>
          </div>
          <div className="flex-1 lg:flex-initial bg-white/10 border border-white/15 rounded-xl px-4 py-2.5 text-center">
            <span className="text-[10px] text-gray-300 uppercase block">Invited Buyers</span>
            <strong className="text-base sm:text-lg font-black text-amber-300">
              {referralCount}
            </strong>
          </div>
        </div>
      </div>

      {/* $100 মিনিমাম আনলক স্ট্যাটাস ও Withdraw বাটন */}
      <div className="mt-4 pt-3 border-t border-white/15 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
        <span className="text-gray-300">
          {isUnlocked
            ? "✅ $100 Threshold Reached! You can spend at Checkout or withdraw USDT."
            : `🔒 Earn ${formatPrice(100 - walletBalance)} more to unlock $100.00 payout & checkout.`}
        </span>
        {isUnlocked && (
          <button
            type="button"
            onClick={() => setShowWithdraw(!showWithdraw)}
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold px-3.5 py-1.5 rounded-lg cursor-pointer shrink-0"
          >
            💸 Withdraw USDT ({formatPrice(walletBalance)})
          </button>
        )}
      </div>

      {showWithdraw && isUnlocked && (
        <form onSubmit={handleWithdrawSubmit} className="mt-3 p-3 bg-black/30 rounded-lg border border-white/15 flex flex-col sm:flex-row gap-2 text-xs">
          <input
            type="text"
            required
            value={usdtAddress}
            onChange={(e) => setUsdtAddress(e.target.value)}
            placeholder="Enter your USDT (TRC20 / BEP20) Wallet Address"
            className="flex-1 bg-white text-gray-900 rounded-lg px-3 py-2 font-mono"
          />
          <button type="submit" disabled={sending} className="bg-darazOrange hover:bg-orange-600 text-white font-bold px-4 py-2 rounded-lg cursor-pointer shrink-0">
            {sending ? "Submitting..." : "Request Payout ➔"}
          </button>
        </form>
      )}

      {/* রেফারেল কোড ও লিংক কপি বার */}
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-12 gap-2.5 text-xs">
        <div className="sm:col-span-4 bg-black/30 border border-white/15 rounded-lg px-3 py-2 flex items-center justify-between">
          <span className="text-gray-400 text-[11px]">Code:</span>
          <strong className="font-mono text-amber-300 font-bold">{refCode}</strong>
          <button
            type="button"
            onClick={() => handleCopy(refCode, "Referral Code")}
            className="text-[10px] bg-white/15 hover:bg-white/25 px-2 py-1 rounded font-bold cursor-pointer"
          >
            {copiedType === "Referral Code" ? "✓ Copied" : "Copy"}
          </button>
        </div>

        <div className="sm:col-span-8 bg-black/30 border border-white/15 rounded-lg px-3 py-2 flex items-center justify-between gap-2">
          <span className="text-gray-300 truncate text-[11px] font-mono">{refLink}</span>
          <button
            type="button"
            onClick={() => handleCopy(refLink, "Referral Link")}
            className="bg-darazOrange hover:bg-orange-600 text-white text-[11px] font-bold px-3 py-1 rounded shrink-0 cursor-pointer"
          >
            {copiedType === "Referral Link" ? "✓ Link Copied" : "Copy Invite Link"}
          </button>
        </div>
      </div>
    </div>
  );
}
