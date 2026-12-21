import { getMailTransporter } from "./authHelpers.js";

// নতুন ইউজার রেজিস্টার করলে প্রফেশনাল Welcome Email পাঠানো
export const sendWelcomeEmail = async (name, email) => {
  try {
    await getMailTransporter().sendMail({
      from: `"OurGlobalShop" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Welcome to OurGlobalShop — Your Account is Ready!",
      html: `
        <div style="font-family:sans-serif;padding:24px;border:1px solid #e5e7eb;border-radius:12px;max-width:520px;margin:auto;">
          <h2 style="color:#001430;margin-bottom:8px;">Welcome to OurGlobalShop, ${name}! 🎉</h2>
          <p style="color:#374151;font-size:14px;line-height:1.6;">
            Your verified buyer account on <strong>ourglobalshop.com</strong> is now active. You can explore global digital setup solutions, track orders, and earn <strong>10% referral commissions</strong>.
          </p>
          <div style="margin:20px 0;">
            <a href="https://ourglobalshop.com" style="background:#f57224;color:#ffffff;padding:12px 22px;text-decoration:none;border-radius:8px;font-weight:bold;font-size:13px;">
              Explore OurGlobalShop ➔
            </a>
          </div>
          <p style="color:#6b7280;font-size:12px;">Need help? Reply to this email or contact 24/7 Live Support.</p>
        </div>
      `,
    });
  } catch (err) {
    console.error("Welcome Email Notice:", err.message);
  }
};

// অর্ডার প্লেস হওয়ার সাথে সাথেই অফিসিয়াল Order Receipt Email পাঠানো
export const sendOrderReceiptEmail = async (order) => {
  try {
    await getMailTransporter().sendMail({
      from: `"OurGlobalShop Billing" <${process.env.EMAIL_USER}>`,
      to: order.buyerEmail,
      subject: `Order Confirmation & Receipt: ${order.orderId}`,
      html: `
        <div style="font-family:sans-serif;padding:24px;border:1px solid #e5e7eb;border-radius:12px;max-width:520px;margin:auto;">
          <h2 style="color:#001430;margin-bottom:6px;">Order Confirmed ✓</h2>
          <p style="color:#4b5563;font-size:13px;">Thank you for shopping with <strong>OurGlobalShop</strong>. Here is your order summary:</p>
          <div style="background:#f9fafb;padding:14px;border-radius:8px;margin:16px 0;font-size:13px;line-height:1.8;">
            <div><strong>Order ID:</strong> ${order.orderId}</div>
            <div><strong>Service:</strong> ${order.productTitle}</div>
            <div><strong>Amount Paid:</strong> $${Number(order.amount || 0).toFixed(2)} USD</div>
            <div><strong>Payment Method:</strong> ${String(order.paymentMethod || "").toUpperCase()}</div>
            <div><strong>Status:</strong> ${order.status}</div>
          </div>
          <p style="color:#6b7280;font-size:12px;">Track anytime at <strong>ourglobalshop.com</strong> • 14-Day Refund Protection Active.</p>
        </div>
      `,
    });
  } catch (err) {
    console.error("Receipt Email Notice:", err.message);
  }
};
// পাসওয়ার্ড পরিবর্তন বা রিসেট হলে সিকিউরিটি এলার্ট ইমেইল পাঠানো
export const sendSecurityAlertEmail = async (email, actionText = "Password Updated") => {
  try {
    await getMailTransporter().sendMail({
      from: `"OurGlobalShop Security" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Security Alert: ${actionText} — OurGlobalShop`,
      html: `
        <div style="font-family:sans-serif;padding:24px;border:1px solid #fecaca;border-radius:12px;max-width:520px;margin:auto;">
          <h2 style="color:#991b1b;margin-bottom:8px;">🔒 Security Notice</h2>
          <p style="color:#374151;font-size:13px;line-height:1.6;">
            Your <strong>OurGlobalShop (ourglobalshop.com)</strong> account recently had a security update: <strong>${actionText}</strong>.
          </p>
          <p style="color:#6b7280;font-size:12px;">
            If you did not authorize this change, please contact our 24/7 support desk immediately at <strong>support@ourglobalshop.com</strong>.
          </p>
        </div>
      `,
    });
  } catch (err) {
    console.error("Security Email Notice:", err.message);
  }
};
