import React, { useState } from "react";
import DeliverAccountModal from "./DeliverAccountModal";
import { api } from "../../api";
import { useStore } from "../../context/StoreContext";

// Crypto TxID ব্যাজ, ১-ক্লিক Email/WhatsApp কন্টাক্ট ও Delivery ফর্মসহ অ্যাডমিন অর্ডার ম্যানেজার
export default function AdminOrderManager({ orders, onDeliverOrder }) {
  const { notify } = useStore();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");
  const [showAllOrders, setShowAllOrders] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const filteredOrders = orders.filter((ord) => {
    if (statusFilter === "Pending") return ord.status !== "Delivered";
    if (statusFilter === "Delivered") return ord.status === "Delivered";
    return true;
  });

  const visibleOrders = showAllOrders ? filteredOrders : filteredOrders.slice(0, 5);

  const handleExportCSV = () => {
    const headers = ["Order ID,Buyer Email,Service,Country,Payment Method,Amount USD,Status"];
    const rows = filteredOrders.map(
      (o) =>
        `"${o.orderId}","${o.buyerEmail || o.email}","${o.productTitle}","${o.country}","${o.paymentMethod}","${o.amount}","${o.status}"`
    );
    const blob = new Blob([[...headers, ...rows].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `OGS_Orders_Report_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const handleDeleteOrder = async (orderId) => {
    try {
      await api.deleteOrder(orderId);
      notify(`Order ${orderId} deleted.`, "warning");
      setTimeout(() => window.location.reload(), 600);
    } catch {
      notify("Failed to delete order.", "error");
    }
  };

  const extractTxId = (contactStr = "") => {
    const match = String(contactStr).split("| TxID:");
    return match.length > 1 ? match[1].trim() : "";
  };
  return (
    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs text-xs">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b pb-3.5 mb-4">
        <div>
          <h3 className="text-base font-extrabold text-gray-900">
            Customer Orders & Credential Delivery ({filteredOrders.length})
          </h3>
          <p className="text-[11px] text-gray-400">
            Verify Crypto TxIDs, contact buyers directly, or dispatch credentials
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex bg-gray-100 p-1 rounded-lg font-bold">
            {["All", "Pending", "Delivered"].map((tab) => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1 rounded-md cursor-pointer ${
                  statusFilter === tab ? "bg-white text-indigo-600 shadow-2xs" : "text-gray-500"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            onClick={handleExportCSV}
            className="bg-gray-900 hover:bg-indigo-600 text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
          >
            📥 Export CSV
          </button>
        </div>
      </div>

      {visibleOrders.length === 0 ? (
        <p className="text-gray-400 py-8 text-center">No orders found in this category.</p>
      ) : (
        <div className="space-y-3">
          {visibleOrders.map((ord) => {
            const isDelivered = ord.status === "Delivered";
            const txId = extractTxId(ord.contactHandle);
            const cleanContact = String(ord.contactHandle || "").split("| TxID:")[0].trim();
            const buyerEmail = ord.buyerEmail || ord.email || "";
            const cleanPhone = cleanContact.replace(/[^0-9]/g, "");
            const mailSubject = encodeURIComponent(`Update regarding your OurGlobalShop Order ${ord.orderId}`);
            const mailBody = encodeURIComponent(`Hello,\n\nRegarding your order ${ord.orderId} (${ord.productTitle}), we need a quick confirmation from you:\n\n`);

            return (
              <div
                key={ord.orderId}
                className="p-4 border border-gray-200 rounded-xl bg-gray-50 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-black text-indigo-600">{ord.orderId}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isDelivered ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {ord.status || "Pending Verification"}
                    </span>
                    {txId && (
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(txId);
                          notify("Crypto TxID copied!", "success");
                        }}
                        title="Click to copy Crypto TxID"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full cursor-pointer"
                      >
                        ₿ TxID: {txId} 📋
                      </button>
                    )}
                  </div>

                  <div className="font-bold text-gray-900 text-sm">{ord.productTitle}</div>
                  <div className="text-gray-600">
                    Buyer: <strong>{buyerEmail}</strong> ({ord.country}) • Contact:{" "}
                    <strong>{cleanContact}</strong>
                  </div>
                  <div className="text-gray-600">
                    Total Paid: <strong className="text-darazOrange">${Number(ord.amount).toFixed(2)}</strong> via{" "}
                    <span className="uppercase font-bold text-gray-800">{ord.paymentMethod}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {buyerEmail && (
                    <a
                      href={`mailto:${buyerEmail}?subject=${mailSubject}&body=${mailBody}`}
                      title="Send Email to Buyer"
                      className="bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white border border-indigo-200 font-bold px-3 py-2 rounded-lg transition-colors"
                    >
                      ✉️ Email
                    </a>
                  )}

                  {cleanPhone.length >= 7 && !cleanContact.startsWith("@") && (
                    <a
                      href={`https://wa.me{cleanPhone}?text=${encodeURIComponent(`Hello! Regarding your OurGlobalShop Order ${ord.orderId}: `)}`}
                      target="_blank"
                      rel="noreferrer"
                      title="Message Buyer on WhatsApp"
                      className="bg-emerald-50 hover:bg-[#25D366] text-emerald-700 hover:text-white border border-emerald-200 font-bold px-3 py-2 rounded-lg transition-colors"
                    >
                      💬 WhatsApp
                    </a>
                  )}

                  <button
                    onClick={() => setSelectedOrder(ord)}
                    className={`font-extrabold px-4 py-2 rounded-lg shadow-xs cursor-pointer ${
                      isDelivered
                        ? "bg-gray-900 hover:bg-indigo-600 text-white"
                        : "bg-emerald-600 hover:bg-emerald-700 text-white"
                    }`}
                  >
                    {isDelivered ? "✏️ Edit Delivery" : "📦 Deliver ➔"}
                  </button>

                  {confirmDeleteId === ord.orderId ? (
                    <button
                      onClick={() => handleDeleteOrder(ord.orderId)}
                      className="bg-red-600 text-white font-extrabold px-3 py-2 rounded-lg cursor-pointer"
                    >
                      Confirm?
                    </button>
                  ) : (
                    <button
                      onClick={() => setConfirmDeleteId(ord.orderId)}
                      title="Delete Order"
                      className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white font-bold px-3 py-2 rounded-lg cursor-pointer transition-colors"
                    >
                      🗑️
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {filteredOrders.length > 5 && (
        <div className="mt-5 text-center pt-3 border-t border-gray-100">
          <button
            onClick={() => setShowAllOrders(!showAllOrders)}
            className="bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white font-extrabold px-6 py-2.5 rounded-full transition-colors cursor-pointer"
          >
            {showAllOrders ? "↑ Show Recent 5 Orders" : `Show All Orders (+${filteredOrders.length - 5} More) ➔`}
          </button>
        </div>
      )}

      <DeliverAccountModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onConfirmDeliver={onDeliverOrder}
      />
    </div>
  );
}
