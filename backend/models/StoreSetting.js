import mongoose from 'mongoose';

const storeSettingSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'main_store', unique: true },
    whatsappNumber: { type: String, default: '8801774060159' },
    telegramUsername: { type: String, default: 'rahmat597306' },
    supportEmail: { type: String, default: 'support@ourglobalservice.com' },
    usdtWallet: { type: String, default: '' },
    announcementText: { type: String, default: 'Instant Credential Delivery • 24/7 Support' }
  },
  { timestamps: true }
);

export default mongoose.model('StoreSetting', storeSettingSchema);
