import React, { useState } from 'react';
import CryptoPaymentBox from './CryptoPaymentBox';
import { api } from '../../api';

// দেশ সিলেকশন, কুপন অ্যাপ্লাই এবং Paddle, Crypto (USDT) ও COD পেমেন্ট ফর্ম
export default function CheckoutForm({ price, onSubmitOrder }) {
  const savedUser = JSON.parse(localStorage.getItem('ogs_user') || 'null');
  const defaultPay = savedUser?.preferredPayment?.includes('COD')
    ? 'cod'
    : savedUser?.preferredPayment?.includes('Crypto')
    ? 'crypto'
    : 'paddle';

  const [country, setCountry] = useState(savedUser?.country || 'United States');
  const [buyerEmail, setBuyerEmail] = useState(savedUser?.email || '');
  const [contactHandle, setContactHandle] = useState(savedUser?.contactHandle || '');
  const [paymentMethod, setPaymentMethod] = useState(defaultPay);
  const [txHash, setTxHash] = useState('');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMsg, setCouponMsg] = useState('');

  const finalPrice = appliedCoupon ? price * (1 - appliedCoupon.discountPercent / 100) : price;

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
    onSubmitOrder({
      country,
      buyerEmail,
      contactHandle: paymentMethod === 'crypto' ? `${contactHandle} | TxID: ${txHash}` : contactHandle,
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
          <select value={country} onChange={(e) => setCountry(e.target.value)} className="w-full border border-gray-300 rounded-md px-2.5 py-2 bg-white">
            <option value="United States">🇺🇸 United States</option>
            <option value="United Kingdom">🇬🇧 United Kingdom</option>
            <option value="Canada">🇨🇦 Canada</option>
            <option value="European Union">🇪🇺 European Union</option>
            <option value="Global / Other">🌍 Global / Other</option>
          </select>
        </div>
        <div>
          <label className="block font-bold text-gray-700 mb-1">WhatsApp / Telegram *</label>
          <input type="text" required value={contactHandle} onChange={(e) => setContactHandle(e.target.value)} placeholder="@username or +123..." className="w-full border border-gray-300 rounded-md px-2.5 py-2" />
        </div>
      </div>

      <div>
        <label className="block font-bold text-gray-700 mb-1">Delivery Email Address *</label>
        <input type="email" required value={buyerEmail} onChange={(e) => setBuyerEmail(e.target.value)} placeholder="buyer@example.com" className="w-full border border-gray-300 rounded-md px-3 py-2" />
      </div>

      {/* কুপন কোড বক্স */}
      <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-200">
        <div className="flex gap-1.5">
          <input type="text" value={couponInput} onChange={(e) => setCouponInput(e.target.value)} placeholder="Promo Code (e.g. OGS-A8F9)" className="flex-1 border border-gray-300 rounded px-2.5 py-1.5 bg-white font-mono uppercase" />
          <button type="button" onClick={handleApplyCoupon} className="bg-gray-900 hover:bg-indigo-600 text-white font-bold px-3 py-1.5 rounded cursor-pointer">Apply</button>
        </div>
        {couponMsg && <p className={`mt-1 text-[11px] font-bold ${appliedCoupon ? 'text-emerald-600' : 'text-red-500'}`}>{couponMsg}</p>}
      </div>

      {/* ৩টি পেমেন্ট অপশন (Cards/PayPal, Crypto USDT, COD) */}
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
              <span className="text-[10px] text-gray-500">Zero gateway fee • Fast confirmation</span>
            </div>
          </div>
          <span className="text-[10px] font-bold text-emerald-700">No Fee</span>
        </label>

        <label className={`flex items-center justify-between p-2.5 border rounded-lg cursor-pointer ${paymentMethod === 'cod' ? 'border-darazOrange bg-orange-50' : 'border-gray-200'}`}>
          <div className="flex items-center gap-2">
            <input type="radio" name="pay" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
            <div>
              <span className="font-bold text-darazBlue block">Pay on Delivery (COD)</span>
              <span className="text-[10px] text-gray-500">Verify account proof first, pay upon delivery</span>
            </div>
          </div>
          <span className="text-[10px] font-bold text-green-600">Trusted</span>
        </label>
      </div>

      {/* ক্রিপ্টো সিলেক্ট করলে ওয়ালেট ও TxID বক্স খুলবে */}
      {paymentMethod === 'crypto' && (
        <CryptoPaymentBox amount={finalPrice} txHash={txHash} setTxHash={setTxHash} />
      )}

      <button type="submit" className="w-full bg-darazOrange hover:bg-orange-600 text-white font-extrabold py-3 rounded-md shadow-md cursor-pointer text-xs sm:text-sm">
        {paymentMethod === 'paddle'
          ? `Proceed to Secure Checkout ($${finalPrice.toFixed(2)}) ➔`
          : paymentMethod === 'crypto'
          ? `Submit Crypto Order ($${finalPrice.toFixed(2)}) ➔`
          : `Confirm Pay-on-Delivery Order ($${finalPrice.toFixed(2)}) ➔`}
      </button>
    </form>
  );
}
