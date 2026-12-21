import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';

// USDT ওয়ালেট কপি এবং বাধ্যতামূলক Transaction ID (TxID / Hash) ইনপুট বক্স
export default function CryptoPaymentBox({ walletAddress, amount, txHash = '', setTxHash }) {
  const { storeSettings, formatPrice, notify } = useStore();
  const [copied, setCopied] = useState(false);

  const activeWallet =
    walletAddress ||
    storeSettings?.usdtWallet ||
    import.meta.env.VITE_USDT_WALLET ||
    'TYourUSDTWalletAddressHereTRC20';

  const handleCopyWallet = () => {
    navigator.clipboard.writeText(activeWallet);
    setCopied(true);
    notify('USDT Wallet Address copied!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 space-y-3 text-xs">
      <div className="flex items-center justify-between">
        <span className="font-extrabold text-emerald-900">
          ₿ Send Exact Amount: <strong className="text-darazOrange">{formatPrice(amount)}</strong> (${Number(amount || 0).toFixed(2)} USDT)
        </span>
        <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">
          TRC20 / BEP20
        </span>
      </div>

      <p className="text-[11px] text-emerald-800">
        1. Copy our USDT wallet address below and send the exact amount.<br />
        2. Paste your <strong>Transaction ID (TxID / Hash)</strong> below to verify your payment.
      </p>

      <div className="flex items-center gap-2 bg-white border border-emerald-300 rounded-lg p-2">
        <input
          type="text"
          readOnly
          value={activeWallet}
          className="flex-1 font-mono text-[11px] text-gray-800 bg-transparent focus:outline-none select-all"
        />
        <button
          type="button"
          onClick={handleCopyWallet}
          className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-3 py-1.5 rounded-md cursor-pointer shrink-0"
        >
          {copied ? '✓ Copied' : 'Copy Address'}
        </button>
      </div>

      {/* বাধ্যতামূলক Transaction ID ইনপুট বক্স */}
      <div>
        <label className="block font-extrabold text-emerald-950 mb-1">
          Transaction ID / Hash (TxID) *
        </label>
        <input
          type="text"
          required
          minLength={8}
          value={txHash}
          onChange={(e) => setTxHash && setTxHash(e.target.value)}
          placeholder="Paste your USDT TxID / Binance Order ID (min 8 chars)..."
          className="w-full bg-white border border-emerald-400 rounded-lg px-3 py-2 font-mono text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>
    </div>
  );
}
