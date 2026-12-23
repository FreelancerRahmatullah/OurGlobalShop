// ডিসপোজেবল / ফেক টেম্পোরারি ইমেইল ডোমেইন ব্লক করার হাই-সিকিউরিটি চেক
const BLOCKED_TEMP_DOMAINS = [
  'tempmail.com', '10minutemail.com', 'guerrillamail.com', 'mailinator.com',
  'yopmail.com', 'throwawaymail.com', 'fakeinbox.com', 'trashmail.com',
  'getnada.com', 'dispostable.com', 'maildrop.cc', 'temp-mail.org'
];

export const isDisposableEmail = (email = '') => {
  const domain = String(email).trim().toLowerCase().split('@')[1] || '';
  if (!domain || !domain.includes('.')) return true;
  return BLOCKED_TEMP_DOMAINS.some((blocked) => domain === blocked || domain.endsWith(`.${blocked}`));
};
