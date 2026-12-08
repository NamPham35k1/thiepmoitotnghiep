import React from 'react';
import { MapPin, CalendarPlus, Sparkles } from 'lucide-react';
import { INVITATION_CONFIG } from '../config/invitation';
import { UttLogo } from './UttLogo';

interface GraduationCardHeroProps {
  guestName?: string | null;
  onCelebrate: () => void;
}

function downloadIcsFile() {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//UTT Graduation//Pham Thanh Nam 73DCTT22//VI',
    'BEGIN:VEVENT',
    'DTSTART:20261226T010000Z',
    'DTEND:20261226T043000Z',
    `SUMMARY:Lễ Tốt Nghiệp - ${INVITATION_CONFIG.graduateName} (${INVITATION_CONFIG.className} - UTT)`,
    `DESCRIPTION:${INVITATION_CONFIG.quoteLine1} ${INVITATION_CONFIG.quoteLine2}. Địa điểm: ${INVITATION_CONFIG.locationTitle}, ${INVITATION_CONFIG.locationAddress}. Lưu ý gửi xe: ${INVITATION_CONFIG.parkingNote}`,
    `LOCATION:${INVITATION_CONFIG.locationTitle}, ${INVITATION_CONFIG.locationAddress} (Ngõ 66A Triều Khúc - Cổng sau)`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'Le-Tot-Nghiep-Pham-Thanh-Nam-UTT.ics');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Thiệp chính lấy cảm hứng trực tiếp từ mẫu thiệp lụa 2 dải băng tốt nghiệp (stoles),
 * tùy biến theo nhận diện Trường ĐH Công nghệ Giao thông Vận tải (UTT) & chất IT hiện đại.
 */
export const GraduationCardHero: React.FC<GraduationCardHeroProps> = ({
  guestName,
  onCelebrate,
}) => {
  return (
    <section
      id="invitation-card"
      className="relative overflow-hidden rounded-[28px] silk-card-bg border border-white/80 shadow-[0_24px_70px_-15px_rgba(8,19,38,0.65)] text-[#0F2547]"
    >
      {/* Subtle tech circuit grid watermark inside silk background */}
      <div className="pointer-events-none absolute inset-0 tech-grid-light opacity-70" />

      {/* Soft top UTT orange ambient shimmer */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-72 rounded-full bg-[#F37021]/10 blur-3xl" />

      {/* LEFT GRADUATION STOLE RIBBON (UTT) */}
      <div
        className="stole-ribbon absolute top-0 left-3 sm:left-6 z-10 w-[52px] sm:w-[66px] h-[250px] sm:h-[295px] bg-gradient-to-b from-[#1B194E] via-[#232161] to-[#171543] shadow-lg flex flex-col items-center pt-2.5 pb-7 select-none"
        aria-hidden="true"
      >
        {/* Double inner border matching reference stole */}
        <div className="pointer-events-none absolute inset-[3px] stole-ribbon border border-[#F7941D]/80" />
        <div className="pointer-events-none absolute inset-[6px] stole-ribbon border border-white/25" />

        <UttLogo className="w-7 h-7 sm:w-9 sm:h-9 mb-2.5 relative z-10" variant="light" />

        {/* Vertical U T T letters */}
        <div className="relative z-10 flex flex-col items-center gap-1.5 sm:gap-2 font-serif-display font-bold text-base sm:text-xl text-[#F5B041] tracking-widest leading-none">
          <span>U</span>
          <span>T</span>
          <span>T</span>
        </div>

        <div className="relative z-10 mt-3 w-4 h-[1px] bg-[#F37021]/70" />

        <div className="relative z-10 mt-2.5 flex flex-col items-center text-[8px] sm:text-[9px] font-mono-code text-slate-200/90 leading-tight">
          <span>2022</span>
          <span className="text-[#F37021]">|</span>
          <span>2026</span>
        </div>

        {/* Bottom chevron ornament */}
        <div className="relative z-10 mt-auto flex flex-col items-center gap-0.5 text-[#F5B041]/80 text-[8px]">
          <span>❖</span>
        </div>
      </div>

      {/* RIGHT GRADUATION STOLE RIBBON (K73 - Phạm Thành Nam - IT) */}
      <div
        className="stole-ribbon absolute top-0 right-3 sm:right-6 z-10 w-[52px] sm:w-[66px] h-[250px] sm:h-[295px] bg-gradient-to-b from-[#1B194E] via-[#232161] to-[#171543] shadow-lg flex flex-col items-center pt-3 pb-7 select-none"
        aria-hidden="true"
      >
        <div className="pointer-events-none absolute inset-[3px] stole-ribbon border border-[#F7941D]/80" />
        <div className="pointer-events-none absolute inset-[6px] stole-ribbon border border-white/25" />

        <span className="relative z-10 font-script text-lg sm:text-xl text-[#F5B041] leading-none">
          {INVITATION_CONFIG.cohort}
        </span>

        {/* Vertical script name */}
        <div className="relative z-10 my-auto flex items-center justify-center h-[126px] sm:h-[150px] overflow-hidden">
          <span
            className="font-script text-sm sm:text-base text-white/95 whitespace-nowrap tracking-wide"
            style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
          >
            {INVITATION_CONFIG.graduateName}
          </span>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center px-1">
          <span className="font-mono-code text-[7.5px] sm:text-[8.5px] font-semibold tracking-wider text-[#FDBA74] uppercase">
            {INVITATION_CONFIG.className}
          </span>
          <span className="text-[6.5px] sm:text-[7.5px] tracking-widest text-slate-300/85 uppercase mt-0.5">
            IT · UTT
          </span>
        </div>

        <div className="relative z-10 mt-1.5 text-[#F5B041]/80 text-[8px]">
          <span>❖</span>
        </div>
      </div>

      {/* MAIN CENTER CARD CONTENT */}
      <div className="relative z-20 px-4 sm:px-8 pt-7 sm:pt-9 pb-8 sm:pb-10 flex flex-col items-center text-center">
        {/* University Header (centered between the two stoles) */}
        <div className="max-w-[215px] sm:max-w-[290px] flex items-center justify-center gap-2 sm:gap-2.5">
          <UttLogo className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 drop-shadow-sm" />
          <div className="text-left leading-tight">
            <p className="text-[9.5px] sm:text-[11px] font-bold tracking-[0.06em] text-[#0F2547] uppercase">
              ĐẠI HỌC CÔNG NGHỆ
            </p>
            <p className="text-[9.5px] sm:text-[11px] font-bold tracking-[0.06em] text-[#F37021] uppercase">
              GIAO THÔNG VẬN TẢI
            </p>
            <p className="text-[8px] sm:text-[9px] font-mono-code text-slate-500 tracking-wider mt-0.5">
              UTT · KHOA CNTT
            </p>
          </div>
        </div>

        {/* Graduation Ceremony Title + Floating Cap */}
        <div className="relative mt-5 sm:mt-6 px-10 sm:px-14">
          {/* Floating Graduation Cap SVG */}
          <button
            type="button"
            onClick={onCelebrate}
            title="Nhấn để bắn pháo hoa chúc mừng!"
            className="animate-float-slow absolute -top-3 right-3 sm:right-6 cursor-pointer focus:outline-none group"
          >
            <svg
              viewBox="0 0 64 64"
              className="w-10 h-10 sm:w-12 sm:h-12 drop-shadow-md transition-transform group-hover:scale-110"
              fill="none"
            >
              <polygon points="32,12 60,25 32,38 4,25" fill="#132B52" stroke="#0B1933" strokeWidth="1.5" />
              <polygon points="32,15 54,25 32,35 10,25" fill="#1E3A6B" opacity="0.55" />
              <path
                d="M16 31V43C16 47 23.5 51 32 51C40.5 51 48 47 48 43V31L32 39L16 31Z"
                fill="#0F2547"
              />
              {/* UTT Orange Tassel */}
              <path d="M32 25 L52 33 V46" stroke="#F37021" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="32" cy="25" r="2.5" fill="#F5B041" />
              <circle cx="52" cy="47.5" r="3" fill="#F37021" />
            </svg>
          </button>

          <h1 className="font-serif-display text-[36px] sm:text-[48px] leading-[1.02] text-[#0F2547] tracking-tight">
            <span className="font-script text-[46px] sm:text-[58px] text-[#0F2547] pr-0.5">G</span>
            raduation
            <span className="block italic font-medium text-[33px] sm:text-[44px] -mt-1 text-[#1E3A5F]">
              Ceremon
              <span className="font-script not-italic text-[42px] sm:text-[54px] text-[#F37021]">
                y
              </span>
            </span>
          </h1>
        </div>

        {/* Personalized Guest Pill if ?to= is provided */}
        {guestName && (
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F37021]/12 border border-[#F37021]/30 px-4 py-1 text-xs sm:text-sm font-semibold text-[#C8530E]">
            <Sparkles className="w-3.5 h-3.5 text-[#F37021]" />
            <span>Trân trọng kính mời: {guestName}</span>
          </div>
        )}

        {/* Graduate Name in Calligraphy */}
        <div className="mt-5 sm:mt-6 w-full">
          <p className="font-script text-[42px] sm:text-[54px] leading-tight text-[#0F2547] drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)]">
            {INVITATION_CONFIG.graduateName}
          </p>

          {/* IT Class & Major Pill */}
          <div className="mt-1.5 inline-flex items-center gap-2 rounded-full bg-[#0F2547]/6 border border-[#0F2547]/12 px-3.5 py-1 text-[11px] sm:text-xs font-mono-code text-[#0F2547]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F37021]" />
            <span>Lớp {INVITATION_CONFIG.className}</span>
            <span className="text-slate-400">·</span>
            <span>{INVITATION_CONFIG.majorVi}</span>
          </div>
        </div>

        {/* Invitation Quote */}
        <p className="mt-4 max-w-[300px] sm:max-w-[360px] text-xs sm:text-sm leading-relaxed text-slate-600 font-medium">
          {INVITATION_CONFIG.quoteLine1}
          <br />
          {INVITATION_CONFIG.quoteLine2}
        </p>

        {/* DATE & TIME BLOCK (Faithful to reference layout) */}
        <div className="mt-6 sm:mt-7 w-full max-w-[340px] sm:max-w-[390px]">
          <p className="text-xs sm:text-sm font-bold tracking-[0.22em] text-[#F37021] uppercase">
            {INVITATION_CONFIG.monthLabel}
          </p>

          <div className="mt-1 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4">
            {/* Day of Week */}
            <div className="border-y border-[#0F2547]/35 py-2 text-center">
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#0F2547] uppercase">
                {INVITATION_CONFIG.dayOfWeek}
              </span>
            </div>

            {/* Big Day Number */}
            <div className="px-1 sm:px-2">
              <span className="font-serif-display text-[56px] sm:text-[68px] font-semibold leading-none text-[#0F2547] tracking-tight">
                {INVITATION_CONFIG.dayNumber}
              </span>
            </div>

            {/* Time Range */}
            <div className="border-y border-[#0F2547]/35 py-2 text-center">
              <span className="font-mono-code text-[11px] sm:text-xs font-semibold tracking-wider text-[#0F2547]">
                {INVITATION_CONFIG.timeRange}
              </span>
            </div>
          </div>

          <p className="mt-0.5 font-serif-display text-lg sm:text-xl font-bold tracking-[0.18em] text-[#0F2547]">
            {INVITATION_CONFIG.yearNumber}
          </p>
        </div>

        {/* LOCATION BLOCK */}
        <div className="mt-6 sm:mt-7 max-w-[340px] sm:max-w-[400px]">
          <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-slate-500 uppercase">
            LOCATION
          </p>
          <p className="mt-1.5 text-xs sm:text-sm font-bold tracking-wide text-[#0F2547] uppercase">
            {INVITATION_CONFIG.locationTitle}
          </p>
          <p className="mt-0.5 font-serif-display italic text-sm sm:text-base text-slate-600">
            {INVITATION_CONFIG.locationAddress}
          </p>
          <div className="mt-2.5 rounded-xl bg-[#232161]/[0.06] border border-[#232161]/15 px-3 py-2 text-[11px] sm:text-xs text-[#232161] leading-relaxed">
            <span className="font-bold text-[#D97706]">🛵 Gửi xe & vào cổng: </span>
            {INVITATION_CONFIG.parkingNote}
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <a
            href={INVITATION_CONFIG.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2547] hover:bg-[#173566] active:scale-[0.98] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-[#0F2547]/25 transition-all border border-[#0F2547] hover:border-[#F37021]/60"
          >
            <MapPin className="w-4 h-4 text-[#F37021]" />
            <span>Chỉ đường</span>
          </a>

          <button
            type="button"
            onClick={downloadIcsFile}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/85 hover:bg-white active:scale-[0.98] px-4 py-3 text-xs sm:text-sm font-semibold text-[#0F2547] border border-[#0F2547]/20 shadow-sm transition-all cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4 text-[#F37021]" />
            <span>Lưu lịch</span>
          </button>
        </div>
      </div>
    </section>
  );
};
