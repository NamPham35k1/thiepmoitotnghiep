import React from 'react';
import { INVITATION_CONFIG } from '../config/invitation';

/**
 * Banner chủ đề Trường ĐH Công nghệ Giao thông Vận tải (UTT):
 * Sử dụng trực tiếp ảnh logo chính thức của trường (/images/utt-logo-banner.png)
 * kết hợp sắc xanh tím than UTT (#232161), cam vàng (#F7941D) và họa tiết IT hiện đại.
 */
export const UttBanner: React.FC = () => {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#F7941D]/35 bg-[#232161] p-4 sm:p-5 text-white shadow-xl">
      {/* Subtle tech circuit grid overlay */}
      <svg
        viewBox="0 0 800 220"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        aria-hidden="true"
      >
        <path
          d="M0 44 H800 M0 110 H800 M0 176 H800 M120 0 V220 M280 0 V220 M440 0 V220 M600 0 V220 M720 0 V220"
          stroke="#F7941D"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <circle cx="120" cy="44" r="3" fill="#F7941D" />
        <circle cx="600" cy="176" r="3" fill="#F7941D" />
        <circle cx="720" cy="44" r="3" fill="#F7941D" />
      </svg>

      {/* Warm orange ambient glow */}
      <div className="pointer-events-none absolute -top-12 -right-10 h-40 w-40 rounded-full bg-[#F7941D]/20 blur-3xl" />

      <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4">
        {/* Official UTT Logo Image */}
        <div className="w-full sm:w-44 shrink-0 overflow-hidden rounded-xl border border-[#F7941D]/35 bg-[#232161] shadow-md">
          <img
            src="/images/utt-logo-banner.png"
            alt="Trường Đại học Công nghệ Giao thông Vận tải - UTT"
            className="w-full h-24 sm:h-24 object-contain p-1.5"
          />
        </div>

        {/* School & IT Cohort Info */}
        <div className="flex-1 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F7941D]/18 border border-[#F7941D]/40 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-[#FFD08A] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F7941D] animate-pulse" />
            {INVITATION_CONFIG.universityShort} · {INVITATION_CONFIG.cohort} · {INVITATION_CONFIG.className}
          </div>
          <h3 className="mt-1.5 text-sm sm:text-base font-bold tracking-wide text-white uppercase">
            {INVITATION_CONFIG.universityVi}
          </h3>
          <p className="text-xs text-indigo-200/90 tracking-wide">
            {INVITATION_CONFIG.universityEn}
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="font-mono-code rounded-md bg-white/10 border border-white/15 px-2.5 py-1 text-[11px] text-[#FFD08A]">
              &lt;IT_GRAD_2026 /&gt;
            </span>
            <span className="font-mono-code rounded-md bg-[#F7941D]/15 border border-[#F7941D]/30 px-2.5 py-1 text-[11px] text-white">
              54 Triều Khúc, Hà Nội
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
