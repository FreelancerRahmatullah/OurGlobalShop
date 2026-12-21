import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoSanitize from 'express-mongo-sanitize';
import hpp from 'hpp';

// ওয়েবসাইটকে সব ধরনের সাইবার অ্যাটাক থেকে রক্ষার মাল্টি-লেয়ার সিকিউরিটি শিল্ড
export const applySecurityShield = (app) => {
  // ১. HTTP Security Headers (XSS, Clickjacking, Sniffing প্রোটেকশন)
  app.use(helmet({ crossOriginResourcePolicy: false }));

  // ২. NoSQL Injection প্রতিরোধ ($gt, $ne ইত্যাদি হ্যাকার পেলোড ব্লক)
  app.use(mongoSanitize());

  // ৩. HTTP Parameter Pollution প্রতিরোধ
  app.use(hpp());

  // ৪. গ্লোবাল API Rate Limiter (DDoS ও বট ফ্লাডিং প্রতিরোধ: প্রতি ১৫ মিনিটে সর্বোচ্চ ২০০ রিকোয়েস্ট)
  const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many requests from this IP. Please try again after 15 minutes.' }
  });
  app.use('/api/', globalLimiter);

  // ৫. লগইন ও OTP Brute-Force প্রোটেকশন (প্রতি ১৫ মিনিটে সর্বোচ্চ ১৫ বার চেষ্টা)
  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 15,
    message: { message: 'Too many login/OTP attempts. Security lock active for 15 minutes.' }
  });
  app.use('/api/auth/login', authLimiter);
  app.use('/api/auth/send-otp', authLimiter);
};

// অনুমোদিত ডোমেইন ছাড়া অন্য কোনো ওয়েবসাইট থেকে API অ্যাক্সেস ব্লক (Strict CORS)
export const corsOptions = {
  origin: (origin, callback) => {
    const allowedOrigins = [
      'http://localhost:5173',
      'http://localhost:4173',
      'https://ourglobalshop.com',
      'https://ourglobalshop.com'
    ];
    if (!origin || allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
      callback(null, true);
    } else {
      callback(new Error('Blocked by OurGlobalShop CORS Security Policy'));
    }
  },
  credentials: true
};
