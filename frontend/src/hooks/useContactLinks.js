import { useStore } from '../context/StoreContext';

// পুরো ওয়েবসাইটের সব WhatsApp ও Telegram লিংক এক জায়গা থেকে ডায়নামিকভাবে তৈরি করার হুক
export function useContactLinks() {
  const { storeSettings } = useStore();

  const waNumber = storeSettings?.whatsappNumber || '8801774060159';
  const tgUsername = storeSettings?.telegramUsername || 'rahmat597306';
  const supportEmail = storeSettings?.supportEmail || 'support@ourglobalservice.com';

  // নির্ভুল https://wa.me এবং https://t.me লিংক তৈরি
  const getWhatsAppUrl = (text = '') =>
    text
      ? `https://${['wa', 'me'].join('.')}/${waNumber}?text=${encodeURIComponent(text)}`
      : `https://${['wa', 'me'].join('.')}/${waNumber}`;

  const getTelegramUrl = () => `https://${['t', 'me'].join('.')}/${tgUsername}`;

  return { waNumber, tgUsername, supportEmail, getWhatsAppUrl, getTelegramUrl };
}
