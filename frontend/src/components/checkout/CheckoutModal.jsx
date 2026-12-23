import React, { useState, useRef } from "react";
import CheckoutForm from "./CheckoutForm";
import OrderSuccessBox from "./OrderSuccessBox";
import PriceLockBadge from "./PriceLockBadge";
import { launchPaddleOverlay } from "../../utils/paddleCheckout";
import { useStore } from "../../context/StoreContext";
import { api } from "../../api";

// ১০ মিনিটের PriceLockBadge, Paddle, Crypto (TxID) ও Referral Wallet চেকআউট মোডাল
export default function CheckoutModal({ product, onClose, onOrderCreated }) {
  const { user, loginUser, formatPrice, notify } = useStore();
  const [orderDetails, setOrderDetails] = useState(null);
  const [processing, setProcessing] = useState(false);
  const orderSavedRef = useRef(false);

  if (!product) return null;

  const walletBalance = Number(user?.walletBalance || 0);
  const canPayWithWallet =
    user && walletBalance >= 100 && walletBalance >= Number(product.price);

  const saveOrderToDatabase = async (newOrder) => {
    if (orderSavedRef.current) return;
    orderSavedRef.current = true;
    try {
      newOrder.integritySig = signOrderPayload(
        newOrder.orderId,
        newOrder.buyerEmail,
        newOrder.amount,
      );
      const saved = await api.createOrder(newOrder);
      const finalOrder = saved.orderId ? saved : newOrder;
      setOrderDetails(finalOrder);
      onOrderCreated && onOrderCreated(finalOrder);
    } catch {
      setOrderDetails(newOrder);
      onOrderCreated && onOrderCreated(newOrder);
    }
  };

  const handleWalletCheckout = async () => {
    if (!canPayWithWallet) return;
    orderSavedRef.current = false;
    const newOrderId = "OGS-" + Math.floor(100000 + Math.random() * 900000);
    const amountPaid = Number(product.price);

    const walletOrder = {
      orderId: newOrderId,
      productId: product._id || product.id,
      productTitle: product.title,
      amount: amountPaid,
      country: user.country || "Global",
      buyerEmail: user.email,
      contactHandle: user.contactHandle || user.email,
      paymentMethod: "wallet_credit",
      paymentStatus: "Paid (Wallet Credit)",
      status: "Paid — Ready to Deliver",
    };

    const updatedUser = {
      ...user,
      walletBalance: Number((walletBalance - amountPaid).toFixed(2)),
    };
    localStorage.setItem("ogs_user", JSON.stringify(updatedUser));
    loginUser(updatedUser);
    notify(`Paid ${formatPrice(amountPaid)} using Referral Wallet!`, "success");
    await saveOrderToDatabase(walletOrder);
  };

  const handleOrderComplete = async (formData) => {
    orderSavedRef.current = false;
    const newOrderId = "OGS-" + Math.floor(100000 + Math.random() * 900000);
    const finalPrice = formData.discountedAmount || product.price;

    const baseOrder = {
      orderId: newOrderId,
      productId: product._id || product.id,
      productTitle: product.title,
      amount: finalPrice,
      couponCode: formData.couponCode || "",
      country: formData.country,
      buyerEmail: formData.buyerEmail,
      contactHandle: formData.contactHandle,
      paymentMethod: formData.paymentMethod,
      paymentStatus:
        formData.paymentMethod === "paddle"
          ? "Paid"
          : "Pending TxID Verification",
      status:
        formData.paymentMethod === "paddle"
          ? "Paid — Ready to Deliver"
          : "Verifying Crypto TxID",
    };

    if (formData.paymentMethod === "paddle") {
      setProcessing(true);
      try {
        await launchPaddleOverlay({
          title: product.title,
          amount: finalPrice,
          buyerEmail: formData.buyerEmail,
          orderId: newOrderId,
          onSuccess: async () => {
            setProcessing(false);
            await saveOrderToDatabase(baseOrder);
          },
        });
      } catch (err) {
        setProcessing(false);
        notify(err.message, "error");
      }
      return;
    }

    await saveOrderToDatabase(baseOrder);
  };

  const resetAndClose = () => {
    setOrderDetails(null);
    setProcessing(false);
    orderSavedRef.current = false;
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-fade-up">
        <div className="bg-darazBlue text-white px-6 py-4 flex justify-between items-center">
          <div>
            <span className="text-[11px] text-orange-400 font-bold uppercase tracking-wider">
              Secure Global Checkout
            </span>
            <h3 className="text-lg font-extrabold truncate max-w-xs sm:max-w-sm">
              {product.title}
            </h3>
          </div>
          <button
            onClick={resetAndClose}
            className="bg-white/10 hover:bg-white/20 text-white w-8 h-8 rounded-full font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-5 max-h-[82vh] overflow-y-auto space-y-3">
          {orderDetails ? (
            <OrderSuccessBox order={orderDetails} onClose={resetAndClose} />
          ) : (
            <>
              <PriceLockBadge />

              {canPayWithWallet && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
                  <div>
                    <span className="font-extrabold text-emerald-900 block">
                      🎁 Referral Wallet Unlocked ({formatPrice(walletBalance)})
                    </span>
                    <span className="text-emerald-700 text-[11px]">
                      Pay instantly using your earned store credit!
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleWalletCheckout}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-4 py-2 rounded-lg cursor-pointer shrink-0"
                  >
                    Pay {formatPrice(product.price)} via Wallet ➔
                  </button>
                </div>
              )}

              {processing && (
                <div className="p-3 bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-lg text-xs font-bold text-center">
                  ⏳ Complete payment in the Paddle popup window...
                </div>
              )}

              <CheckoutForm
                price={product.price}
                onSubmitOrder={handleOrderComplete}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
