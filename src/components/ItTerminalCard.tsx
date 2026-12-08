import React, { useState } from 'react';
import { Terminal, Play, CheckCircle2, Sparkles } from 'lucide-react';
import { INVITATION_CONFIG } from '../config/invitation';

interface ItTerminalCardProps {
  onCelebrate: () => void;
}

export const ItTerminalCard: React.FC<ItTerminalCardProps> = ({ onCelebrate }) => {
  const [hasDeployed, setHasDeployed] = useState(false);

  const handleRun = () => {
    setHasDeployed(true);
    onCelebrate();
  };

  return (
    <section className="rounded-2xl overflow-hidden border border-white/10 bg-[#0B1426]/95 shadow-2xl text-slate-200">
      {/* macOS Window Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0F1C34] border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
        </div>
        <div className="flex items-center gap-1.5 font-mono-code text-[11px] text-slate-400">
          <Terminal className="w-3.5 h-3.5 text-[#F37021]" />
          <span>graduation-release.ts — UTT/73DCTT22</span>
        </div>
        <span className="font-mono-code text-[10px] text-emerald-400/90 bg-emerald-500/10 border border-emerald-400/20 px-2 py-0.5 rounded">
          v2026.12
        </span>
      </div>

      {/* Code Content */}
      <div className="p-4 sm:p-5 font-mono-code text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
        <div className="text-slate-500 mb-1.5">
          // Milestone: 4 năm thanh xuân tại Trường ĐH Công nghệ GTVT
        </div>
        <div>
          <span className="text-sky-400">const</span>{' '}
          <span className="text-amber-300">graduation</span>{' '}
          <span className="text-slate-400">=</span>{' '}
          <span className="text-slate-300">{'{'}</span>
        </div>
        <div className="pl-4 sm:pl-5 space-y-0.5">
          <div>
            <span className="text-slate-400">graduate:</span>{' '}
            <span className="text-emerald-300">"{INVITATION_CONFIG.graduateName}"</span>,
          </div>
          <div>
            <span className="text-slate-400">class:</span>{' '}
            <span className="text-emerald-300">"{INVITATION_CONFIG.className}"</span>,
          </div>
          <div>
            <span className="text-slate-400">major:</span>{' '}
            <span className="text-emerald-300">"{INVITATION_CONFIG.majorEn}"</span>,
          </div>
          <div>
            <span className="text-slate-400">university:</span>{' '}
            <span className="text-orange-300">"UTT - ĐH Công nghệ GTVT"</span>,
          </div>
          <div>
            <span className="text-slate-400">releaseDate:</span>{' '}
            <span className="text-sky-300">"2026-12-26"</span>,
          </div>
          <div>
            <span className="text-slate-400">status:</span>{' '}
            <span className="text-[#F37021] font-semibold">"READY_TO_GRADUATE 🎓"</span>,
          </div>
        </div>
        <div className="text-slate-300">{'};'}</div>

        {/* Interactive Action Bar */}
        <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <span className="text-[#F37021]">$</span>
            <span>npm run celebrate -- --class=73DCTT22</span>
          </div>

          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#F37021] hover:bg-[#ff7f32] active:scale-[0.98] px-3.5 py-2 text-xs font-sans font-semibold text-white shadow-md shadow-[#F37021]/25 transition-all cursor-pointer"
          >
            {hasDeployed ? (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Bắn pháo hoa nữa!</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Run Celebrate</span>
              </>
            )}
          </button>
        </div>

        {/* Output log after click */}
        {hasDeployed && (
          <div className="mt-3 rounded-lg bg-emerald-950/40 border border-emerald-500/25 p-3 text-[11.5px] space-y-1 animate-fade-up">
            <div className="flex items-center gap-1.5 text-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>Compiled 4 years at UTT with 0 regrets!</span>
            </div>
            <div className="text-slate-300 pl-5">
              → Deployed new chapter: <span className="text-orange-300">Software Engineer</span> 🚀
            </div>
            <div className="text-slate-400 pl-5">
              → Hẹn gặp bạn ngày 26/12/2026 tại 54 Triều Khúc!
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
