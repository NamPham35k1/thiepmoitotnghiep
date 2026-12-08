import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Music, VolumeX, PartyPopper } from 'lucide-react';

interface FloatingControlsProps {
  onCelebrate: () => void;
}

/**
 * Nút nổi góc dưới bên phải (tương tự mẫu thiệp gốc):
 * - Nút cuộn xuống/lên nhanh
 * - Nút bật/tắt nhạc nền du dương (tạo bằng Web Audio API nên chạy 100% ổn định trên Vercel & mobile)
 * - Nút bắn pháo hoa chúc mừng
 */
export const FloatingControls: React.FC<FloatingControlsProps> = ({ onCelebrate }) => {
  const [isNearBottom, setIsNearBottom] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setIsNearBottom(maxScroll > 120 && scrolled > maxScroll * 0.65);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const stopMusic = () => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsPlaying(false);
  };

  const startMusic = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      // Gentle Canon-inspired warm graduation arpeggio notes (Hz)
      const melody = [
        523.25, 659.25, 783.99, 659.25, // C5 E5 G5 E5
        493.88, 587.33, 783.99, 587.33, // B4 D5 G5 D5
        440.0, 523.25, 659.25, 523.25,  // A4 C5 E5 C5
        392.0, 493.88, 587.33, 493.88,  // G4 B4 D5 B4
        349.23, 440.0, 523.25, 440.0,   // F4 A4 C5 A4
        392.0, 493.88, 587.33, 659.25,  // G4 B4 D5 E5
      ];
      let step = 0;

      const playNote = () => {
        if (!audioCtxRef.current) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(melody[step % melody.length], now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.045, now + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 1.0);
        step += 1;
      };

      playNote();
      intervalRef.current = window.setInterval(playNote, 620);
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const toggleMusic = () => {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  };

  const handleScrollAction = () => {
    if (isNearBottom) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const target = document.getElementById('schedule');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-50 flex flex-col gap-2.5">
      <button
        type="button"
        onClick={onCelebrate}
        aria-label="Bắn pháo hoa chúc mừng"
        title="Bắn pháo hoa chúc mừng"
        className="h-11 w-11 rounded-full bg-[#F37021] hover:bg-[#ff7f32] text-white shadow-lg shadow-[#F37021]/35 flex items-center justify-center transition-transform active:scale-90 cursor-pointer"
      >
        <PartyPopper className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={handleScrollAction}
        aria-label={isNearBottom ? 'Cuộn lên đầu trang' : 'Xem thêm chi tiết'}
        title={isNearBottom ? 'Lên đầu trang' : 'Xem thêm chi tiết'}
        className="h-11 w-11 rounded-full bg-[#1C2C46]/90 hover:bg-[#263B5E] text-white border border-white/15 shadow-lg backdrop-blur-md flex items-center justify-center transition-transform active:scale-90 cursor-pointer"
      >
        {isNearBottom ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
      </button>

      <button
        type="button"
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
        title={isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
        className={`h-11 w-11 rounded-full border shadow-lg backdrop-blur-md flex items-center justify-center transition-all active:scale-90 cursor-pointer ${
          isPlaying
            ? 'bg-[#0F2547] border-[#F37021] text-[#F37021] animate-pulse'
            : 'bg-[#1C2C46]/90 hover:bg-[#263B5E] border-white/15 text-white'
        }`}
      >
        {isPlaying ? <Music className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
      </button>
    </div>
  );
};
