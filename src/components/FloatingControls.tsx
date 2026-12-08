import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Music, VolumeX, PartyPopper } from 'lucide-react';

interface FloatingControlsProps {
  onCelebrate: () => void;
}

// Note frequencies (Hz) for Pachelbel's Canon in D (Iconic Graduation Piano Melody)
const NOTE: Record<string, number> = {
  D2: 73.42,
  Fs2: 92.5,
  G2: 98.0,
  A2: 110.0,
  B2: 123.47,
  Cs3: 138.59,
  D3: 146.83,
  E3: 164.81,
  Fs3: 185.0,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  Cs4: 277.18,
  D4: 293.66,
  E4: 329.63,
  Fs4: 369.99,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  Cs5: 554.37,
  D5: 587.33,
  E5: 659.25,
  Fs5: 739.99,
  G5: 783.99,
  A5: 880.0,
};

interface BeatStep {
  melody?: string;
  harmony?: string;
  bass?: string;
  duration?: number;
}

// 32-step Canon in D progression (two iconic phrases: solemn theme + flowing youth motif)
const CANON_IN_D: BeatStep[] = [
  // Phrase 1: Classic warm Canon chords & melody
  { bass: 'D3', harmony: 'A3', melody: 'Fs5', duration: 1.6 },
  { harmony: 'D4', melody: 'Fs5', duration: 0.9 },
  { bass: 'A2', harmony: 'E3', melody: 'E5', duration: 1.6 },
  { harmony: 'A3', melody: 'E5', duration: 0.9 },

  { bass: 'B2', harmony: 'Fs3', melody: 'D5', duration: 1.6 },
  { harmony: 'B3', melody: 'D5', duration: 0.9 },
  { bass: 'Fs2', harmony: 'Cs3', melody: 'Cs5', duration: 1.6 },
  { harmony: 'Fs3', melody: 'Cs5', duration: 0.9 },

  { bass: 'G2', harmony: 'D3', melody: 'B4', duration: 1.6 },
  { harmony: 'G3', melody: 'B4', duration: 0.9 },
  { bass: 'D2', harmony: 'A2', melody: 'A4', duration: 1.6 },
  { harmony: 'D3', melody: 'A4', duration: 0.9 },

  { bass: 'G2', harmony: 'D3', melody: 'B4', duration: 1.6 },
  { harmony: 'G3', melody: 'D5', duration: 0.9 },
  { bass: 'A2', harmony: 'E3', melody: 'Cs5', duration: 1.6 },
  { harmony: 'A3', melody: 'E5', duration: 0.9 },

  // Phrase 2: Flowing emotional graduation variation
  { bass: 'D3', harmony: 'A3', melody: 'D5', duration: 1.1 },
  { melody: 'Fs5', duration: 0.8 },
  { bass: 'A2', harmony: 'E3', melody: 'A5', duration: 1.1 },
  { melody: 'G5', duration: 0.8 },

  { bass: 'B2', harmony: 'Fs3', melody: 'Fs5', duration: 1.1 },
  { melody: 'D5', duration: 0.8 },
  { bass: 'Fs2', harmony: 'Cs3', melody: 'Fs5', duration: 1.1 },
  { melody: 'E5', duration: 0.8 },

  { bass: 'G2', harmony: 'D3', melody: 'D5', duration: 1.1 },
  { melody: 'B4', duration: 0.8 },
  { bass: 'D2', harmony: 'A2', melody: 'D5', duration: 1.1 },
  { melody: 'Fs5', duration: 0.8 },

  { bass: 'G2', harmony: 'D3', melody: 'G5', duration: 1.1 },
  { melody: 'Fs5', duration: 0.8 },
  { bass: 'A2', harmony: 'E3', melody: 'E5', duration: 1.4 },
  { harmony: 'Cs4', melody: 'Cs5', duration: 1.0 },
];

/**
 * Nút nổi góc dưới bên phải:
 * - Bắn pháo hoa chúc mừng
 * - Cuộn nhanh xuống/lên
 * - Bật/tắt nhạc tốt nghiệp (ưu tiên /audio/graduation.mp3 nếu có, mặc định phát Canon in D Piano êm dịu)
 */
export const FloatingControls: React.FC<FloatingControlsProps> = ({ onCelebrate }) => {
  const [isNearBottom, setIsNearBottom] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);
  const htmlAudioRef = useRef<HTMLAudioElement | null>(null);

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
      if (htmlAudioRef.current) {
        htmlAudioRef.current.pause();
        htmlAudioRef.current = null;
      }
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
    if (htmlAudioRef.current) {
      htmlAudioRef.current.pause();
      htmlAudioRef.current.currentTime = 0;
      htmlAudioRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsPlaying(false);
  };

  const playPianoVoice = (
    ctx: AudioContext,
    master: GainNode,
    freq: number,
    volume: number,
    duration: number,
    isBass = false
  ) => {
    const now = ctx.currentTime;

    // Warm fundamental + soft harmonic overtone for electric/grand piano timbre
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = isBass ? 'triangle' : 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(isBass ? 0.08 : 0.14, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isBass ? 650 : 2100, now);
    filter.frequency.exponentialRampToValueAtTime(isBass ? 260 : 750, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(volume * 0.45, now + duration * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(gain);
    gain.connect(master);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  };

  const startCanonPiano = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.75, ctx.currentTime);
      master.connect(ctx.destination);

      let step = 0;

      const triggerStep = () => {
        if (!audioCtxRef.current) return;
        const beat = CANON_IN_D[step % CANON_IN_D.length];
        const dur = beat.duration ?? 1.2;

        if (beat.bass && NOTE[beat.bass]) {
          playPianoVoice(ctx, master, NOTE[beat.bass], 0.075, dur * 1.45, true);
        }
        if (beat.harmony && NOTE[beat.harmony]) {
          playPianoVoice(ctx, master, NOTE[beat.harmony], 0.045, dur * 1.25, false);
        }
        if (beat.melody && NOTE[beat.melody]) {
          playPianoVoice(ctx, master, NOTE[beat.melody], 0.085, dur * 1.15, false);
        }

        step += 1;
      };

      triggerStep();
      intervalRef.current = window.setInterval(triggerStep, 580);
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const startMusic = async () => {
    // Check if user placed a custom graduation MP3 at /audio/graduation.mp3; otherwise play Canon in D Piano
    try {
      const audio = new Audio('/audio/graduation.mp3');
      audio.loop = true;
      audio.volume = 0.55;
      await audio.play();
      htmlAudioRef.current = audio;
      setIsPlaying(true);
    } catch {
      startCanonPiano();
    }
  };

  const toggleMusic = () => {
    if (isPlaying) {
      stopMusic();
    } else {
      void startMusic();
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
    <div className="fixed bottom-5 right-4 sm:right-6 z-50 flex flex-col items-end gap-2.5">
      <button
        type="button"
        onClick={onCelebrate}
        aria-label="Bắn pháo hoa chúc mừng"
        title="Bắn pháo hoa chúc mừng"
        className="h-11 w-11 rounded-full bg-[#F7941D] hover:bg-[#ffa438] text-[#16143D] shadow-lg shadow-[#F7941D]/35 flex items-center justify-center transition-transform active:scale-90 cursor-pointer"
      >
        <PartyPopper className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={handleScrollAction}
        aria-label={isNearBottom ? 'Cuộn lên đầu trang' : 'Xem thêm chi tiết'}
        title={isNearBottom ? 'Lên đầu trang' : 'Xem thêm chi tiết'}
        className="h-11 w-11 rounded-full bg-[#232161]/95 hover:bg-[#2F2D7A] text-white border border-white/15 shadow-lg backdrop-blur-md flex items-center justify-center transition-transform active:scale-90 cursor-pointer"
      >
        {isNearBottom ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
      </button>

      <div className="flex items-center gap-2">
        {isPlaying && (
          <span className="rounded-full bg-[#232161]/95 border border-[#F7941D]/45 px-3 py-1.5 text-[11px] font-medium text-[#FFD08A] shadow-lg backdrop-blur-md animate-fade-up">
            ♪ Canon in D · Graduation
          </span>
        )}
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc tốt nghiệp'}
          title={isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc tốt nghiệp (Canon in D)'}
          className={`h-11 w-11 rounded-full border shadow-lg backdrop-blur-md flex items-center justify-center transition-all active:scale-90 cursor-pointer ${
            isPlaying
              ? 'bg-[#232161] border-[#F7941D] text-[#F7941D] animate-pulse'
              : 'bg-[#232161]/95 hover:bg-[#2F2D7A] border-white/15 text-white'
          }`}
        >
          {isPlaying ? <Music className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
};
