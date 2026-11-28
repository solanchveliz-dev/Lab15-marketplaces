'use client';

import { useEffect, useState } from 'react';

// Cuenta regresiva hasta la medianoche (fin de la oferta del día)
function remaining() {
  const now = new Date();
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  const diff = Math.max(0, end.getTime() - now.getTime());
  return [
    Math.floor(diff / 3_600_000),
    Math.floor((diff % 3_600_000) / 60_000),
    Math.floor((diff % 60_000) / 1000),
  ];
}

export default function FlashCountdown() {
  const [time, setTime] = useState<number[] | null>(null);

  useEffect(() => {
    const tick = () => setTime(remaining());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const labels = ['Hrs', 'Min', 'Seg'];
  return (
    <div className="flex gap-2">
      {labels.map((label, i) => (
        <div key={label} className="w-14 rounded-lg bg-white/10 py-1.5 text-center backdrop-blur">
          <p className="text-lg font-bold leading-none text-white">
            {time ? String(time[i]).padStart(2, '0') : '--'}
          </p>
          <p className="mt-1 text-[10px] uppercase text-violet-200">{label}</p>
        </div>
      ))}
    </div>
  );
}
