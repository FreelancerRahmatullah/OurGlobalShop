import React, { useState } from 'react';
import CryptoPaymentBox from './CryptoPaymentBox';
import CountrySelect from '../common/CountrySelect';
import { useStore } from '../../context/StoreContext';
import { api } from '../../api';

export default function CheckoutForm({ price, onSubmitOrder }) {
  const { formatPrice, notify } = useStore();
  const savedUser = JSON.parse(localStorage.getItem('ogs_user') || 'null');
  const defaultPay = savedUser?.preferredPayment?.includes('Crypto') ? 'crypto' : 'paddle';

  const [country, setCountry] = useState(savedUser?.country || 'United States');
  const [buyerEmail, setBuyerEmail] = useState(savedUser?.email || '');
  const [contactHandle, setContactHandle] = useState(savedUser?.contactHandle || '');
  const [paymentMethod, setPaymentMethod] = useState(defaultPay);
  const [txHash, setTxHash] = useState('');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMsg, setCouponMsg] = useState('');

  const finalPrice = appliedCoupon ? price * (1 - appliedCoupon.discountPercent / 100) : price;
  const isCryptoInvalid = paymentMethod === 'crypto' && txHash.trim().length < 8;

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return;
    if (!buyerEmail.trim()) return setCouponMsg('Please enter your Delivery Email above first!');
    setCouponMsg('');
    try {
      const res = await api.validateCoupon(couponInput.trim(), buyerEmail.trim());
      if (res.valid) {
        setAppliedCoupon(res);
        setCouponMsg(`✓ ${res.discountPercent}% OFF applied!`);
      } else {
        setAppliedCoupon(null);
        setCouponMsg(res.message || 'Invalid coupon code');
      }
    } catch {
      setCouponMsg('Could not verify coupon');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isCryptoInvalid) {
      return notify('Please enter a valid USDT Transaction ID / Hash (minimum 8 characters) to verify payment.', 'error');
    }

    onSubmitOrder({
      country,
      buyerEmail,
      contactHandle: paymentMethod === 'crypto' ? `${contactHandle} | TxID: ${txHash.trim()}` : contactHandle,
      paymentMethod,
      discountedAmount: finalPrice,
      couponCode: appliedCoupon?.code || ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 text-xs">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label className="block font-bold text-gray-700 mb-1">Country / Region *</label>
          <CountrySelect value={country} onChange={setCountry} />
        </div>
        <div>
          <label className="block font-bold text-gray-700 mb-1">WhatsApp / Telegram *</label>
          <input type="text" required value={contactHandle} onChange={(e) => setContactHandle(e.target.value)} placeholder="@username or +123..." className="w-full border border-gray-300 rounded-lg px-2.5 py-2" />
        </div>
      </div>

      <div>
        <label className="block font-bold text-gray-700 mb-1">Delivery Email Address *</label>
        <input type="email" required value={buyerEmail} onChange={(e) => setBuyerEmail(e.target.value)} placeholder="buyer@example.com" className="w-full border border-gray-300 rounded-lg px-3 py-2" />
      </div>

      <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-200">
        <div className="flex gap-1.5">
          <input type="text" value={couponInput} onChange={(e) => setCouponInput(e.target.value)} placeholder="Promo Code (e.g. OGS-A8F9)" className="flex-1 border border-gray-300 rounded px-2.5 py-1.5 bg-white font-mono uppercase" />
          <button type="button" onClick={handleApplyCoupon} className="bg-gray-900 hover:bg-indigo-600 text-white font-bold px-3 py-1.5 rounded cursor-pointer">Apply</button>
        </div>
        {couponMsg && <p className={`mt-1 text-[11px] font-bold ${appliedCoupon ? 'text-emerald-600' : 'text-red-500'}`}>{couponMsg}</p>}
      </div>

      <div className="space-y-1.5">
        <label className="block font-bold text-gray-700">Choose Payment Option *</label>

        <label className={`flex items-center justify-between p-2.5 border rounded-lg cursor-pointer ${paymentMethod === 'paddle' ? 'border-darazOrange bg-orange-50' : 'border-gray-200'}`}>
          <div className="flex items-center gap-2">
            <input type="radio" name="pay" checked={paymentMethod === 'paddle'} onChange={() => setPaymentMethod('paddle')} />
            <div>
              <span className="font-bold text-darazBlue block">Global Cards, Apple Pay & PayPal</span>
              <span className="text-[10px] text-gray-500">Instant verified checkout</span>
            </div>
          </div>
          <span className="text-[10px] font-bold text-darazOrange">Instant</span>
        </label>

        <label className={`flex items-center justify-between p-2.5 border rounded-lg cursor-pointer ${paymentMethod === 'crypto' ? 'border-emerald-600 bg-emerald-50/60' : 'border-gray-200'}`}>
          <div className="flex items-center gap-2">
            <input type="radio" name="pay" checked={paymentMethod === 'crypto'} onChange={() => setPaymentMethod('crypto')} />
            <div>
              <span className="font-bold text-darazBlue block">Crypto (USDT TRC20 / Binance Pay)</span>
              <span className="text-[10px] text-gray-500">Zero gateway fee • TxID verification required</span>
            </div>
          </div>
          <span className="text-[10px] font-bold text-emerald-700">No Fee</span>
        </label>
      </div>

      {paymentMethod === 'crypto' && (
        <CryptoPaymentBox amount={finalPrice} txHash={txHash} setTxHash={setTxHash} />
      )}

      <button
        type="submit"
        disabled={isCryptoInvalid}
        className={`w-full font-extrabold py-3 rounded-md shadow-md text-xs sm:text-sm transition-colors ${
          isCryptoInvalid
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-darazOrange hover:bg-orange-600 text-white cursor-pointer'
        }`}
      >
        {paymentMethod === 'paddle'
          ? `Proceed to Secure Checkout (${formatPrice(finalPrice)}) ➔`
          : isCryptoInvalid
          ? 'Enter Transaction ID (TxID) to Verify Payment'
          : `Verify TxID & Submit Crypto Order (${formatPrice(finalPrice)}) ➔`}
      </button>
    </form>
  );
}
