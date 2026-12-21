// প্রফেশনাল কর্পোরেট ডিজাইনের ইনভয়েস প্রিন্ট ও PDF ডাউনলোড ফাংশন
export function openStyledInvoice(ord, user) {
  const win = window.open('', '_blank', 'width=820,height=780');
  if (!win) return alert('Please allow popups to view and download the invoice.');

  const dateStr = ord.createdAt
    ? new Date(ord.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    : new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  const isDelivered = ord.status === 'Delivered';
  const amountFormatted = Number(ord.amount).toFixed(2);

  win.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Invoice_${ord.orderId}_OurGlobalService</title>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', Arial, sans-serif; }
        body { background: #f3f4f6; padding: 30px; color: #1f2937; }
        .invoice-box { max-width: 720px; margin: auto; background: #fff; border-radius: 14px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.08); border: 1px solid #e5e7eb; }
        .header { background: #001430; color: #fff; padding: 32px 36px; display: flex; justify-content: space-between; align-items: center; border-bottom: 4px solid #f57224; }
        .brand { display: flex; align-items: center; gap: 12px; }
        .logo-badge { background: #f57224; color: #fff; font-weight: 900; font-size: 18px; padding: 8px 12px; border-radius: 8px; }
        .brand h1 { font-size: 22px; font-weight: 800; letter-spacing: -0.5px; }
        .brand span { font-size: 11px; color: #9ca3af; display: block; margin-top: 2px; }
        .inv-title { text-align: right; }
        .inv-title h2 { font-size: 26px; font-weight: 900; letter-spacing: 2px; color: #f57224; }
        .inv-title p { font-size: 12px; color: #d1d5db; margin-top: 4px; }
        .meta-grid { display: flex; justify-content: space-between; padding: 28px 36px; background: #f9fafb; border-bottom: 1px solid #e5e7eb; font-size: 13px; gap: 20px; }
        .meta-box h4 { font-size: 11px; text-transform: uppercase; color: #6b7280; letter-spacing: 1px; margin-bottom: 6px; }
        .meta-box p { line-height: 1.6; color: #111827; }
        .status-badge { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 800; background: ${isDelivered ? '#d1fae5' : '#fef3c7'}; color: ${isDelivered ? '#065f46' : '#92400e'}; }
        .table-wrap { padding: 28px 36px; }
        table { width: 100%; border-collapse: collapse; font-size: 13px; }
        th { background: #f3f4f6; color: #374151; text-align: left; padding: 12px 14px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; }
        td { padding: 16px 14px; border-bottom: 1px solid #e5e7eb; color: #1f2937; }
        .total-section { display: flex; justify-content: flex-end; padding: 0 36px 32px; }
        .total-box { width: 260px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 10px; padding: 16px; font-size: 13px; }
        .total-row { display: flex; justify-content: space-between; margin-bottom: 8px; color: #4b5563; }
        .grand-total { display: flex; justify-content: space-between; border-top: 2px solid #e5e7eb; padding-top: 10px; margin-top: 6px; font-size: 16px; font-weight: 900; color: #001430; }
        .footer { background: #f9fafb; padding: 20px 36px; border-top: 1px solid #e5e7eb; display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: #6b7280; }
        @media print {
          body { background: #fff; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .invoice-box { box-shadow: none; border: none; max-width: 100%; }
        }
      </style>
    </head>
    <body>
      <div class="invoice-box">
        <div class="header">
          <div class="brand">
            <div class="logo-badge">OGS</div>
            <div>
              <h1>OurGlobalService</h1>
              <span>Official Marketplace • ourglobalservice.com</span>
            </div>
          </div>
          <div class="inv-title">
            <h2>INVOICE</h2>
            <p>Receipt #${ord.orderId}</p>
          </div>
        </div>

        <div class="meta-grid">
          <div class="meta-box">
            <h4>Billed To</h4>
            <p><strong>${user.name}</strong><br/>${user.email}<br/>Region: ${ord.country || user.country || 'International'}</p>
          </div>
          <div class="meta-box" style="text-align:right;">
            <h4>Order Details</h4>
            <p>Date: <strong>${dateStr}</strong><br/>Method: <strong>${ord.paymentMethod.toUpperCase()}</strong><br/>Status: <span class="status-badge">${ord.status || 'Processing'}</span></p>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Verified Digital Account / Service</th>
                <th style="text-align:center;">Qty</th>
                <th style="text-align:right;">Amount (USD)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>${ord.productTitle}</strong><br/><span style="font-size:11px;color:#6b7280;">Includes 14-Day Replacement Warranty & 24/7 Support</span></td>
                <td style="text-align:center;">1</td>
                <td style="text-align:right;font-weight:700;">$${amountFormatted}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="total-section">
          <div class="total-box">
            <div class="total-row"><span>Subtotal:</span><span>$${amountFormatted}</span></div>
            <div class="total-row"><span>Processing Fee:</span><span>$0.00</span></div>
            <div class="grand-total"><span>Total Paid:</span><span style="color:#f57224;">$${amountFormatted}</span></div>
          </div>
        </div>

        <div class="footer">
          <span>Thank you for choosing <strong>OurGlobalService</strong>!</span>
          <span>Support: support@ourglobalservice.com</span>
        </div>
      </div>
      <script>window.onload = () => setTimeout(() => window.print(), 300);</script>
    </body>
    </html>
  `);
  win.document.close();
}
