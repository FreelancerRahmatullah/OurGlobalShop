import React, { useMemo } from 'react';
import { useStore } from '../../context/StoreContext';

// ৫৫+ রিয়েলিস্টিক আন্তর্জাতিক বায়ার অ্যাক্টিভিটি ও আসল MongoDB অর্ডার হাইব্রিড ফিড
const BASE_FEED = [
  '🇺🇸 Alex M. (New York) unlocked USA PayPal Gateway Setup • 1m ago',
  '🇬🇧 Sophia W. (London) activated Wise Multi-Currency IBAN • 3m ago',
  '🇨🇦 Liam K. (Toronto) claimed 20% Custom Bundle Discount • 4m ago',
  '🇦🇺 Noah T. (Sydney) verified US Fintech Onboarding Pack • 6m ago',
  '🇩🇪 Lukas B. (Berlin) integrated Web3 Crypto Checkout API • 8m ago',
  '🇸🇬 Ethan C. (Singapore) unlocked Cash App Business API • 11m ago',
  '🇦🇪 Omar A. (Dubai) purchased Global Enterprise Bundle • 13m ago',
  '🇫🇷 Chloe D. (Paris) activated Venmo Merchant Config • 15m ago',
  '🇳🇱 Bram V. (Amsterdam) unlocked Wise Multi-Currency Setup • 18m ago',
  '🇯🇵 Kenji S. (Tokyo) integrated Cross-Border Payment API • 21m ago',
  '🇺🇸 Mason R. (Austin) upgraded to Gold Enterprise VIP • 24m ago',
  '🇬🇧 Olivia H. (Manchester) unlocked PayPal Gateway Setup • 27m ago',
  '🇨🇦 Ava P. (Vancouver) claimed 10% Welcome Promo Code • 29m ago',
  '🇸🇪 Henrik L. (Stockholm) activated Multi-Currency Treasury • 32m ago',
  '🇨🇭 Matteo R. (Zurich) unlocked US Fintech Onboarding • 35m ago',
  '🇪🇸 Sofia G. (Madrid) purchased Ads & Growth Scaling Kit • 38m ago',
  '🇮🇹 Marco F. (Milan) activated Wise IBAN Business Setup • 41m ago',
  '🇰🇷 Ji-Hoon P. (Seoul) integrated WeChat Cross-Border API • 44m ago',
  '🇧🇷 Gabriel S. (Sao Paulo) unlocked Crypto Gateway Setup • 47m ago',
  '🇲🇽 Diego M. (Mexico City) purchased USA PayPal Setup • 51m ago',
  '🇺🇸 Emma J. (Miami) activated 1-on-1 Priority Live Setup • 54m ago',
  '🇬🇧 Harry B. (Birmingham) unlocked Venmo Merchant Config • 58m ago',
  '🇦🇺 Isla W. (Melbourne) claimed 20% Custom Bundle Deal • 1h ago',
  '🇩🇪 Hannah K. (Munich) activated Cash App Business API • 1h ago',
  '🇳🇴 Aksel N. (Oslo) unlocked Global Payment Blueprint • 1h ago',
  '🇩🇰 Freja M. (Copenhagen) purchased Wise Multi-Currency • 1h ago',
  '🇫🇮 Mikko L. (Helsinki) integrated Web3 & Crypto Gateway • 1h ago',
  '🇮🇪 Conor O. (Dublin) unlocked USA PayPal Gateway Setup • 1h ago',
  '🇵🇹 Tiago R. (Lisbon) activated Ads & Growth Scaling Pack • 2h ago',
  '🇵🇱 Jakub W. (Warsaw) unlocked US Fintech Onboarding • 2h ago',
  '🇦🇹 Lukas M. (Vienna) purchased Multi-Currency IBAN Kit • 2h ago',
  '🇧🇪 Camille D. (Brussels) activated PayPal Merchant Setup • 2h ago',
  '🇳🇿 Jack T. (Auckland) unlocked Wise Business Treasury • 2h ago',
  '🇸🇦 Tariq Z. (Riyadh) purchased Global Enterprise Bundle • 2h ago',
  '🇶🇦 Faisal K. (Doha) activated Cross-Border Payment Setup • 3h ago',
  '🇭🇰 Nathan L. (Hong Kong) unlocked WeChat Business API • 3h ago',
  '🇹🇼 Kevin C. (Taipei) integrated Crypto Checkout Gateway • 3h ago',
  '🇲🇾 Amirul H. (Kuala Lumpur) unlocked Wise Multi-Currency • 3h ago',
  '🇹🇭 Nattapong S. (Bangkok) purchased Ads Scaling Solution • 3h ago',
  '🇵🇭 Miguel R. (Manila) activated PayPal Gateway Setup • 4h ago',
  '🇮🇳 Aarav S. (Bengaluru) unlocked Global SaaS Payment Kit • 4h ago',
  '🇿🇦 Thabo M. (Cape Town) purchased Wise IBAN Onboarding • 4h ago',
  '🇪🇬 Youssef H. (Cairo) activated Web3 & Crypto API Setup • 4h ago',
  '🇹🇷 Emre Y. (Istanbul) unlocked Multi-Currency Treasury • 5h ago',
  '🇦🇷 Valentina C. (Buenos Aires) purchased PayPal Setup • 5h ago',
  '🇨🇱 Sebastian V. (Santiago) activated US Fintech Pack • 5h ago',
  '🇨🇴 Camila G. (Bogota) unlocked Cash App Business API • 5h ago',
  '🇺🇸 Lucas D. (Seattle) purchased 3-License Agency Bundle • 6h ago',
  '🇬🇧 Amelia C. (Edinburgh) activated Wise Business Setup • 6h ago',
  '🇨🇦 Benjamin T. (Montreal) unlocked Venmo Merchant API • 6h ago',
  '🇦🇺 Charlotte B. (Brisbane) purchased PayPal Gateway Kit • 7h ago',
  '🇩🇪 Felix S. (Frankfurt) activated Enterprise Cloud Setup • 7h ago',
  '🇸🇬 Rachel T. (Singapore) unlocked Global Payment Suite • 8h ago',
  '🇺🇸 Harper W. (Chicago) claimed 20% Custom Bundle Deal • 8h ago',
  '🇬🇧 Leo P. (Bristol) activated 1-on-1 Priority Onboarding • 9h ago'
];

export default function LiveDemandTicker() {
  const { orders } = useStore();

  // আসল MongoDB অর্ডার ও ৫৫+ আন্তর্জাতিক ডাটা মিশিয়ে প্রতিবার ন্যাচারাল র‍্যান্ডম অর্ডার তৈরি
  const mixedFeed = useMemo(() => {
    const realItems = (orders || []).slice(0, 8).map((o) => {
      const namePart = (o.buyerEmail || 'Client').split('@')[0];
      const maskedName = namePart.slice(0, 4) + '***';
      return `🌍 ${maskedName} (${o.country || 'Global'}) ordered ${o.productTitle.slice(0, 32)} • Just verified`;
    });
    const combined = [...realItems, ...BASE_FEED];
    return combined.sort(() => Math.random() - 0.5);
  }, [orders]);

  return (
    <div className="bg-gradient-to-r from-[#060913] via-indigo-950 to-[#060913] text-white border border-indigo-500/30 rounded-xl px-3 py-2 overflow-hidden flex items-center gap-3 text-[11px] shadow-xs">
      <span className="bg-emerald-500 text-slate-950 font-black text-[9px] uppercase px-2 py-0.5 rounded-full shrink-0 flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-950 animate-ping" />
        Live Feed
      </span>

      <div className="overflow-hidden whitespace-nowrap flex-1">
        <div className="inline-flex gap-8 animate-marquee font-semibold text-gray-200">
          {mixedFeed.map((ev, i) => (
            <span key={i} className="inline-flex items-center gap-2">
              <span>{ev}</span>
              <span className="text-darazOrange">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
