import { getMailTransporter } from './authHelpers.js';

// অর্ডার কনফার্মেশন ও ডেলিভারি অ্যালার্ট ইমেইল পাঠানোর হেল্পার
export const sendOrderStatusEmail = async ({ to, orderId, productTitle, status, credentials = '' }) => {
  if (!to || !process.env.EMAIL_USER) return;
  try {
    const isDelivered = status === 'Delivered';
    const subject = isDelivered
      ? `✅ Delivered: Your OurGlobalShop Order #${orderId}`
      : `🧾 Order Confirmed: OurGlobalShop #${orderId}`;

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden">
        <div style="background:#001430;color:#fff;padding:16px 20px">
          <h2 style="margin:0;font-size:18px">OurGlobal<span style="color:#f57224">Shop</span></h2>
        </div>
        <div style="padding:20px;color:#1f2937;font-size:14px;line-height:1.6">
          <p>Hello,</p>
          <p>Your order <strong>#${orderId}</strong> for <strong>${productTitle}</strong> is currently: <strong style="color:#059669">${status}</strong>.</p>
          ${credentials ? `<div style="background:#f3f4f6;padding:12px;border-radius:8px;font-family:monospace;margin:12px 0"><strong>Access Details:</strong><br/>${credentials}</div>` : ''}
          <p style="font-size:12px;color:#6b7280">You can also view this anytime in your Buyer Dashboard.</p>
        </div>
      </div>`;

    await getMailTransporter().sendMail({
      from: `"OurGlobalShop Orders" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html
    });
  } catch (err) {
    console.error('Order email skipped:', err.message);
  }
};
