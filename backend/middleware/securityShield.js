import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import hpp from 'hpp';

// ২০৫০-স্টাইল স্বয়ংক্রিয় আইপি কোয়ারেন্টাইন মেমোরি (সন্দেহজনক আইপি অটো-ব্লক)
const quarantineMap = new Map();

const cleanData = (obj) => {
  if (!obj || typeof obj !== 'object') return;
  for (const k of Object.keys(obj)) {
    if (k.startsWith('$') || k.includes('.')) delete obj[k];
    else if (typeof obj[k] === 'string') obj[k] = obj[k].replace(/<\s*\/?\s*script[^>]*>/gi, '');
    else if (typeof obj[k] === 'object') cleanData(obj[k]);
  }
};

const BLOCKED_BOTS = ['gptbot', 'ccbot', 'bytespider', 'scrapy', 'python-requests', 'nikto', 'sqlmap', 'curl'];

export const applySecurityShield = (app) => {
  app.use(helmet({ crossOriginResourcePolicy: false }));
  app.use(hpp());

  app.use((req, res, next) => {
    const ip = req.ip || req.connection?.remoteAddress || 'unknown';
    const bannedUntil = quarantineMap.get(ip);
    if (bannedUntil && bannedUntil > Date.now()) {
      return res.status(403).json({ message: 'Autonomous Shield: IP quarantined due to suspicious activity.' });
    }

    const ua = String(req.headers['user-agent'] || '').toLowerCase();
    if (BLOCKED_BOTS.some((bot) => ua.includes(bot))) {
      quarantineMap.set(ip, Date.now() + 30 * 60 * 1000);
      return res.status(403).json({ message: 'Automated scraper quarantined.' });
    }

    const reqTs = Number(req.headers['x-req-ts']);
    if (reqTs && Math.abs(Date.now() - reqTs) > 5 * 60 * 1000) {
      return res.status(403).json({ message: 'Request expired (Anti-Replay Protection).' });
    }

    cleanData(req.body);
    cleanData(req.params);
    next();
  });

  app.use('/api/', rateLimit({ windowMs: 10 * 1000, limit: 35, standardHeaders: 'draft-7', legacyHeaders: false }));
  app.use('/api/auth/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 15, standardHeaders: 'draft-7', legacyHeaders: false }));
  app.use('/api/auth/send-otp', rateLimit({ windowMs: 15 * 60 * 1000, limit: 15, standardHeaders: 'draft-7', legacyHeaders: false }));
};

export const corsOptions = {
  origin: (origin, cb) => {
    const allowed = ['http://localhost:5173', 'http://localhost:4173', 'https://ourglobalshop.com', 'https://ourglobalshop.com'];
    if (!origin || allowed.includes(origin) || origin.endsWith('.vercel.app')) cb(null, true);
    else cb(new Error('Blocked by CORS Security Policy'));
  },
  credentials: true
};
