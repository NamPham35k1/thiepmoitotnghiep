import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { INVITATION_CONFIG } from '../config/invitation';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(INVITATION_CONFIG.eventDateISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Ngày', value: timeLeft.days },
    { label: 'Giờ', value: timeLeft.hours },
    { label: 'Phút', value: timeLeft.minutes },
    { label: 'Giây', value: timeLeft.seconds },
  ];

  return (
    <section className="rounded-2xl border border-white/10 bg-[#0D1A33]/90 p-5 sm:p-6 text-white shadow-xl backdrop-blur-md">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#F37021]" />
          <h2 className="text-xs sm:text-sm font-bold tracking-widest uppercase text-slate-200">
            Đếm ngược đến giờ G
          </h2>
        </div>
        <span className="font-mono-code text-[11px] text-orange-300">26.12.2026</span>
      </div>

      {timeLeft.isPast ? (
        <div className="rounded-xl bg-[#F37021]/15 border border-[#F37021]/30 py-4 px-3 text-center">
          <p className="text-sm sm:text-base font-bold text-orange-200">
            🎓 Chúc mừng Lễ Tốt Nghiệp của Phạm Thành Nam!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
          {units.map((u) => (
            <div
              key={u.label}
              className="rounded-xl bg-gradient-to-b from-white/10 to-white/[0.03] border border-white/10 py-3 px-2 text-center"
            >
              <div className="font-mono-code text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {String(u.value).padStart(2, '0')}
              </div>
              <div className="mt-1 text-[10px] sm:text-xs font-medium tracking-wider uppercase text-slate-400">
                {u.label}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
