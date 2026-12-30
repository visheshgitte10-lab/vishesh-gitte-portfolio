import { useEffect, useState } from 'react';

export function useLocalTime(): string {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setTime(`IST ${formatted.toUpperCase()}`);
      } catch {
        setTime('IST LIVE');
      }
    };
    update();
    const timer = window.setInterval(update, 15000);
    return () => window.clearInterval(timer);
  }, []);

  return time;
}
