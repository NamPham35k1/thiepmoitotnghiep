import React, { useState } from 'react';
import { MapPin, Copy, Check, ExternalLink, Calendar } from 'lucide-react';
import { INVITATION_CONFIG } from '../config/invitation';
import { UttBanner } from './UttBanner';

export const ScheduleAndVenue: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${INVITATION_CONFIG.universityFullVi}, ${INVITATION_CONFIG.locationAddress} (${INVITATION_CONFIG.parkingNote})`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section id="schedule" className="space-y-4">
      {/* UTT Theme Banner */}
      <UttBanner />

      {/* Timeline Card */}
      <div className="rounded-2xl border border-white/10 bg-[#0D1A33]/90 p-5 sm:p-6 text-white shadow-xl">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-4 h-4 text-[#F37021]" />
          <h2 className="text-xs sm:text-sm font-bold tracking-widest uppercase text-slate-200">
            Lịch trình buổi lễ
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
          {INVITATION_CONFIG.subNote}
        </p>

        <div className="relative pl-5 space-y-4 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#F37021] before:via-[#F37021]/45 before:to-transparent">
          {INVITATION_CONFIG.schedule.map((item) => (
            <div key={item.time} className="relative">
              <span className="absolute -left-[19px] top-1.5 h-3 w-3 rounded-full bg-[#F37021] ring-4 ring-[#F37021]/20" />
              <div className="rounded-xl bg-white/[0.04] border border-white/8 p-3.5 hover:border-[#F37021]/35 transition-colors">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-xs font-bold text-[#F37021]">
                    {item.time}
                  </span>
                  <span className="font-mono-code text-[10px] text-slate-400 bg-white/5 px-2 py-0.5 rounded">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-1 text-sm font-bold text-white">{item.title}</h3>
                <p className="mt-0.5 text-xs text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Venue Box */}
        <div className="mt-5 rounded-xl bg-[#091224] border border-white/10 p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-lg bg-[#F7941D]/15 p-2 text-[#F7941D]">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white uppercase">
                  {INVITATION_CONFIG.universityFullVi}
                </p>
                <p className="text-xs text-slate-300 mt-0.5">{INVITATION_CONFIG.locationAddress}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{INVITATION_CONFIG.locationDetail}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/8 hover:bg-white/14 px-3 py-2 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Đã copy</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <a
                href={INVITATION_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#F7941D] hover:bg-[#ffa438] px-3 py-2 text-xs font-semibold text-[#16143D] transition-colors"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="rounded-lg bg-[#F7941D]/10 border border-[#F7941D]/25 px-3 py-2.5 text-xs text-orange-100 leading-relaxed">
            <span className="font-bold text-[#F7941D]">🛵 Hướng dẫn gửi xe & vào cổng: </span>
            {INVITATION_CONFIG.parkingNote}
          </div>
        </div>
      </div>
    </section>
  );
};
