import React, { useEffect, useState } from 'react';
import { Heart, Send, Sparkles, UserCheck } from 'lucide-react';
import { INVITATION_CONFIG, type WishItem } from '../config/invitation';

interface RsvpAndWishesProps {
  onCelebrate: () => void;
}

const STORAGE_KEY = 'utt_grad_wishes_nam_73dctt22';

const ATTENDANCE_LABELS: Record<WishItem['attendance'], { label: string; badge: string }> = {
  yes: { label: 'Chắc chắn có mặt 🎉', badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25' },
  maybe: { label: 'Sẽ cố gắng ghé qua 🙌', badge: 'bg-amber-500/15 text-amber-300 border-amber-400/25' },
  remote: { label: 'Gửi lời chúc từ xa 💌', badge: 'bg-sky-500/15 text-sky-300 border-sky-400/25' },
};

export const RsvpAndWishes: React.FC<RsvpAndWishesProps> = ({ onCelebrate }) => {
  const [wishes, setWishes] = useState<WishItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as WishItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INVITATION_CONFIG.initialWishes;
  });

  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState<WishItem['attendance']>('yes');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // ignore storage errors
    }
  }, [wishes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMsg = message.trim();
    if (!cleanName || !cleanMsg || isSending) return;

    setIsSending(true);

    const newWish: WishItem = {
      id: `w-${Date.now()}`,
      name: cleanName,
      attendance,
      message: cleanMsg,
      createdAt: new Date().toLocaleDateString('vi-VN'),
    };

    try {
      if (INVITATION_CONFIG.recipientEmail) {
        await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(INVITATION_CONFIG.recipientEmail)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              'Họ và tên': cleanName,
              'Trạng thái tham dự': ATTENDANCE_LABELS[attendance].label,
              'Lời chúc': cleanMsg,
              'Thời gian gửi': new Date().toLocaleString('vi-VN'),
              _subject: `🎓 [Thiệp Tốt Nghiệp UTT] Lời chúc mới từ ${cleanName}`,
              _template: 'table',
              _captcha: 'false',
            }),
          }
        );
      }
    } catch {
      // Still save locally so the guest has a smooth experience
    } finally {
      setWishes((prev) => [newWish, ...prev]);
      setName('');
      setMessage('');
      setIsSending(false);
      setSubmitted(true);
      onCelebrate();
      window.setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <section id="rsvp" className="space-y-4">
      {/* RSVP & Wish Form */}
      <div className="rounded-2xl border border-white/10 bg-[#0D1A33]/90 p-5 sm:p-6 text-white shadow-xl">
        <div className="flex items-center gap-2 mb-1">
          <Heart className="w-4 h-4 text-[#F37021]" />
          <h2 className="text-xs sm:text-sm font-bold tracking-widest uppercase text-slate-200">
            Xác nhận tham dự & Gửi lời chúc
          </h2>
        </div>
        <p className="text-xs text-slate-400 mb-4">
          Để lại lời chúc tốt nghiệp cho {INVITATION_CONFIG.shortName} nhé!
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label htmlFor="guest-name" className="block text-xs font-medium text-slate-300 mb-1">
              Tên của bạn
            </label>
            <input
              id="guest-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VD: Minh Anh / Bạn lớp 73DCTT22..."
              className="w-full rounded-xl bg-[#081224] border border-white/12 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#F37021] transition-colors"
            />
          </div>

          <div>
            <span className="block text-xs font-medium text-slate-300 mb-1.5">
              Bạn sẽ đến chung vui chứ?
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(['yes', 'maybe', 'remote'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setAttendance(opt)}
                  className={`rounded-xl px-3 py-2 text-xs font-medium border transition-all cursor-pointer text-left sm:text-center ${
                    attendance === opt
                      ? 'bg-[#F37021]/20 border-[#F37021] text-white shadow-sm'
                      : 'bg-[#081224] border-white/10 text-slate-300 hover:border-white/25'
                  }`}
                >
                  {ATTENDANCE_LABELS[opt].label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="guest-msg" className="block text-xs font-medium text-slate-300 mb-1">
              Lời chúc gửi tới {INVITATION_CONFIG.shortName}
            </label>
            <textarea
              id="guest-msg"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Chúc mừng tốt nghiệp! Code mượt không bug, lương nghìn đô nhé..."
              className="w-full rounded-xl bg-[#081224] border border-white/12 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#F37021] transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSending}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F37021] to-[#E85D04] hover:brightness-110 active:scale-[0.99] disabled:opacity-65 py-3 px-4 text-sm font-semibold text-white shadow-lg shadow-[#F37021]/25 transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{isSending ? 'Đang gửi lời chúc...' : 'Gửi lời chúc & Xác nhận'}</span>
          </button>

          {submitted && (
            <div className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500/15 border border-emerald-400/30 py-2.5 px-3 text-xs font-medium text-emerald-300 animate-fade-up">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>
                Đã gửi lời chúc tới {INVITATION_CONFIG.shortName}! Hẹn gặp bạn ngày 26/12/2026 tại UTT 🎓
              </span>
            </div>
          )}
        </form>

        {/* Wishes Wall */}
        <div className="mt-6 pt-5 border-t border-white/10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Bảng lời chúc ({wishes.length})
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
              <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
              UTT 73DCTT22
            </span>
          </div>

          <div className="space-y-2.5 max-h-[290px] overflow-y-auto pr-1">
            {wishes.map((w) => (
              <div
                key={w.id}
                className="rounded-xl bg-[#081224]/90 border border-white/8 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">{w.name}</span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${ATTENDANCE_LABELS[w.attendance].badge}`}
                  >
                    {ATTENDANCE_LABELS[w.attendance].label}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">{w.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
