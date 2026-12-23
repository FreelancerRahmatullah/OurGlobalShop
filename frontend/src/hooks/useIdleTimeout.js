import { useEffect } from 'react';

// ৩০ মিনিট কোনো নড়াচড়া না থাকলে (Idle) সিকিউরিটির জন্য অটো-লগআউট হুক
export function useIdleTimeout(user, onLogout, notify, timeoutMs = 30 * 60 * 1000) {
  useEffect(() => {
    if (!user) return;

    let timer;
    const resetTimer = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (notify) notify('Session locked due to 30 minutes of inactivity.', 'warning');
        if (onLogout) onLogout();
      }, timeoutMs);
    };

    const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];
    events.forEach((ev) => window.addEventListener(ev, resetTimer));
    resetTimer();

    return () => {
      clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, resetTimer));
    };
  }, [user, onLogout, notify, timeoutMs]);
}
