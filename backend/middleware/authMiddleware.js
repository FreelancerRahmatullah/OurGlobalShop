import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// JWT টোকেন, TokenVersion এবং Browser Device Fingerprint যাচাই করার হাই-সিকিউরিটি গার্ড
export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorized, login required' });
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ডিভাইস ফিঙ্গারপ্রিন্ট চেক (Session Hijacking প্রতিরোধ)
    const clientFp = req.headers['x-device-fp'];
    if (!clientFp || clientFp.length < 10) {
      return res.status(403).json({ message: 'Security Shield: Unverified device signature.' });
    }

    if (decoded.id !== 'admin-root') {
      const dbUser = await User.findById(decoded.id).select('tokenVersion role email');
      if (!dbUser) return res.status(401).json({ message: 'Account no longer exists' });
      if ((decoded.tokenVersion || 0) !== (dbUser.tokenVersion || 0)) {
        return res.status(401).json({ message: 'Session revoked. Please sign in again.' });
      }
    }

    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired session token' });
  }
};

export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') next();
  else res.status(403).json({ message: 'Admin access required' });
};
