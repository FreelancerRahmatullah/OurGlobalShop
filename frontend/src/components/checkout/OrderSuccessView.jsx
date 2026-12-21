import React from 'react';

// Displays order receipt and direct WhatsApp/Telegram verification buttons after checkout
export default function OrderSuccessView({ order, onClose }) {
  const whatsappText = encodeURIComponent(
    `Hello World Account Service, I placed Order ${order.orderId} for ${order.productTitle}.`
  );

  return (
    <div className="p-6 sm:p-8 text-center space-y-4">
      {/* Success Icon */}
      <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mx-auto font-bold">
        ✓
      </div>

      <h4 className="text-2xl font-black text-darazBlue">Order Placed Successfully!</h4>
      <p className="text-sm text-gray-600 max-w-md mx-auto">
        Your Order ID is <strong className="text-darazOrange">{order.orderId}</strong>. 
        Save this ID for instant credential delivery and 24/7 post-delivery support.
      </p>

      {/* Order Summary Box */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 max-w-md mx-auto text-left text-xs space-y-2">
        <div><strong>Account:</strong> {order.productTitle}</div>
        <div><strong>Buyer Region:</strong> {order.country}</div>
        <div>
          <strong>Payment Mode:</strong>{' '}
          {order.paymentMethod === 'paddle'
            ? 'Paddle Global Checkout'
            : 'Pay on Delivery (COD Verification)'}
        </div>
        <div><strong>Total Payable:</strong> ${order.amount.toFixed(2)} USD</div>
      </div>

      {/* Direct Post-Order Support Buttons */}
      <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
        <a
          href={`https://wa.me{whatsappText}`}
          target="_blank"
          rel="noreferrer"
          className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-5 py-3 rounded-md transition-colors"
        >
          🟢 Send Order ID on WhatsApp
        </a>
        <a
          href="https://t.me"
          target="_blank"
          rel="noreferrer"
          className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold px-5 py-3 rounded-md transition-colors"
        >
          ✈️ Verify via Telegram
        </a>
      </div>

      <button
        onClick={onClose}
        className="mt-4 text-xs text-gray-500 hover:text-darazBlue underline cursor-pointer"
      >
        Back to Marketplace
      </button>
    </div>
  );
}
