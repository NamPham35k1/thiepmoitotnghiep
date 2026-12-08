import { useCallback, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { GraduationCardHero } from './components/GraduationCardHero';
import { ItTerminalCard } from './components/ItTerminalCard';
import { CountdownSection } from './components/CountdownSection';
import { ScheduleAndVenue } from './components/ScheduleAndVenue';
import { RsvpAndWishes } from './components/RsvpAndWishes';
import { FloatingControls } from './components/FloatingControls';
import { INVITATION_CONFIG } from './config/invitation';

export function App() {
  // Read optional personalized guest name from URL query (?to=TenKhachMoi)
  const guestName = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to')?.trim();
    return to && to.length <= 60 ? to : null;
  }, []);

  const triggerConfetti = useCallback(() => {
    const colors = ['#F37021', '#F5B041', '#0F2547', '#FFFFFF', '#38BDF8'];
    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.65 },
      colors,
    });
    window.setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.7 },
        colors,
      });
    }, 180);
  }, []);

  // Gentle celebratory welcome burst on first open
  useEffect(() => {
    const t = window.setTimeout(() => {
      confetti({
        particleCount: 38,
        spread: 65,
        origin: { y: 0.35 },
        colors: ['#F37021', '#F5B041', '#FFFFFF'],
      });
    }, 650);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-[#071122] tech-grid-dark">
      {/* Ambient UTT Orange & Navy Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[380px] w-[540px] rounded-full bg-[#F37021]/14 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[340px] w-[340px] rounded-full bg-sky-500/10 blur-[110px]" />
      </div>

      {/* Top Mini Bar (like mobile invitation viewer) */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#071122]/80 backdrop-blur-md">
        <div className="mx-auto max-w-[540px] px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-2 w-2 rounded-full bg-[#F37021] shrink-0" />
            <span className="truncate text-xs sm:text-sm font-semibold text-white">
              Thiệp mời Lễ Tốt Nghiệp · {INVITATION_CONFIG.graduateName}
            </span>
          </div>
          <span className="font-mono-code text-[11px] font-semibold text-orange-300 bg-[#F37021]/15 border border-[#F37021]/30 px-2 py-0.5 rounded-md shrink-0">
            UTT · {INVITATION_CONFIG.className}
          </span>
        </div>
      </header>

      {/* Main Mobile-First Centered Column (looks crisp on both Mobile & Desktop Web) */}
      <main className="relative z-10 mx-auto max-w-[540px] px-3.5 sm:px-4 pt-5 pb-24 space-y-5">
        <div className="animate-fade-up">
          <GraduationCardHero guestName={guestName} onCelebrate={triggerConfetti} />
        </div>

        <CountdownSection />

        <ItTerminalCard onCelebrate={triggerConfetti} />

        <ScheduleAndVenue />

        <RsvpAndWishes onCelebrate={triggerConfetti} />

        {/* Footer */}
        <footer className="pt-4 pb-2 text-center text-xs text-slate-400 space-y-1">
          <p className="font-mono-code text-[11px] text-slate-500">
            Built with 🧡 by {INVITATION_CONFIG.graduateName} · {INVITATION_CONFIG.className}
          </p>
          <p className="text-[11px] text-slate-500">
            {INVITATION_CONFIG.universityFullVi} ({INVITATION_CONFIG.universityShort}) · 26/12/2026
          </p>
        </footer>
      </main>

      <FloatingControls onCelebrate={triggerConfetti} />
    </div>
  );
}

export default App;
