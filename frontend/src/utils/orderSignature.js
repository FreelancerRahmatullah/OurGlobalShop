// চেকআউট ডাটা টেম্পারিং প্রতিরোধের জন্য ব্রাউজার-সাইড ইন্টিগ্রিটি হ্যাশ জেনারেটর
export const signOrderPayload = (orderId, email, amount) => {
  const raw = `${orderId}|${String(email).trim().toLowerCase()}|${Number(amount).toFixed(2)}|OGS_SHIELD_2026`;
  let hash = 0;
  for (let i = 0; i < raw.length; i++) {
    hash = (hash << 5) - hash + raw.charCodeAt(i);
    hash |= 0;
  }
  return `SIG-${Math.abs(hash).toString(16).toUpperCase()}`;
};
