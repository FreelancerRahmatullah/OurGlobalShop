import { useEffect } from 'react';

// অন্য ব্রাউজার ট্যাবে গেলে সংবেদনশীল ড্যাশবোর্ড তথ্য প্রাইভেসি ব্লার করার হুক
export function useTabPrivacyBlur() {
  useEffect(() => {
    const onVisChange = () => {
      document.body.style.filter = document.hidden ? 'blur(6px)' : 'none';
    };
    document.addEventListener('visibilitychange', onVisChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisChange);
      document.body.style.filter = 'none';
    };
  }, []);
}
